# Aksara Wianjana Study Flow Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Learners go from MULAI to the aksara grid, open any letter in a full-screen card, step through the letters, and continue to the level path.

**Architecture:** Existing `/belajar` routes move into a `(with-sidebar)` route group (URLs unchanged); the new detail page lives in a `(fullscreen)` group with no shell. Everything is Server Components: prev/next/close/continue are links, the sound button is a disabled plain button. Letter lookup is a pure helper in `aksara.ts`.

**Tech Stack:** Next.js 16.4.6 App Router (`cacheComponents`, `reactCompiler`), React 19, TypeScript strict, Tailwind CSS 4, shadcn `Button`, lucide-react.

**Spec:** `docs/superpowers/specs/2026-12-12-aksara-materi-flow-design.md`

## Global Constraints

- No test runner exists and none is added. Each task is verified with `npx tsc --noEmit`, `npm run lint`, `npm run build`, and a real-browser check against `npm run dev`.
- No new dependencies.
- User-facing copy in Bahasa Indonesia; code, identifiers, comments, commit messages in English.
- Colors only through theme tokens in `src/app/globals.css`; no hardcoded colors in components.
- Server Components only; no `"use client"`, `useMemo`, `useCallback`, or `memo` in this work.
- Imports in touched files use the `@/` alias (for example `@/app/belajar/lessons`).
- Request-time params are awaited inside a `<Suspense>` boundary, matching the existing pages.
- Any transition/press motion uses `motion-safe:`.
- Commits: Conventional Commits, 1–2 lines, no footer. **Commit only when the user asks**; the commit steps below give the grouping and message to use then.
- While `next dev` runs: edit with Edit/Write (not sed); after moving folders, restart the dev server; a new file's Tailwind classes may need a touch of `globals.css` before the dev server picks them up.

## Review Focus

1. Unknown letter (`/belajar/aksara-wianjana/materi/xx`) or a lesson without materi (`/belajar/angka/materi/ha`) → 404, not a crash. Checked in Task 2 Step 6.
2. First letter (`ha`) and last letter (`nya`): the missing direction is a disabled button, never a dead or wrapping link. Checked in Task 2 Step 7.
3. 375px-wide phone: card plus the edge buttons cause no horizontal scroll, and the widest glyph (`nya`, 267px) is not clipped. Checked in Task 2 Step 7.
4. Keyboard only: Tab reaches ✕ → prev → next → SELANJUTNYA with a visible focus ring; the disabled sound button is skipped. Checked in Task 2 Step 7.
5. After the folder move, the sidebar still marks BELAJAR active and the level path / grid still render identically. Checked in Task 1 Step 5.

---

### Task 1: Move existing `/belajar` routes into the `(with-sidebar)` group

**Files:**
- Move: `src/app/belajar/layout.tsx` → `src/app/belajar/(with-sidebar)/layout.tsx`
- Move: `src/app/belajar/page.tsx` → `src/app/belajar/(with-sidebar)/page.tsx`
- Move: `src/app/belajar/_components/` → `src/app/belajar/(with-sidebar)/_components/`
- Move: `src/app/belajar/[pelajaran]/` → `src/app/belajar/(with-sidebar)/[pelajaran]/` (includes `materi/`, currently untracked)
- Keep in place: `src/app/belajar/lessons.ts`, `aksara.ts`, `learner-progress.ts`
- Modify: every moved file importing a data module (`lesson-card.tsx`, `[pelajaran]/page.tsx`, `progress-panel.tsx`, `level-node.tsx`, `level-path.tsx`, `learner-stats.tsx`, `materi/page.tsx`, `materi/_components/aksara-card.tsx`)

**Interfaces:**
- Consumes: nothing new.
- Produces: data modules importable as `@/app/belajar/lessons`, `@/app/belajar/aksara`, `@/app/belajar/learner-progress` from any group.

- [ ] **Step 1: Stop the dev server, then move the folders with `mv`** (plain `mv`, since `materi/` and `aksara.ts` are untracked; git detects the renames at commit time).

- [ ] **Step 2: Rewrite data-module imports in the moved files** from `../lessons`, `../../learner-progress`, `../../../aksara`, etc. to `@/app/belajar/<module>`. Sibling-component imports (`./_components/...`) stay relative.

- [ ] **Step 3: Regenerate route types and type check**

Run: `npx next typegen && npx tsc --noEmit`
Expected: no errors. (`typegen` refreshes `PageProps<"/belajar/...">` for the new file locations.)

- [ ] **Step 4: Lint and build**

Run: `npm run lint && npm run build`
Expected: both pass; build output lists `/belajar`, `/belajar/[pelajaran]`, `/belajar/[pelajaran]/materi` with the same prerendered params as before.

- [ ] **Step 5: Browser check** with `npm run dev`: `/belajar`, `/belajar/aksara-wianjana`, `/belajar/aksara-wianjana/materi` look exactly as before at 375px and 1440px, sidebar shows BELAJAR active, bottom nav on mobile.

