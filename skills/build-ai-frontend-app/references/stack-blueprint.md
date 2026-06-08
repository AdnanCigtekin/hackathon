# AI Frontend Stack Blueprint

## Framework Choice

- Choose Vite + React + TypeScript for most app shells, dashboards, admin tools, prototypes, and DDD frontend packages.
- Choose Next.js when the product needs SEO, SSR, app-router conventions, public marketing pages, server components, or Vercel-first deployment.
- Keep backend/API boundaries explicit. A raw-http backend should stay separate from frontend UI concerns unless the user asks for full-stack coupling.

## Package Baseline

Core runtime:

- `react`
- `react-dom`
- `@radix-ui/react-slot`
- `class-variance-authority`
- `clsx`
- `tailwind-merge`
- `lucide-react`

Core dev tooling:

- `typescript`
- `vite`
- `@vitejs/plugin-react`
- `tailwindcss`
- `@tailwindcss/vite`
- `vitest`
- `@testing-library/react`
- `jsdom`

Optional:

- `@tanstack/react-query` for API-heavy apps.
- `react-hook-form` plus `zod` for common form flows.
- `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-select`, `@radix-ui/react-tabs`, or other Radix packages when behavior requires them.

## Folder Shape

```text
src/
  app/
    App.tsx
    globals.css
  features/
    catalog/
    identity/
  shared/
    lib/
      cn.ts
    ui/
      badge.tsx
      button.tsx
      card.tsx
      empty-state.tsx
      input.tsx
```

For DDD/product apps, feature folder names should mirror actual bounded contexts and API contracts.

## Component Standards

- Use local shadcn-style primitives instead of importing an opaque design-system package.
- Keep variants explicit with `class-variance-authority` only where it removes repetition.
- Keep `cn()` in `src/shared/lib/cn.ts`.
- Use CSS variables for theme tokens so AI can restyle by changing tokens instead of rewriting every component.
- Components should accept `className` and preserve native HTML attributes.
- Prefer composition over large prop-driven mega-components.

## Screen Standards

Every feature screen should include:

- Loading state.
- Error state.
- Empty state when collections are involved.
- Accessible headings and form labels.
- Stable `data-testid` only when tests need them.
- No direct API calls hidden inside low-level UI primitives.

## Verification

Run the project-specific commands first. If no commands exist, prefer:

```powershell
npm install
npm run build
npm test -- --run
```

If rendered QA is possible, open the local dev server and inspect:

- Desktop layout.
- Mobile layout.
- Console errors.
- Keyboard focus for dialogs/forms/menus.
- Loading/error/empty states where practical.
