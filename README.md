# Smart Task Manager

A responsive task-management app built with Next.js, TypeScript, and Tailwind CSS.

## Run locally

1. Install [Node.js](https://nodejs.org/) 20.9 or later.
2. Install dependencies with `npm install`.
3. Start the development server with `npm run dev`.
4. Open [http://localhost:3000](http://localhost:3000).

## Day 1 progress

- Set up the Next.js App Router, TypeScript, and Tailwind CSS.
- Added a responsive dashboard preview with clearly separated sample data and reusable components.
- Authentication, task storage, and interactive task actions are planned for later milestones.

## Project structure

```text
src/
  app/                 App Router pages, layouts, and global styles
  components/
    dashboard/         Dashboard sections and widgets
    layout/            Application navigation and shell components
    ui/                Shared presentation components
  lib/
    demo/              Preview-only data; replace with data-access code later
  types/               Shared domain and view-model types
```