# Janvi Chaturvedi — Portfolio

Personal portfolio built with Next.js App Router, React, and TypeScript.

[Live portfolio](https://janvi-chaturvedi.me)

## Stack

- **Framework:** Next.js 14
- **UI:** React 18, TypeScript, Tailwind CSS 3, global design-token stylesheets
- **Motion:** Framer Motion and Lenis
- **Icons:** lucide-react and react-icons
- **Component distribution:** shadcn-compatible static registry for Forest Tree

## Repository map

```text
src/
  app/                   App Router pages, API routes, and global styles
  components/
    cute/                Site shell, coast scene, pixel stars and portfolio sections
    library/             Reusable components and their documentation pages
    features/             Quick Note and activity-footer internals
    ui/                  Gallery and glass-folder primitives
  data/                  Portfolio content, project data, and technology icons
  lib/                   Activity fetching, normalization, scroll, and shared helpers
public/
  images/                Portfolio and project imagery
  registry/              Generated shadcn registry items
  videos/project-demos/  Project previews for the cards and detail pages
scripts/                 Build helpers and local route warmup
```

The site runs the cute design (`data-design="cute"` in `src/app/layout.tsx`) inside a centered dashed shell; `/puff` and `/admin` render chromeless. `NEXT_PUBLIC_NEW_DESIGN` currently only shortens the `/puff` page title.

## Local setup

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env.local` and set only the values you need.
3. Start the app with `npm run dev`.

The Quick Note paper picker stores private postcards in Supabase. Set `SUPABASE_URL`, `SUPABASE_SECRET_KEY`, `NOTES_ADMIN_PASSWORD`, and `NOTES_ADMIN_SECRET` in `.env.local` or deployment secrets, then run `supabase/notes-schema.sql` in the Supabase SQL Editor. Manage submissions at `/admin/notes`; only notes that you approve and that visitors opted in to share can appear in the optional home page collection. Submissions are rate limited to four per IP hash per hour. Optional Resend credentials send a private email notification after saving a note.

The registry JSON is generated from `src/components/library/ForestTree.tsx` before development and production builds. The source file is the single source of truth; avoid editing `public/registry/forest-tree.json` directly. The former `/r/forest-tree.json` URL remains available as a compatibility alias.

## Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Next.js development server. |
| `npm run dev:warm` | Start development and precompile portfolio routes. |
| `npm run warmup` | Precompile routes on an already running development server. |
| `npm run typecheck` | Run strict TypeScript checking, including unused locals and parameters. |
| `npm test` | Check project data, Puff interactions and the zipper intro. |
| `npm run build` | Generate the component registry and create an optimized production build. |
| `npm start` | Serve the production build. |

## Content and components

- Portfolio copy, projects, experience, education, skills, and social links live in `src/data/content.ts`.
- The current home-page project selection and profile copy live in `src/data/portfolio.ts`; its project cards are mapped from the shared project data.
- The reusable Forest Tree component is exported from `src/components/library` and documented at `/components/forest-tree`.
- The component page serves its full source in the Code tab and offers the install command `npx shadcn@latest add https://janvi-chaturvedi.me/registry/forest-tree.json`.
- Optional API usernames and tokens are documented in `.env.example`. Keep real credentials in the ignored `.env.local` file or deployment secret settings.

## Checks

There is no separate automated test suite yet. Run `npm run typecheck` and `npm run build` before publishing changes.
