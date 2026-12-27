## Working Rules

- Make the smallest change that satisfies the request. No unrequested refactors, sections, or effects.
- Look for an existing component, token, or helper before creating one.
- Ask when a requirement is ambiguous.


# Project Instructions

## Stack and Current Structure

- Use Next.js with the App Router, React, TypeScript in strict mode, and Tailwind CSS 4.
- Define routes, layouts, and metadata in `app/`. Use `page.tsx` files to compose each page and its sections.
- Keep reusable components in `app/components/`. Reuse `ProjectCard` for project previews. Extract sections into dedicated components as a page grows or when multiple routes share a section.
- Keep design tokens in `app/globals.css` and component-specific styles alongside their components, typically in `.module.css` files. Global cursor styles live in `app/components/custom-cursor/cursor.css`.

## Project Content

- When introducing case studies, use `content/projects/<slug>.mdx`, with one file per project and build-time frontmatter validation. Reject duplicate slugs and entries with missing required fields before publication.
- Use `lib/projects.ts` as the single entry point for reading, validating, and sorting projects. The home page, project index, and detail pages all use this source. Move the existing project data out of `app/page.tsx` during the migration and add new projects as content files.
- Save covers as `public/projects/<slug>/cover.webp` and keep other project images in the same folder. Use `next/image` with alt text appropriate to the context. Reuse `--project-ratio` (`936 / 650`) for cards and optimize images before adding them to the static export.

## Case Study Frontmatter

- Required: `title`, `description`, `year`, `coverAlt`, `order`. Sort by `order`, ascending.

## Consistency Rules

- Use Server Components by default. Add `"use client"` only to components that need state, effects, or browser APIs. Keep the root layout as a Server Component.
- Reuse the colors, spacing, typography, and grids in `app/globals.css`. Keep PP Neue Montreal Regular as the portfolio font, loaded locally in the layout and exposed through `--font-portfolio`.
- Mount `CustomCursor` once in the root layout. Reserve `data-cursor="view"` for the outer interactive element of each project card. Preserve keyboard navigation, focus, native scrolling, and support for touch and reduced motion.
- Keep the site compatible with GitHub Pages and `output: "export"`. Generate slugs for dynamic project routes at build time with `generateStaticParams()`.
- Ask for approval before installing new dependencies, including packages for MDX or frontmatter validation.

## Verification Before Finishing

- Run `npm run check` from the repository root and fix any errors. This generates route types, runs `tsc --noEmit` and lint, and verifies the production export in `out/`.
- Check visual changes on desktop and mobile. For interaction changes, also verify keyboard navigation, focus, and scrolling in the affected sections.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
