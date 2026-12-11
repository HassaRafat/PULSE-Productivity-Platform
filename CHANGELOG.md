# PULSE — Update notes

## Account and workspace update

- Added a standalone `profile.html` account page and a Profile link in the workspace sidebar/profile card.
- Added profile name editing, private profile-photo upload, email-change requests, password changes, and password recovery.
- Made the signup name required and validated it in the browser before account creation. The name field remains hidden and optional in login mode.
- Changed duplicate/ambiguous signup responses to privacy-safe wording with login and password-recovery guidance; Supabase may intentionally avoid confirming whether an email exists.
- Added a password reset flow using `auth.html?mode=forgot` and `auth.html?mode=update-password`.
- Added a server-side account deletion Edge Function. It must be deployed separately and requires the Supabase service-role key as a server-side secret only.
- Added profile avatar storage policies and per-user theme preference to the SQL schema.
- Synced profile email after an Auth email change and restricted client profile-table writes to the editable profile columns.
- Separated focus and break session records so breaks no longer inflate focus totals. Existing historical sessions are treated as focus because the previous schema did not identify break sessions.
- Updated privacy and terms draft pages to mention profile photos and account deletion.
- Retained existing task-modal close behavior and existing task/goal/calendar features.

## Files changed / added

- `auth.html`, `js/auth.js`
- `app.html`, `js/app.js`
- `profile.html`, `js/profile.js` (new)
- `css/style.css`
- `supabase/schema.sql`
- `supabase/functions/delete-account/index.ts` (new)
- `README.md`, `privacy.html`, `terms.html`
