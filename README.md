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
- Profile display name and settings.
- Create, edit, complete, search, filter, and delete? Tasks support create, edit, complete, search and filtering. (Task deletion can be added in a later iteration.)
- List and Kanban views with drag-and-drop status updates.
- Monthly calendar with due-date tasks.
- Goals with editable progress and deletion.
- Focus timer that saves completed sessions.
- Overview and basic analytics.
- Dark/light theme preference.
- Privacy Policy and Terms draft pages.

## Setup checklist
- [ ] Create a Supabase project.
- [ ] Add the project URL and public anon/publishable key to `js/config.js`.
- [ ] Run `supabase/schema.sql` in the Supabase SQL Editor.
- [ ] Add the deployed site URL to Supabase Authentication URL Configuration.
- [ ] Test sign-up, email confirmation, login, task CRUD, goals, and focus sessions.

## Before public launch
- Replace the placeholder contact email (`hello@pulse.example`).
- Review Privacy Policy and Terms with the actual hosting, data retention, support, and legal requirements.
- Consider adding password reset, account deletion, email-change flows, and stronger account-management UX.
- Test auth confirmation and redirect settings on the final domain.
- Add a task delete action and more advanced calendar/event editing if needed.
