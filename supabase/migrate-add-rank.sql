-- Ask service status and rank of everyone who registers, not only of
-- those who join KDVA. Two new, optional columns on casey_rsvps.
--
-- Run this in the Supabase SQL editor BEFORE deploying the code that
-- writes them. Adding columns is the safe direction: the code already
-- live ignores them, while the new code would fail every sign-up if the
-- columns were not there yet. (Dropping a column is the other way round —
-- see CLAUDE.md rule 9.)
--
-- Rows from before this change keep NULL in both. Nothing else changes.

alter table public.casey_rsvps
  add column if not exists service_status text,
  add column if not exists rank           text;
