# Mona Mayhem — Workspace Guidelines

## Project Overview

A retro arcade-themed Astro website that compares GitHub contribution graphs of two users. Built with **Astro 5.14.4** and **Node adapter** for server-side rendering.

- **Workshop**: This is a hands-on learning project. See [workshop guide](../../workshop/00-overview.md) for step-by-step instructions on building features using Copilot.
- **Core**: `src/pages/` — Astro pages and API routes; `src/` — components and utilities.
- **Styling**: `docs/` — theme CSS and static assets (light theme, steps, toggle).

## Build & Dev Commands

```bash
# Install dependencies
npm install

# Development server (localhost:3000, auto-reload)
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

## Astro Best Practices

1. **File-based routing**: Pages in `src/pages/` become routes. Use `src/pages/api/` for API endpoints.
2. **Island architecture**: Only interactive components need client-side JS. Mark with `client:*` directives (e.g., `client:load`).
3. **Static generation**: By default, pages are pre-rendered. Server-side pages need explicit `output: 'server'` (see `astro.config.mjs`).
4. **Component patterns**:
   - Reusable `.astro` components for layout/structure (no JS bundle).
   - `.astro` components can import `.ts/.js` utilities directly.
   - Use dynamic imports for client-side interactivity sparingly.
5. **CSS scoping**: Styles in `.astro` files are scoped to that component by default.
6. **TypeScript**: The project uses `tsconfig.json` with strict checking. Type `.astro` files and utilities for better IDE support.

## Key Files

- `astro.config.mjs` — Adapter and output settings
- `src/pages/index.astro` — Homepage
- `src/pages/api/contributions/[username].ts` — API endpoint for fetching contributions
- `package.json` — Dependencies and scripts
- `tsconfig.json` — TypeScript configuration

## Convention

Ignore the `workshop/` folder when implementing features—it's for guidance only. Focus on building in `src/` and test via `npm run dev`.
