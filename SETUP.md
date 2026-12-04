# Shar Works setup

This is a static site plus one Vercel serverless function (`api/delete-account.js`).

## Files

- `index.html`: the public website and the login / sign-up dialog.
- `dashboard.html`, `dashboard.css`, `dashboard.js`: the signed-in dashboard (sites, visit stats, account, delete account). Logged-out or unverified users cannot see it.
- `supabase-client.js`: creates the one shared Supabase client, so both pages use the same session.
- `i18n.js`: English / Serbian / German. Both pages load it.
- `config.js`: PUBLIC values only (Supabase URL, publishable key, Web3Forms key).
- `api/delete-account.js`: server-side account deletion (must stay inside the `api/` folder for Vercel). Accounts with an authenticator app must present a second-factor (aal2) session to delete.
- `vercel.json`: security headers (nosniff, frame denial, referrer policy) and no-store caching for the dashboard.

## Vercel environment variables (Project > Settings > Environment Variables, Production + Preview)

- `SUPABASE_URL` = https://xdjrkkiyahmruwyfwggr.supabase.co
- `SUPABASE_SECRET_KEY` = your Supabase secret key (server only; never put it in config.js or commit it)
  Then redeploy.

## Supabase > Authentication

1. URL Configuration: Site URL = your production domain (e.g. https://shar-works.vercel.app). Redirect URLs: add the home page and the dashboard, e.g. `https://shar-works.vercel.app/` and `https://shar-works.vercel.app/dashboard.html` (the dashboard URL is used when re-verifying identity before deleting an account), plus the same two for `http://localhost:3000` (or your local port) for development.
2. Sign In / Providers > Email: turn ON "Confirm email". **Required**: while it is off, Supabase marks every new account as confirmed immediately, so the dashboard's email-verification gate verifies nothing.
3. Email delivery: the built-in sender is rate-limited and only for testing. For real use set up Custom SMTP (Authentication > SMTP Settings).
4. Providers > Google: enable, paste Client ID and Secret. In Google Cloud Console create an OAuth client (Web application) and add the callback shown in Supabase: `https://xdjrkkiyahmruwyfwggr.supabase.co/auth/v1/callback`. Add your site domain under Authorized JavaScript origins.
5. Providers > GitHub: enable, paste Client ID and Secret. In GitHub > Settings > Developer settings > OAuth Apps create an app with Homepage URL = your site and Authorization callback URL = the same Supabase callback URL.
6. Multi-Factor: Authentication > Sign In / Providers > Multi-Factor, make sure TOTP (authenticator app) enrolment and verification are enabled.

## Database

The site uses the tables `sw_sites` and `sw_visits`. Their original SQL file is not in this repository, so run `supabase-check.sql` (read-only) in the SQL Editor and check:

1. Both tables show `rls_enabled = true`.
2. `sw_sites` policies for select / insert are limited to the owner (`auth.uid() = user_id`). Nothing lets `anon` read sites.
3. `sw_visits` lets `anon` INSERT only; SELECT is limited to the owner of the site.
4. `sw_sites.user_id` has the default `auth.uid()`.
5. The foreign keys delete with CASCADE, so deleting an account removes its sites and visits.
6. No unexpected trigger on `auth.users`.

## Password reset

"Forgot password?" in the login dialog emails a link that returns to the home page and asks for a new password. It needs the same SMTP and redirect URL settings as sign-up.

## Known limits (by design, Supabase does not offer these to the browser)

- No device list: the dashboard can end other sessions or all sessions, but cannot show them.
- No login history: "Recent account activity" is built from real account timestamps (created, confirmed, last sign-in, authenticator added) and the user's own connected sites.
- No notification feed: the notices are computed from real account state, not sent or stored.
- MFA is enforced in the dashboard UI and in `api/delete-account.js`. To enforce it in the database too, add an RLS condition such as `(auth.jwt() ->> 'aal') = 'aal2'` to the policies on `sw_sites` / `sw_visits` (only for users who enrolled; see Supabase's MFA docs). Review `shar-works-supabase.sql` before doing this.

## Not tested against live services

Tested only in a browser with a simulated Supabase and a mocked deletion API. Not tested live: sign up and email links, login, MFA enrolment, Google, GitHub, session sign-out, and account deletion on Vercel. Test each after deploying.
