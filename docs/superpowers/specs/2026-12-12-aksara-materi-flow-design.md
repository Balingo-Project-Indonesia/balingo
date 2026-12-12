# Aksara Wianjana study flow (UI only)

Date: 2026-12-12 · Status: draft, awaiting approval

## Intent

Before the level path, learners first meet the letters: they browse the aksara grid,
open one letter in a full-screen card, step through the letters, and then continue to
the level path. References: `public/ref/belajar.png`, `detail belajar.png`,
`detail belajar-2.png`, `path idle.png`, `path done.png`.

```
/belajar                                  lesson cards, MULAI
  -> /belajar/aksara-wianjana/materi      aksara grid (with sidebar)
     -> /belajar/aksara-wianjana/materi/ha   full-screen card: X, prev/next, sound, SELANJUTNYA
        -> /belajar/aksara-wianjana       level path (existing)
```

## Goals

- MULAI leads to the materi grid for lessons that have materi; others keep going straight to the path.
- Each grid tile links to its full-screen detail card.
- The detail card shows the glyph and its latin reading, prev/next between letters,
  a sound button, a close (X) button, and SELANJUTNYA to the level path.

## Non-goals

- No progress tracking or storage. Path idle/done stays driven by `SAMPLE_PROGRESS`;
  real data comes from the backend later. SELANJUTNYA only navigates.
- No audio playback. No verified recordings exist yet.
- No keyboard arrow-key shortcuts (would need a client component; links are already keyboard reachable).
- No changes to the level path, the level exercise, or other lessons' content.

## Anti-goals

- Inventing or guessing pronunciation audio.
- Copying Duolingo's visual identity; only the mechanics are referenced.

## Approaches considered

- **A. Own route, full screen (chosen).** One URL per letter; prev/next are links.
  Browser and mobile back work naturally, links are shareable, almost everything stays a
  Server Component. Cost: existing `/belajar` routes move into a route group.
- B. Dialog over the grid. No file moves, but no URL per letter, the grid becomes a client
  component, and mobile back leaves the materi page instead of closing the card.
- C. Intercepting routes. Modal over the grid and a page on refresh: two renderings to
  maintain for no gain, since the design is full screen anyway.

## Design

**Routes.** Split `src/app/belajar/` with route groups (URLs unchanged; the root layout
is shared, so no full page reload between groups):

- `belajar/(with-sidebar)/` gets the current `layout.tsx`, `page.tsx`, `_components/`,
  and `[pelajaran]/` (path + materi grid).
- `belajar/(fullscreen)/[pelajaran]/materi/[aksara]/page.tsx` is the detail card, with no
  sidebar, navbar, or bottom nav.
- Data modules (`lessons.ts`, `aksara.ts`, `learner-progress.ts`) stay in `belajar/`,
  shared by both groups; relative imports are updated.

**Detail page.** `generateStaticParams` covers every lesson-with-materi x aksara. Unknown
lesson or letter -> `notFound()`. Params are awaited inside a `<Suspense>` boundary, as on
the existing pages.

- X (top left) links back to the materi grid. Label: "Tutup, kembali ke daftar aksara".
- Card: `bg-aksara-tile`, glyph with `sticker-outline`, latin reading below, same scaling
  rule as the grid tile but larger.
- Prev/next: round yellow buttons overlapping the card's left and right edges, built with
  CSS and lucide chevrons. Rendered as links; on the first/last letter the button is
  shown disabled (not wrapping around). Labels name the target, e.g. "Aksara sebelumnya: na".
- Sound: round green button with a lucide speaker icon, disabled, with the accessible
  label "Suara belum tersedia". Plain server-rendered button; becomes a client component
  once audio exists.
- SELANJUTNYA: `Button variant="cta"` linking to `/belajar/<slug>`; bottom right on
  desktop, full width at the bottom on mobile.
- Screen readers get "Aksara 1 dari 18" as position context (sr-only, not in the design).

**Existing pages.**

- `lesson-card.tsx`: MULAI goes to `/belajar/<slug>/materi` when `getMateri(slug)` exists.
- Grid `aksara-card.tsx`: tile becomes a link to its detail page, with visible focus.
- Grid back link: now returns to `/belajar` (the lesson list) instead of the level path.

**Responsive.** Mobile first: the card fills the width minus room for the edge buttons
and scales down; from `md` it matches the reference proportions.

## Constraints

- Next.js 16 with `cacheComponents`; Server Components by default; theme tokens only.
- Reduced motion respected for any press/hover transitions.
- All 18 aksara are listed (the grid reference shows 12; assumed to be cropped).

## Left to the builder

- Exact sizes and spacing of the card and buttons from the reference.
- Whether prev/next/sound use exported image assets instead of CSS if the designer
  provides them later.
