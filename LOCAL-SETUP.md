# Local development

1. Install Node.js 20.19+ or 22 LTS.
2. Run `npm install`.
3. Copy `.env.example` to `.env`.
4. You can start the public website without Supabase: `npm run dev`.
5. Open `http://localhost:8080`.

Without Supabase credentials, public content uses built-in defaults and empty CMS lists. Admin authentication, dynamic CMS data, registrations, comments, contact submissions, newsletter subscriptions, resource uploads, and database-backed forms remain disabled until Supabase is configured and the SQL migrations in `drizzle/migrations` are applied.

Do not put `SUPABASE_SERVICE_ROLE_KEY` in any variable prefixed with `VITE_`. Never commit `.env`.