- [ ] **Step 6: Commit** (when the user asks). The pre-existing uncommitted grid work (`aksara.ts`, `materi/`, `public/assets/aksara/`, `globals.css` tile token + `sticker-outline`) goes first as its own commit:

```bash
git add public/assets/aksara src/app/globals.css src/app/belajar/aksara.ts "src/app/belajar/(with-sidebar)/[pelajaran]/materi"
git commit -m "feat(belajar): add aksara wianjana materi grid"
git add -A src/app/belajar
git commit -m "refactor(belajar): move sidebar routes into a route group"
```

---

### Task 2: Full-screen aksara detail page

**Files:**
- Modify: `src/app/belajar/aksara.ts` (add lookup helper)
- Modify: `src/app/globals.css` (step and sound button tokens)
- Create: `src/app/belajar/(fullscreen)/[pelajaran]/materi/[aksara]/page.tsx`
- Create: `src/app/belajar/(fullscreen)/[pelajaran]/materi/[aksara]/_components/aksara-flashcard.tsx`
- Create: `src/app/belajar/(fullscreen)/[pelajaran]/materi/[aksara]/_components/step-button.tsx`
- Create: `src/app/belajar/(fullscreen)/[pelajaran]/materi/[aksara]/_components/sound-button.tsx`

**Interfaces:**
- Consumes: `getLesson(slug): Lesson | undefined`, `getMateri(slug): Aksara[] | undefined`, `LESSON_SLUGS_WITH_MATERI: string[]`, `Button` (`variant="cta"`).
- Produces (in `aksara.ts`):
  ```ts
  export type AksaraDetail = {
    aksara: Aksara;
    position: number; // 1-based
    total: number;
    previous: Aksara | undefined;
    next: Aksara | undefined;
  };
  export function getAksaraDetail(lessonSlug: string, aksaraId: string): AksaraDetail | undefined;
  ```
- Produces (route): `/belajar/<slug>/materi/<aksara.id>`, used by Task 3.

- [ ] **Step 1: Add `getAksaraDetail`** to `aksara.ts`: `undefined` when the lesson has no materi or the id is not in it; `previous`/`next` are `undefined` at the ends (no wrap).

- [ ] **Step 2: Add tokens to `globals.css`** (both the `@theme inline` `--color-*` mapping and the `:root` value), sampled from `detail belajar-2.png` and darkened where needed so icons reach 3:1:
  - `--step-button: #f0c020`, `--step-button-edge: #c9a10a`, `--step-button-foreground: #7a5c00`
  - `--sound-button: #6cbf5c`, `--sound-button-edge: #1f8a1f`, `--sound-button-foreground: #0b5d0b`

- [ ] **Step 3: Create the three components**

  - `StepButton({ direction, target, lessonSlug }: { direction: "previous" | "next"; target: Aksara | undefined; lessonSlug: string })`: round `bg-step-button` coin with a raised `step-button-edge` bottom edge and a lucide `ChevronLeft`/`ChevronRight` in `text-step-button-foreground`. With a target: `Link` to `/belajar/<lessonSlug>/materi/<target.id>`, `aria-label` `"Aksara sebelumnya: <latin>"` / `"Aksara berikutnya: <latin>"`. Without: `<button type="button" disabled>` with `aria-label` `"Tidak ada aksara sebelumnya"` / `"Tidak ada aksara berikutnya"`, `opacity-40`. Size `size-14` on mobile, `size-32` from `md` (reference ≈130px).
  - `SoundButton({ latin }: { latin: string })`: round `bg-sound-button` with `sound-button-edge` raised edge, lucide `Volume2` in `text-sound-button-foreground`; `<button type="button" disabled aria-label="Suara <latin> belum tersedia" title="Suara belum tersedia">`. `// TODO(audio): enable once verified recordings exist; playback needs a client component.`
  - `AksaraFlashcard({ aksara, previous, next, lessonSlug }: ...)`: square `bg-aksara-tile` card, `rounded-[3rem]` on `md`, bottom shadow in `card-edge`, reference width 668px (`max-w-167`). Glyph with `sticker-outline`, width `image.width / 390 * 100%` of the card (measured: `ha` 240px source ≈ 61% of the card), loaded `eager`/`priority` (it is the LCP). Latin label below in the grid tile's `sticker-outline font-black` style, larger (`text-4xl md:text-6xl`). `SoundButton` under the label. `StepButton`s absolutely positioned on the card's left/right edges, vertically centered on the glyph, overlapping the edge by half their width; the card's horizontal page margin leaves room for that overlap so nothing overflows at 375px.

