# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Hablullah Website (artifact: hablullah)

A 3D immersive Islamic learning platform at `/` with:
- Deep dark navy theme (matches hablullah.live brand)
- Animated particle canvas (star/crescent/dot particles with connection lines)
- 3D tilt card effect on all module cards (mouse-tracking perspective tilt with dynamic shine)
- Glassmorphism cards with backdrop-blur
- Cinzel serif font for headings, Inter for body
- Animated floating Islamic geometric SVG patterns
- Gradient text (teal + gold gradient headings)
- Neon glow effects, shimmer buttons
- Scroll-triggered animations via framer-motion
- 10 pages: Home, Quran, Hadith, Duas, Topics, Videos, Events, Donate, Community, About
- Components: ParticleCanvas, TiltCard, IslamicPattern, Navbar (glassmorphism), Footer
- Dark mode default with framer-motion page transitions

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
