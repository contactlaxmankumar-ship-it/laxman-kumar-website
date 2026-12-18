# Laxman Kumar — Official Website

A standalone React + TypeScript + TanStack Start website for Laxman Kumar and The Insight Room Writes.

## Requirements
- Node.js 20.19+ (Node.js 22 LTS recommended)
- npm 10+

## Local development
1. Copy `.env.example` to `.env`.
2. Add the Supabase project URL and publishable key to enable database-backed content and authentication.
3. Add the server-only Supabase service-role key for secure server operations. Never prefix it with `VITE_`.
4. Run `npm install` and `npm run dev`.
5. Open http://localhost:8080.

The public site can render with local defaults when Supabase is not configured. Database-backed forms, CMS, authentication, and member data require a configured Supabase project and applied SQL migrations.

## Production
Run `npm run build` and deploy the generated TanStack Start server output to a Node-compatible hosting provider. Configure all required environment variables from `.env.example`.

See `PRODUCTION-SETUP.md` for deployment and service configuration.
