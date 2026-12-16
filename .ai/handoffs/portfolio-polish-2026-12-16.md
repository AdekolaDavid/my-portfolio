# Handoff: portfolio design polish (2026-12-16)

Repo: `my-portfolio` (Next.js 16.2.4 App Router, React 19, Tailwind v4, framer-motion 12).
Remote: https://github.com/AdekolaDavid/my-portfolio — branch `main`.
Work was done directly on `main` (owner's choice: no feature branches).

## What happened this session

1. Ran a design critique of the live site. Three priorities came out of it:
   - **#1 Reach the work faster.** Projects were ~2,200px down on desktop, ~3,600px on a phone.
   - **#2 Fix the project visuals.** SimTrackr image is an empty "No SIMs yet" screen; images were greyscale; internal projects have one image each.
   - **#3 Fix visible bugs and contrast.** Badge text clipped, light-mode cyan failed contrast, 46 text elements under 11px, 3 `h1`s, name written two ways.
2. Fixed #3, committed.
3. Did #1, committed together with part of #2 (color images) and hiding the ID badge on phones.
4. Pushed both commits to GitHub.

## Status

- DONE — #3 bugs and contrast (`43c407e`). Verified in the dev server at 1024px: badge clientHeight 468 = scrollHeight 468 (no clipping), no text under 12px, a single `h1`, footer reads "Adekola David · 2026".
- DONE — #1 work first (`b9bd4cc`). Verified: at 1280px Projects starts at 885px; on a 375px phone it starts at ~786px (viewport 812). "See my work" scrolls to `#projects`. No horizontal overflow. Heading order: Projects, About, Experience, Certifications, Get in Touch.
- DONE — project images in color (`b9bd4cc`). Verified computed `filter: none` on the card image.
- DONE — pushed. `origin/main` = `b9bd4cc` (checked with `git fetch` + `git status -sb` on 2026-12-16).
- NOT STARTED — new project screenshots (#2, the rest). **Blocked on the owner** (see Blockers).
- NOT STARTED — consistency fixes (suggested, not yet approved):
  - "Get in Touch" heading doesn't use the same `#` header style as the other sections.
  - Two accent colors (blue and cyan) — proposal: blue everywhere, cyan only for the rotating hero word.
- NOT STARTED — other critique notes the owner hasn't decided on: the logo handle `lrd_david.dev` (`components/NavBar.tsx:26`) and how clear the hero headline is.

## Decisions

- **Projects moved directly under the hero**, and a statement line + About + toolkit row (Tech Stack / Location / Currently Building) + terminal follow it. Why: visitors (recruiters) should see work in the first screen or two.
- **Hero gets two CTAs: "See my work ↓" (`#projects`) and "Download CV" (`/adekola-david-cv.pdf`).** Why: give an obvious next step from the first screen.
- **Nav order is Home, Projects, About, Contact** — matches the new page order.
- **ID badge hidden below `md`** (`hidden md:flex`). Why: on phones it pushed Projects a full screen down; it's decoration, not content.
- **Badge uses `min-h-[476px] pb-8` instead of a fixed aspect ratio.** Why: the fixed ratio clipped text; now it grows with its content.
- **Project images in color, subtle hover zoom (`scale-[1.03]`), disabled under `prefers-reduced-motion`.** Why: greyscale made real work look like placeholders.
- **One real `h1` (sr-only, full sentence) in `AnimatedHeroText.tsx`; the visual lines are `aria-hidden` `div`s.** Why: screen readers got 3 fragmented `h1`s.
- **Rotating word is `text-cyan-700` in light mode** (cyan-400 kept in dark). Why: cyan-500 on white is ~2.4:1 and fails WCAG.
- **Rotating word uses `initial={false}`** so a word is visible on first paint.
- **12px (`text-xs`) is the minimum text size**; muted text is `text-slate-500` light / `text-slate-400` dark. Why: 9–11px and slate-400-on-white failed readability/contrast.
- **Name is "Adekola David" everywhere** (footer, certificate download filenames, photo alt).
- **Decorative GIFs in the badge have `alt=""`.**

## Changes

Branch `main`, both pushed:

- `43c407e` Fix badge clipping, contrast, small text and heading structure
  - `app/page.tsx`, `components/AnimatedHeroText.tsx`, `components/SystemAccessBadge.tsx`, `components/ProjectCard.tsx`, `components/ContactSection.tsx`, `components/CertificationsSection.tsx`, `components/TerminalWindow.tsx`, `components/AboutSection.tsx`, `components/ExperienceTimeline.tsx`, `components/TechStackGrid.tsx`, `components/GlassCard.tsx`
- `b9bd4cc` Bring projects forward: hero CTAs, section reorder, color images
  - `app/page.tsx`, `components/NavBar.tsx`, `components/ProjectCard.tsx`

Base before this session: `d174232` "added pdf certificates". No PRs (direct to `main`).

Not committed on purpose:
- `.claude/launch.json` — local dev-server config for Claude's browser preview (`npm run dev`, port 3000).
- `.ai/handoffs/` — this file (commit it if you want it on GitHub).
- ` D public/certificates/core-certified.pdf` — see warning below.

## ⚠️ Warning: the deleted certificate PDF

`public/certificates/core-certified.pdf` shows as **deleted in the local working tree**. That was already the case before this session; this session did not delete it.
It is **still linked** from `components/CertificationsSection.tsx:16` (`pdf: "/certificates/core-certified.pdf"`).
GitHub still has the file, so the live site works today. **If someone runs `git add -A` and commits, the download link breaks.**
Fix either way: `git restore public/certificates/core-certified.pdf` to bring it back, or remove/replace the `pdf` entry in `CertificationsSection.tsx` before committing the deletion.

## Verification

- Ran `npx tsc --noEmit` after every change set: passed.
- Ran ESLint on the project: 15 problems (8 errors, 7 warnings), **all pre-existing** — compared before/after with `-f json`, no new hits in changed files. Examples: `react-hooks/refs` in `CurtainThemeToggle.tsx`, `no-explicit-any` in `GlassCard.tsx`, `react/jsx-no-comment-textnodes` in `TerminalWindow.tsx:19`.
- Checked in the browser at 375px, 1024px and 1280px (measurements in Status).
- UNVERIFIED: **no production `next build` was run** (dev server held `.next`). The push to `main` may have started a Vercel deploy; whether it succeeded was not checked. Re-verify: open the Vercel dashboard for the project, or run `npm run build` locally with the dev server stopped.
- UNVERIFIED: light/dark toggle was spot-checked, not audited section by section after the reorder.

## Blockers

- **New project screenshots — needs the owner.** Unblocked by: the owner pasting/dropping
  - SimTrackr: 2–3 phone screens with real (or realistic) data, to replace `/public/projects/simtrackr.jpg` (the "No SIMs yet" empty state, referenced at `data/projects.ts:43`);
  - Company Tickets and StockR: 1–2 extra screens each (blur anything sensitive — these are internal tools).

## Next action

1. First, decide on the certificate PDF: run `git restore public/certificates/core-certified.pdf` (keeps the link working) unless the owner wants it gone.
2. When screenshots arrive: save them under `public/projects/`, update the `image` entry in `data/projects.ts`. For extra screens, `components/ProjectCard.tsx` needs changing first: it renders a single `project.image` (checked 2026-12-16), so add an `images` array or a small gallery, then verify at 375px and 1280px.
3. If the owner approves the consistency fixes: give the "Get in Touch" heading in `components/ContactSection.tsx` the same `#` header style used by the Projects/About/Experience headings, and replace stray cyan accents with blue (leave the rotating hero word cyan).

## Skills Review

- ✅ design-critique: priorities were ranked and each one landed or is waiting on a clear input.
- ✅ accessibility (WCAG contrast, text size, headings, alt text): fixed and measured in the browser, not assumed.
- ✅ reduced-motion: the new hover zoom is turned off under `prefers-reduced-motion`.
- ⚠️ verification: no production build before pushing to `main`; the Vercel deploy result is unchecked.
- ⚠️ code-quality: 8 pre-existing ESLint errors remain; nothing in CI stops new ones. Worth a small cleanup pass.
- ⚠️ git-sync: work went straight to `main` (owner's choice), so there was no PR/preview deploy to catch a broken build first.

### Environment notes

- **Automated checks:** the repo has no CI step running `tsc`, `eslint` or `next build` before deploy. Two recent commits (`8e2fec2`, `06d0a6b`) were Vercel build-failure fixes, so a build check would have caught real problems.
- **Navigation:** the page's section order lives entirely in `app/page.tsx`; components are in `components/`, project data in `data/projects.ts`.