- [ ] **Step 4: Create `page.tsx`**
  - `generateStaticParams`: every `{ pelajaran, aksara: id }` for `LESSON_SLUGS_WITH_MATERI` × `getMateri(...)`.
  - `generateMetadata`: title `"<latin> · Materi <lesson.title> | Balingo"`, or `"Aksara tidak ditemukan | Balingo"`.
  - Default export renders a `min-h-svh flex flex-col` page shell and a `<Suspense>` (fallback: `role="status"` with sr-only `"Memuat aksara…"`) around an async `AksaraDetailContent` that awaits params, calls `getLesson` + `getAksaraDetail`, and `notFound()`s on either missing.
  - Content, top to bottom: ✕ `Link` to `/belajar/<slug>/materi` top-left (lucide `X`, `text-muted-foreground`, `size-11` hit area, `aria-label="Tutup, kembali ke daftar aksara"`); sr-only `<h1>` `"Aksara <latin>"` plus sr-only `"Aksara <position> dari <total>"`; centered `AksaraFlashcard`; `Button asChild variant="cta"` → `Link` to `/belajar/<slug>` with text `"Selanjutnya"`, full width at the bottom on mobile, bottom-right `w-auto` from `md`.
  - All links get `focus-visible:ring-4 focus-visible:ring-ring/60 focus-visible:outline-none`, matching existing links.

- [ ] **Step 5: Type check, lint, build**

Run: `npx tsc --noEmit && npm run lint && npm run build`
Expected: all pass; build lists `/belajar/[pelajaran]/materi/[aksara]` with 18 prerendered paths.

- [ ] **Step 6: 404 checks** with `npm run dev` running:

Run: `for p in aksara-wianjana/materi/ha aksara-wianjana/materi/xx angka/materi/ha; do curl -s -o /dev/null -w "$p %{http_code}\n" localhost:3000/belajar/$p; done`
Expected: `ha 200`, `xx 404`, `angka/... 404`.

- [ ] **Step 7: Browser check** at 375px and 1440px: `/belajar/aksara-wianjana/materi/ha` has no sidebar/navbar/bottom nav and matches `detail belajar-2.png`; prev disabled on `ha`, next disabled on `nya`; `nya` glyph not clipped; no horizontal scroll at 375px; Tab order ✕ → next (prev disabled on `ha`) → SELANJUTNYA with visible focus; prev/next change the URL and browser back returns to the previous letter; ✕ goes to the grid; SELANJUTNYA goes to the level path.

- [ ] **Step 8: Commit** (when the user asks)

```bash
git add src/app/globals.css src/app/belajar/aksara.ts "src/app/belajar/(fullscreen)"
git commit -m "feat(belajar): add full-screen aksara detail card with prev, next and sound placeholder"
```

---

### Task 3: Wire the flow: MULAI → grid → detail, grid back → lesson list

**Files:**
- Modify: `src/app/belajar/(with-sidebar)/_components/lesson-card.tsx`
- Modify: `src/app/belajar/(with-sidebar)/[pelajaran]/materi/_components/aksara-card.tsx`
- Modify: `src/app/belajar/(with-sidebar)/[pelajaran]/materi/_components/back-link.tsx`
- Modify: `src/app/belajar/(with-sidebar)/[pelajaran]/materi/page.tsx` (pass `lessonSlug` to `AksaraCard`)

**Interfaces:**
- Consumes: `getMateri(slug)`; route `/belajar/<slug>/materi/<aksara.id>` from Task 2.
- Produces: `AksaraCard({ aksara, lessonSlug, eager }: { aksara: Aksara; lessonSlug: string; eager?: boolean })`; `BackLink()` with no props.

- [ ] **Step 1: MULAI href** in `LessonCard`: `/belajar/<slug>/materi` when `getMateri(lesson.slug)` is defined, else `/belajar/<slug>` (unchanged for Pengangge Suara and Angka). Keep `prefetch={true}` and the sr-only text.

- [ ] **Step 2: Grid tile becomes a link**: `AksaraCard`'s root becomes a `Link` to `/belajar/<lessonSlug>/materi/<aksara.id>` with the same tile styling plus `transition hover:brightness-105 motion-safe:active:translate-y-1` and the shared focus ring. The existing sr-only `"Aksara "` + latin text is its accessible name.

- [ ] **Step 3: Grid back link** points to `/belajar`; drop its props; sr-only text becomes `" ke daftar pelajaran"`.

- [ ] **Step 4: Type check, lint, build**

Run: `npx tsc --noEmit && npm run lint && npm run build`
Expected: all pass.

- [ ] **Step 5: End-to-end browser check** at 375px and 1440px: `/belajar` → MULAI on Aksara Wianjana → grid (18 tiles) → tap `ka` → detail shows `ka` → next → `da` → SELANJUTNYA → level path. From the grid, Kembali → `/belajar`. MULAI on Angka still opens its level path. Keyboard: tiles are reachable with Tab and open with Enter.

- [ ] **Step 6: Commit** (when the user asks)

```bash
git add "src/app/belajar/(with-sidebar)"
git commit -m "feat(belajar): route mulai through the aksara grid and link tiles to their detail card"
```
