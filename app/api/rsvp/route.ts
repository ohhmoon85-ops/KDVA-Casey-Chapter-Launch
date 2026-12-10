import { NextResponse } from 'next/server';
import { AFFILIATIONS, EVENT, TABLE } from '@/lib/event';
import { composeRank, isServiceStatus } from '@/lib/membership';
import { addMember, joinToken } from '@/lib/members';
import { clientIp, rateLimit } from '@/lib/rateLimit';
import { supabaseAdmin } from '@/lib/supabase';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/** The message the form shows when nothing more specific applies. */
const GENERIC = 'That did not save. Check your connection and try once more.';

function reject(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status });
}

/** Trim, collapse runs of whitespace, and cap the length. */
function clean(value: unknown, max: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\s+/g, ' ').trim().slice(0, max);
}

export async function POST(req: Request) {
  if (!rateLimit(`rsvp:${clientIp(req)}`)) {
    return reject('That is a lot of sign-ups at once. Wait a minute and try again.', 429);
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return reject(GENERIC);
  }

  if (typeof body !== 'object' || body === null) return reject(GENERIC);
  const input = body as Record<string, unknown>;

  // The form asks for the two halves separately so the roster never has to
  // guess which part is the surname. They are stored together in the one
  // `name` column as "Last, First" — no schema change, and the roster, the
  // search and the CSV keep working as they are.
  const last_name = clean(input.last_name, 60);
  if (!last_name) {
    return reject('Enter your last name so we can find you on the list.');
  }
  const first_name = clean(input.first_name, 60);
  if (!first_name) {
    return reject('Enter your first name so we can find you on the list.');
  }
  const name = `${last_name}, ${first_name}`;

  const affiliation = clean(input.affiliation, 40);
  if (!(AFFILIATIONS as readonly string[]).includes(affiliation)) {
    return reject('Pick one of the options under "I am".');
  }

  const unit = clean(input.unit, 80) || null;

  const email = clean(input.email, 160);
  if (!email) {
    return reject('Enter your email so we can send you the reminder.');
  }
  // Deliberately loose. The check is here to catch typos, not to police
  // what an address may look like.
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return reject('That email address does not look right.');
  }

  // Service status and rank are asked of everyone, joining or not. A
  // civilian who never served has no rank. Kept as the raw values, so a
  // later MAKE MEMBER or one-tap join can compose them without asking again.
  if (!isServiceStatus(input.status)) {
    return reject('Pick your service status.');
  }
  const service_status = input.status;
  if (!composeRank(service_status, input.rank)) {
    return reject('Pick your rank.');
  }
  const rank = service_status === '민간인' ? null : (input.rank as string);

  // Join or register only — one of the two has to be chosen; nothing is
  // picked for the person.
  if (typeof input.join !== 'boolean') {
    return reject('Pick one: join KDVA, or register only.');
  }
  const join = input.join;

  // Registration stays open past the deadline on purpose. The cut-off is a
  // catering convenience, not a condition of attending, so this route never
  // turns anyone away — the form only changes what it says.
  let id: number;
  try {
    const { data, error } = await supabaseAdmin()
      .from(TABLE)
      .insert({
        event: EVENT,
        name,
        affiliation,
        unit,
        email,
        service_status,
        rank,
        wants_membership: join,
      })
      .select('id')
      .single();

    if (error || !data) {
      console.error('rsvp insert failed', error);
      return reject(GENERIC, 502);
    }
    id = data.id as number;
  } catch (err) {
    console.error('rsvp insert threw', err);
    return reject(GENERIC, 502);
  }

  // The registration is saved at this point and is the part that matters for
  // the food count, so a failed membership write still answers 200. The
  // thanks screen offers the join again.
  let member: 'joined' | 'already' | 'failed' | null = null;
  if (join) {
    try {
      const result = await addMember({ name, unit, email, status: service_status, rank });
      member = typeof result === 'object' ? 'failed' : result;
    } catch (err) {
      console.error('member write threw', err);
      member = 'failed';
    }
  }

  return NextResponse.json({ ok: true, id, token: joinToken(id), member });
}
