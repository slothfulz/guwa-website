# GUWA membership database setup

1. Create or open the GUWA project in Supabase.
2. Open **SQL Editor**, paste the contents of `supabase/migrations/001_create_members.sql`, and run it once.
3. In the project **Connect** dialog, copy the Project URL and the publishable key.
4. Copy `.env.example` to `.env.local` and fill in:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_PUBLISHABLE_KEY`
5. Restart `npm run dev` after changing environment variables.
6. Submit a test membership form, then confirm the row appears in **Table Editor → members** while signed into the Supabase dashboard.

Never put a Supabase secret key or legacy `service_role` key in a `VITE_` variable. Vite exposes every `VITE_` value to website visitors.

## Security verification

The migration enables and forces RLS, revokes all table privileges from public roles, grants `anon` only the listed INSERT columns, and creates only an INSERT policy. There are intentionally no public SELECT, UPDATE, or DELETE policies.

To verify, use the website's publishable key to submit a row, then try a REST `GET` request or `supabase.from("members").select()` from a browser client. It must fail or return no accessible rows. Administrators can still view submissions through the authenticated Supabase Table Editor.

## Data flow

The React form validates and trims user input, then the Supabase browser client sends one INSERT using the publishable key. PostgreSQL checks column constraints and the insert-only RLS policy, generates the UUID and timestamp, and stores the row in `public.members`. The public client is not granted permission to retrieve or change member records.
