# Laxman Kumar Official Platform — Updated Roadmap

## Implemented in this standalone source package
- [x] Existing public route structure and responsive black/gold design
- [x] Homepage, About, Work, Thoughts, Community, Media Kit, Contact and legal routes
- [x] Existing admin dashboard/CMS route structure
- [x] Supabase client/server integration and initial migrations
- [x] Supplied Insight Room Writes logo added to public assets and used in public navigation/footer and Work page default settings
- [x] Supplied Laxman Kumar portrait added to public assets and used as default homepage/About portrait
- [x] Transactional email helper for enquiry notification, community welcome/admin notification and newsletter welcome (requires Resend secrets + verified sender domain)
- [x] Daily summary script and GitHub Actions schedule (requires repository secrets and Actions enabled)
- [x] Static sitemap.xml and robots.txt
- [x] Rate limiter now fails closed if its database check fails
- [x] `.env` excluded from deliverable; `.env.example` provided

## Must be configured and verified before production launch
- [ ] Configure Supabase production environment variables and verify RLS with anonymous/admin test accounts
- [ ] Configure Resend API key, verify sending domain, and test actual email delivery
- [ ] Add GitHub Actions repository secrets and run the daily summary workflow manually once
- [ ] Configure and test CAPTCHA/Turnstile (not included as a working provider integration)
- [x] Consent-gated Google Analytics runtime and cookie choice UI added; [ ] add GA measurement ID in Admin → Settings and verify tracking after consent
- [ ] Configure automated Instagram/YouTube feeds if desired; admin-managed social content remains the fallback
- [ ] Verify existing book cover asset is still accessible in the local project (a branded editable SVG fallback is included; replace it with the final print cover when supplied)
- [ ] Upload final Media Kit PDF
- [ ] Run build, lint, tests, browser QA, accessibility and performance checks in the deployment environment
- [ ] Confirm domain, HTTPS, backups and recovery plan
