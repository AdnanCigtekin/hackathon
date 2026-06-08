---
name: build-ai-frontend-app
description: "Build greenfield frontend apps using an AI-friendly React stack: TypeScript, Vite or Next.js, Tailwind CSS, shadcn/ui-style local components, Radix UI primitives, optional TanStack Query/forms, and design-token-first UI architecture. Use when Codex is asked to create a new frontend app, scaffold a UI foundation, choose a frontend stack optimized for AI generation, build a dashboard/storefront/prototype from scratch, or establish reusable UI primitives for agent-generated interfaces."
---

# Build AI Frontend App

## Core Stack

Default to:

- React + TypeScript.
- Vite for apps, dashboards, internal tools, prototypes, and most SPA work.
- Next.js only when SEO, SSR, file-based routing, server components, or public content performance clearly matter.
- Tailwind CSS for styling and design tokens.
- shadcn/ui-style local components in `src/shared/ui`.
- Radix UI primitives for interaction-heavy components such as dialogs, menus, selects, popovers, tabs, tooltips, and accordions.
- TanStack Query when the frontend talks to APIs heavily.
- React Hook Form or TanStack Form for forms, chosen by project convention.

Use the bundled starter in `assets/vite-react-tailwind-shadcn-base/` for a greenfield Vite app when it fits the request. Read `references/stack-blueprint.md` when making stack, folder, package, or design-system decisions.

## Workflow

1. Inspect the target workspace before generating files. Read package files, existing source layout, design docs, `.codesight` maps, and any project instructions.
2. Confirm only if the framework choice has hidden consequences. Otherwise default to Vite + React + TypeScript.
3. Create or adapt the app shell with Tailwind tokens, `src/shared/ui`, `src/shared/lib`, and feature folders.
4. Build the first screen from reusable primitives. Do not let AI generate one-off CSS for every page.
5. Use Radix directly for behavior primitives that need accessibility and keyboard/focus management.
6. Add data-fetching/form libraries only when the requested app needs them.
7. Verify with install/build/unit checks. After substantial UI work, use the available browser tool for rendered QA when possible; otherwise report the blocker and use build/smoke checks.

## AI-Friendly UI Rules

- Make design tokens first: colors, radius, shadows, spacing, typography, and state colors.
- Put reusable components in `src/shared/ui`; keep domain screens in `src/features/<domain>`.
- Give AI a stable component language: `Button`, `Card`, `Input`, `Badge`, `EmptyState`, `PageShell`, and feature-specific composition components.
- Keep component source local and editable. Prefer shadcn-style copied code over opaque UI packages when brand/control matters.
- Avoid generic purple SaaS defaults unless requested. Choose a concrete visual direction tied to the product.
- Preserve existing project boundaries. For DDD apps, align UI feature folders with bounded contexts rather than inventing a new taxonomy.
- Keep generated code testable and boring at the edges: typed props, explicit loading/error/empty states, accessible labels, and no hidden global state.

## Starter Asset

When the user wants a new Vite app and no framework already exists:

1. Copy `assets/vite-react-tailwind-shadcn-base/` into the target app folder.
2. Rename package metadata and visible product copy.
3. Run the package manager install if allowed.
4. Customize tokens in `src/app/globals.css`.
5. Add domain features under `src/features`.
6. Run the build and any tests.

If network access is blocked, still create the files from the asset and explain that dependency install/build could not be completed until packages are available.
