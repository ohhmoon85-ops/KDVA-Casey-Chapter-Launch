/**
 * Facts about the event. Safe to import from anywhere — nothing secret here.
 */

export const EVENT = 'yongsan-2026-12-23';

/** Yyyy-mm-dd, Korea time. On this day the form becomes the door sign-in. */
export const EVENT_DATE = '2026-12-23';

/**
 * The Supabase project is shared with other apps, so the table carries a
 * prefix rather than sitting on a name as common as `rsvps`. Keep this in
 * step with supabase/schema.sql.
 */
export const TABLE = 'casey_rsvps';

export const AFFILIATIONS = [
  'U.S. Soldier',
  'KATUSA',
  'ROK military',
  'DoD civilian',
  'U.S. Embassy',
  'Veteran',
  'Family member',
  'Guest',
] as const;

export type Affiliation = (typeof AFFILIATIONS)[number];

/** True all of the event day, Korea time, whatever clock the server runs on. */
export function isEventDay(now: Date = new Date()): boolean {
  const seoul = new Date(now.getTime() + 9 * 60 * 60 * 1000);
  return seoul.toISOString().slice(0, 10) === EVENT_DATE;
}
