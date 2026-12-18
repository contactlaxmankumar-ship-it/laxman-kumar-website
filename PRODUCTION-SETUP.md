# Production configuration checklist

The source now includes the supplied Insight Room logo and Laxman Kumar portrait, transactional email hooks, a daily summary job, sitemap, and a fail-closed rate limiter. These integrations still require deployment-side credentials and verification.

## Required environment variables

Configure these in the hosting provider's server environment (not in source control):

- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY` (server only; never use a `VITE_` prefix)
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_PUBLISHABLE_KEY`
- `RESEND_API_KEY`
- `EMAIL_FROM` (must use a domain verified with Resend)
- `ADMIN_NOTIFICATION_EMAIL`
- `PUBLIC_SITE_URL`

The client-side Supabase URL and publishable key are expected to be public. Never publish the service-role key.

## Email setup

1. Verify `laxmankumar.in` (or another sending subdomain) in Resend.
2. Add the DNS records Resend provides.
3. Set `RESEND_API_KEY` and `EMAIL_FROM` in the hosting environment.
4. Submit test contact, community and newsletter forms and verify delivery, spam placement and reply-to behaviour.

If the Resend key is absent, forms still save their database records but the email helper logs that delivery is not configured. The UI must not be treated as proof of email delivery.

## Daily summary setup

Add these GitHub Actions repository secrets:

- `CRON_SUPABASE_URL`
- `CRON_SUPABASE_SERVICE_ROLE_KEY`
- `CRON_RESEND_API_KEY`
- `CRON_EMAIL_FROM`
- `CRON_ADMIN_EMAIL`

The workflow is scheduled for 09:00 India Standard Time and can also be run manually from GitHub Actions. Confirm Actions are enabled in repository settings.

## Final launch checks

- Run `npm run build`, `npm run lint`, and `npm test`.
- Verify Supabase RLS policies against anonymous and admin sessions.
- Verify admin bootstrap and role assignment.
- Configure Turnstile/CAPTCHA keys and test abuse handling.
- Configure Google Analytics only after cookie consent and privacy policy review.
- Connect Instagram/YouTube API credentials if automated feeds are required; otherwise use the existing admin-managed fallback.
- Upload the final book-cover asset and Media Kit PDF in Admin → Settings / Media Kit if they are not already present in the live Supabase Storage.
- Test all pages on desktop and real mobile devices before launch.
