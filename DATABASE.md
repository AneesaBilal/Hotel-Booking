# Database (Optional — Supabase)

> **Supabase is NOT required to run the demo.** The template works out of the
> box using embedded seed data and browser IndexedDB.

Supabase integration is provided for buyers who want to move to production.

## Setup

1. Create a project at <https://supabase.com>.
2. Run migrations in `supabase/migrations/` via the SQL editor or CLI.
3. Enable Auth providers (email).
4. Create a public storage bucket `hotel-images`.
5. Copy environment variables:

\`\`\`env
VITE_DATA_MODE=supabase
VITE_SUPABASE_URL=https://xxx.supabase.co
VITE_SUPABASE_ANON_KEY=...
\`\`\`

## Migrations

See `supabase/migrations/`. They define tables for users, hotels, rooms,
bookings, reviews, etc., with RLS policies.

## Seed

`supabase/seed/seed.sql` inserts demo data for a fresh project.
