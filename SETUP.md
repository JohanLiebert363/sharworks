# Shar Works setup

This is a static site (index.html, config.js, i18n.js) plus one Vercel serverless function (api/delete-account.js).

## Files

- `index.html`, `config.js`, `i18n.js`: the website. `config.js` holds PUBLIC values only (Supabase URL, publishable key, Web3Forms key).
- `api/delete-account.js`: server-side account deletion. Commit it in an `api/` folder at the repo root.

## Vercel environment variables (Project > Settings > Environment Variables, Production + Preview)

- `SUPABASE_URL` = https://xdjrkkiyahmruwyfwggr.supabase.co
- `SUPABASE_SECRET_KEY` = your Supabase secret key (server only; never put it in config.js or commit it)
  Then redeploy. Rotate the secret key first: it was pasted in a chat.

## Supabase > Authentication

1. URL Configuration: Site URL = your production domain (e.g. https://shar-works.vercel.app). Redirect URLs: add that domain plus `http://localhost:3000` (or your local port) for development.
2. Sign In / Providers > Email: turn ON "Confirm email".
3. Email delivery: the built-in sender is rate-limited and only for testing. For real use set up Custom SMTP (Authentication > SMTP Settings).
4. Providers > Google: enable, paste Client ID and Secret. In Google Cloud Console create an OAuth client (Web application) and add the callback shown in Supabase: `https://xdjrkkiyahmruwyfwggr.supabase.co/auth/v1/callback`. Add your site domain under Authorized JavaScript origins.
5. Providers > GitHub: enable, paste Client ID and Secret. In GitHub > Settings > Developer settings > OAuth Apps create an app with Homepage URL = your site and Authorization callback URL = the same Supabase callback URL.

## Database

The tables from `shar-works-supabase.sql` are used as they are (`sw_sites`, `sw_visits`). They reference `auth.users` with ON DELETE CASCADE, so deleting a user also removes their sites and visits. There is no file storage in use.

## Not tested

Nothing was run against live Supabase, Google, GitHub or Vercel. Test: sign up (check email), expired link, Google, GitHub, resend, delete account.
