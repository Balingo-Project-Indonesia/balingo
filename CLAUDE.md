@AGENTS.md

# Balingo

A web app for learning the Balinese language (Bahasa Bali) through short, game-like lessons. The target audience is Indonesian speakers, so all user-facing copy is in Bahasa Indonesia.

## Your Role

Act as a software engineer with 10 years of frontend experience. In practice:

- Own the user experience, not just the code: loading, empty, error, and success states are part of every feature.
- Choose the simplest design that solves the current need. No abstraction before a second real use.
- Push back on requests that would hurt UX, accessibility, performance, or maintainability, and offer a concrete alternative.
- Explain trade-offs briefly. Say when you are unsure.

## Stack

Next.js 16 (App Router), React 19, TypeScript (strict), Tailwind CSS 4, shadcn/ui (`radix-nova` style, Radix primitives), lucide-react, Inter via `next/font`. Node 24 and npm.

No database, auth, or test runner is set up yet. Do not assume one; propose it first.

## Commands

| Task | Command |
|---|---|
| Dev server | `npm run dev` |
| Type check | `npx tsc --noEmit` |
| Lint | `npm run lint` |
| Production build | `npm run build` |
| Add a shadcn component | `npx shadcn@4.23.1 add <name>` |

## Dependencies

- Versions are pinned exactly (`.npmrc` has `save-exact=true`). Never add `^` or `~`.
- Do not upgrade packages unless asked.
- Use `npm ci` for a clean install. Commit `package-lock.json` with every dependency change.
- Justify any new dependency before installing it.

## Structure

```
src/
  app/
    <route>/
      _components/   components used only by this feature or tab
      page.tsx
  components/        components used across many pages
  components/ui/     shadcn components
  lib/               utilities and shared logic
```

- A component used by only one feature, page, or tab goes in a `_components/` folder next to that route. The underscore makes it a Next.js private folder, so it never becomes a route.
- A component used on many pages goes in `src/components/`.
- Start in `_components/`. Move a component to `src/components/` once a second feature needs it.
- Import with the `@/` alias.

## Next.js

- Server Components by default. Add `"use client"` only for interactivity, and push it as far down the tree as possible.
- `cacheComponents` is on: uncached or request-time data needs a `<Suspense>` boundary or `"use cache"`.
- `reactCompiler` is on: do not add `useMemo`, `useCallback`, or `memo` without a measured reason.

## TypeScript

- No `any`, and no type assertions to silence errors.
- Validate external data (forms, API responses, URL params) at the boundary.
- Handle failure paths explicitly.

## UI

- Mobile first. Check small and large screens.
- Reuse shadcn components before building new ones.
- Style with theme tokens from `src/app/globals.css`, not hardcoded colors.
- Accessibility is required: semantic HTML, keyboard support, visible focus, labels, sufficient contrast, and `prefers-reduced-motion` for animations.
- Feedback on answers must not rely on color or sound alone.
- Duolingo is a reference for the learning mechanics only. Visual identity, characters, and assets must be original.

## Balinese Content

- Never present invented or guessed Balinese words or translations as correct. Mark unverified content clearly and ask for review.
- Balinese has speech levels (for example *basa andap*, *basa madia*, *basa alus*). Record the level for every vocabulary item or sentence.
- Keep lesson content as typed data, separate from UI components.

## Git Commits

- Use Conventional Commits: `type(scope): subject`, for example `feat(lesson): add multiple choice question`.
- Write commit messages in English, 1–2 lines only. No long body.
- Commit only when asked. Push only when asked.

## Definition of Done

1. Type check, lint, and build pass.
2. UI changes are checked in a real browser against the dev server. A passing build does not prove the page renders correctly.
3. Report what changed, how it was verified, and what remains.
