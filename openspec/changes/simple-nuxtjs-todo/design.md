## Context

This change introduces a small Nuxt 3 todo app with a colorful UI, using Bun/bunx for tooling and jj for version control workflow guidance. The codebase is currently empty and will be scaffolded from Nuxt, then styled with Tailwind. The app is intended as a lightweight demo with no backend.

## Goals / Non-Goals

**Goals:**
- Ship a working Nuxt 3 SPA-style todo page with add/complete/delete.
- Use Bun for install/dev/build and bunx for scaffolding commands.
- Apply a vibrant Tailwind-driven visual style that feels intentional and playful.
- Provide minimal jj usage guidance for contributors.

**Non-Goals:**
- No server API, authentication, or persistence beyond local storage.
- No multi-page routing or complex state management.
- No deployment pipeline or CI setup.

## Decisions

- **Nuxt 3 + Tailwind**: Use the Nuxt 3 starter and add Tailwind for utility-first styling. This keeps setup minimal and aligns with the “simple app” goal while enabling a bold visual design.
  - *Alternatives considered:* Vue CLI or Vite + Vue. Rejected to keep Nuxt-specific request and built-in conventions.
- **Local state with optional localStorage**: Manage todos in component state and persist to localStorage for a better demo experience without a backend.
  - *Alternatives considered:* No persistence at all. Rejected because demo reloads would be frustrating.
- **Bun/bunx tooling**: Use Bun for package management and bunx for scaffolding to match the requested workflow.
  - *Alternatives considered:* npm/pnpm/yarn. Rejected by requirement.
- **jj workflow notes**: Provide a small CONTRIBUTING section or README snippet showing basic `jj` commands for initializing and creating commits.
  - *Alternatives considered:* Full VCS automation. Rejected to keep scope minimal.

## Risks / Trade-offs

- **Tailwind setup friction** → Mitigation: Use Nuxt’s official Tailwind module and minimal custom config.
- **LocalStorage edge cases (SSR hydration)** → Mitigation: Read/write localStorage only on client (onMounted).
- **Colorful UI still feeling coherent** → Mitigation: Define a limited palette and reuse tokens via Tailwind config.

## Migration Plan

- Scaffold Nuxt 3 app with bunx.
- Install Tailwind module and configure theme tokens.
- Build todo UI and local state logic.
- Add README section for Bun/bunx and jj usage.
- Verify with `bun run dev` and basic manual testing.
- Rollback: remove new files and revert package.json changes.

## Open Questions

- Should localStorage persistence be mandatory or optional?
- Should the app be a single page (`pages/index.vue`) or component-based with composables?
