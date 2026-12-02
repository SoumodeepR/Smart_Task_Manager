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

The app only uses the Supabase publishable key. Never put a secret or service-role key in a `NEXT_PUBLIC_` variable.

Supabase's default email sender only delivers to addresses on the project's organization team and is rate-limited. To register other email addresses, configure a custom SMTP provider in Supabase Auth. When email confirmation is enabled, users must confirm their address before signing in.

## Progress

- Set up the Next.js App Router, TypeScript, and Tailwind CSS.
- Added a responsive dashboard preview with clearly separated sample data and reusable components.
- Added Supabase email/password registration, sign-in, sign-out, and protected dashboard routing.
- Task storage, Row Level Security, and interactive task actions are planned for later milestones.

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