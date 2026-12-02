# Smart Task Manager

A responsive task-management app built with Next.js, TypeScript, and Tailwind CSS.

## Run locally

1. Install [Node.js](https://nodejs.org/) 20.9 or later.
2. Install dependencies with `npm install`.
3. Copy `.env.example` to `.env.local` and add your Supabase project URL and publishable key.
4. Set `NEXT_PUBLIC_SITE_URL` to `http://localhost:3000` for local development.
5. Start the development server with `npm run dev`.
6. Open [http://localhost:3000](http://localhost:3000).

## Supabase Auth setup

1. Create a Supabase project and enable the Email provider.
2. Copy the Project URL and publishable key from the Supabase project API settings into `.env.local`.
3. In Supabase Auth URL Configuration, set the Site URL to `http://localhost:3000` and add `http://localhost:3000/auth/callback` to the redirect URL allow list.
4. Set the Supabase email confirmation template to use its confirmation URL. The app exchanges the returned code at `/auth/callback`.
5. Restart the Next.js development server after changing environment variables.

## Day 3 database setup

1. Apply `supabase/migrations/20261202000000_create_tasks.sql` in the Supabase SQL editor. If the tasks table already exists, run the script again to apply the category constraint.
2. The migration assigns `General` to existing uncategorized tasks and requires a non-empty category for new tasks.
3. Run `supabase/verify_rls.sql` in the SQL editor to confirm RLS is enabled and all four owner policies exist.
4. With two test accounts, create tasks as each account and verify that neither account can read, update, or delete the other's tasks.

The `tasks` table stores one row per authenticated user. Select, insert, update, and delete policies require `auth.uid()` to match `tasks.user_id`.

The app only uses the Supabase publishable key. Never put a secret or service-role key in a `NEXT_PUBLIC_` variable.

Supabase's default email sender only delivers to addresses on the project's organization team and is rate-limited. To register other email addresses, configure a custom SMTP provider in Supabase Auth. When email confirmation is enabled, users must confirm their address before signing in.

## Progress

- Set up the Next.js App Router, TypeScript, and Tailwind CSS.
- Added a responsive dashboard preview with clearly separated sample data and reusable components.
- Added Supabase email/password registration, sign-in, sign-out, and protected dashboard routing.
- Added the Supabase tasks schema, owner-based Row Level Security policies, and authenticated task CRUD.
- Added separate Overview, My tasks, and Upcoming views; task creation is available on Overview.
- Added live weekly task activity, navbar search by title or description with direct My tasks navigation, and task filters for status, priority, and category.
- Interactive subtasks and task storage enhancements are planned for later milestones.

## Project structure

```text
src/
  app/                 App Router pages, layouts, and global styles
  components/
    dashboard/         Dashboard sections and widgets
    layout/            Application navigation and shell components
    ui/                Shared presentation components
  lib/
    auth/              Verified session helpers
    demo/              Preview-only dashboard data
    supabase/          Supabase environment and server-client helpers
  types/               Shared domain and view-model types
```