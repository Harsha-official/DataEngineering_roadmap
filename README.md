# Data Engineering Roadmap

An interactive, responsive roadmap for learning data engineering, with email accounts, cross-device progress sync, bookmarks, projects, resources and a glossary.

Built with React 19, TypeScript, Vite, Tailwind CSS v4, React Router and Supabase.

## Features

- Winding SVG roadmap with 12 milestones and ~240 topics
- Topic checklists, per-milestone and overall progress, daily streak
- Email + password accounts with Supabase Auth
- Per-user progress and bookmark sync (local guest mode still works)
- 14 portfolio projects, 50+ curated resources, 40+ glossary terms
- Dark/light theme, command palette search (`Ctrl/Cmd + K`), fully responsive

## Local development

```bash
npm install
cp .env.example .env.local
# fill in VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY
npm run dev
```

Find the values in Supabase Dashboard -> Project Settings -> API. The anon public key is safe to expose in a browser app; row-level security protects data. Never use the `service_role` key in this project.

Without env vars the site still works in guest mode with local browser storage.

## Supabase setup

1. Create a project at [supabase.com](https://supabase.com).
2. Open **SQL Editor**, paste `supabase/schema.sql` and run it. This creates `user_data` and enables row-level security so each user can only access their own row.
3. Open **Authentication -> Providers -> Email** and make sure Email is enabled.
4. Under **Authentication -> URL Configuration**, set **Site URL** to your production URL (for example `https://your-app.vercel.app`). This is where confirmation emails link back to.
5. If email confirmation is on, new users must click the email link before signing in. To test instantly, turn off **Confirm email** in the Email provider settings or use the confirmation link.

## Deploy to Vercel

### Option A: Vercel CLI

```bash
npx vercel
npx vercel --prod
```

When prompted, keep the detected Vite settings. Then add the environment variables in **Vercel -> Project -> Settings -> Environment Variables**:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

Apply them to Production and Preview, then redeploy. `vercel.json` already rewrites all routes to `index.html` so React Router deep links work.

### Option B: Git + Vercel dashboard

```bash
git init
git add .
git commit -m "Initial commit"
```

Push to GitHub, then import the repository in Vercel. Vercel auto-detects Vite (build `npm run build`, output `dist`). Add the same env vars before the first deploy.

After deploying, update Supabase **Site URL** to the Vercel domain so confirmation links point to the live site.

## Scripts

- `npm run dev` — local dev server
- `npm run build` — type-check and production build
- `npm run preview` — preview the production build
- `npm run lint` — run oxlint
