/** One row of public.casey_rsvps. Mirrors supabase/schema.sql. */
export type Rsvp = {
  id: number;
  event: string;
  name: string;
  affiliation: string | null;
  unit: string | null;
  email: string;
  /** Null on rows from before rank was asked of everyone. */
  service_status: string | null;
  /** Raw rank value (see lib/membership.ts); null for a civilian. */
  rank: string | null;
  wants_membership: boolean;
  created_at: string;
};

/** A roster row, plus whether that email is already in `members`. */
export type RosterRow = Rsvp & { is_member: boolean };

/** What POST /api/rsvp accepts. `rank` may be left out only by a civilian. */
export type RsvpInput = {
  last_name: string;
  first_name: string;
  affiliation: string;
  unit: string | null;
  email: string;
  status: string;
  rank?: string;
  join: boolean;
};

/** What POST /api/rsvp answers. The token lets this phone join later. */
export type RsvpResult = {
  ok: true;
  id: number;
  token: string;
  member: 'joined' | 'already' | 'failed' | null;
};
