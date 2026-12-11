# PULSE — Productivity Platform

A responsive, multi-page productivity web app starter with a marketing landing page, Supabase authentication, per-user profiles, tasks, goals, calendar, focus timer, analytics, and settings.

## Tech stack
- HTML5, CSS3, Vanilla JavaScript (ES modules)
- Supabase Auth + PostgreSQL + Row Level Security
- Chart-like visualizations rendered with CSS bars (no chart dependency)

## Important: connect the backend before use
This project includes a real Supabase integration, but it cannot connect to your database until you create a Supabase project and add its public project URL and anon key. No credentials are included in this ZIP.

### 1. Create a Supabase project
1. Create a project at https://supabase.com.
2. In Project Settings → API, copy the Project URL and `anon` / publishable public key.
3. Open `js/config.js` (already included) and replace the two placeholder values. Keep `config.example.js` as a reference.
4. Use the public anon/publishable key only; it is designed for browser use when Row Level Security is enabled.
5. Never use a `service_role` or secret key in browser JavaScript.

### 2. Create the database
1. Open Supabase Dashboard → SQL Editor.
2. Paste and run all of `supabase/schema.sql`.
3. The SQL creates profiles, tasks, goals, and focus_sessions tables, enables Row Level Security, and adds per-user policies.
4. In Authentication → URL Configuration, add your deployed website URL to Site URL and Redirect URLs. For local testing, add the local server URL too.

### 3. Run locally
Do not open the HTML file directly with `file://` because ES modules and authentication redirects require a web server.
- VS Code: use Live Server.
- Or run `python -m http.server 8000` in the project directory and open `http://localhost:8000`.
- You can also deploy the folder to a static host such as GitHub Pages after configuring Supabase URLs.

## Included features
- Landing page with responsive marketing sections.
- Sign-up and log-in using Supabase Auth.
- Dedicated profile page with name, private avatar, email and password management.
- Create, edit, complete, delete, search, and filter tasks.
- List and Kanban views with drag-and-drop status updates.
- Monthly calendar with due-date tasks.
- Goals with editable progress and deletion.
- Focus and break timer sessions, stored separately so breaks do not inflate focus totals.
- Overview and basic analytics.
- Dark/light theme preference saved per account and on the current device.
- Privacy Policy and Terms draft pages.

## Setup checklist
- [ ] Create a Supabase project.
- [ ] Add the project URL and public anon/publishable key to `js/config.js`.
- [ ] Run `supabase/schema.sql` in the Supabase SQL Editor.
- [ ] Add the deployed site URL to Supabase Authentication URL Configuration.
- [ ] Deploy the `delete-account` Supabase Edge Function and set its server-side service-role secret.
- [ ] Test sign-up, email confirmation, login, password recovery, profile changes, task CRUD, goals, and focus/break sessions.

## Before public launch
- Replace the placeholder contact email (`hello@pulse.example`).
- Review Privacy Policy and Terms with the actual hosting, data retention, support, and legal requirements.
- Test auth confirmation and redirect settings on the final domain.
- Add more advanced calendar/event editing if needed.


## Account profile, password recovery, and avatar storage (December 2026)

The current release adds a dedicated `profile.html` page for profile name, private profile photo, email change, password change, and account deletion. The authentication page also supports password reset (`Forgot your password?`). The signup name is required and validated before Supabase is called.

### Apply the database/storage update

1. Open Supabase Dashboard → SQL Editor.
2. Paste and run the complete current `supabase/schema.sql` file.
3. The SQL adds `profiles.avatar_path` and a per-account theme preference, distinguishes `focus` from `break` sessions, creates the private `profile-avatars` bucket, and applies per-user Storage policies. It is designed to be safe to run against the existing PULSE schema.
4. In Authentication → URL Configuration, keep the GitHub Pages site URL and allow the project paths (`https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/**`). The reset flow returns to `auth.html?mode=update-password`; email changes return to `profile.html`.

### Deploy account deletion (required for the delete button)

Account deletion must run on a trusted server because it uses the Supabase service-role key. The browser code does not contain that key.

Deploy `supabase/functions/delete-account/index.ts` as an Edge Function named `delete-account`. In Supabase Dashboard → Edge Functions, create/deploy the function with that exact name. Supabase supplies `SUPABASE_URL` and `SUPABASE_ANON_KEY`; ensure `SUPABASE_SERVICE_ROLE_KEY` is available as a server-side function secret. Never place the service-role key in `js/config.js` or any browser file. The function checks the signed-in user, removes that user's avatar objects, then deletes that user's Auth record (the related profile/tasks/goals/focus rows cascade through their foreign keys).

If the Edge Function is not deployed, all other profile features can still be used, but the delete-account action will show a setup message rather than pretending deletion succeeded.

### Privacy-safe duplicate signup behavior

Supabase may intentionally return a generic signup response for an email that already exists, to prevent account enumeration. PULSE therefore uses a privacy-safe message that suggests logging in or using password recovery instead of confirming whether an address belongs to an account.
