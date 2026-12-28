# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev          # Vite dev server on :5173
npm run build        # tsc && vite build  — this is also the typecheck
npm run preview      # serve dist/ locally
npm run analyze      # build + rollup-plugin-visualizer bundle treemap
npm run dev:clean    # clear Vite's cache, then dev
```

There is **no test runner and no linter** in this project. `npm run build` is the
only verification gate — it runs `tsc` before Vite, so a type error fails the
build. Run it after any change.

## Deploying

Pushing to GitHub is the deploy. Cloudflare Pages builds every branch.

| Push to | Shows up on |
|---|---|
| `feat/…` or `feature/…` | preview.egemengunel.com, and the branch's own `pages.dev` address |
| `prod` | egemengunel.com, the live site |
| any other branch | its own `pages.dev` address |

The preview is automatic: `.github/workflows/preview.yml` force-pushes a feature
branch to `preview`, the branch preview.egemengunel.com points to. The last push
wins, so never commit to `preview` itself. A branch needs the workflow file in it,
so cut new branches from an up-to-date `master`.

The workflow clears the preview cache only when the repository has a
`CLOUDFLARE_PURGE_TOKEN` secret. Without it, and after every push to `prod`, clear
it by hand once the deploy is done (see below), with the host that changed:

```bash
cf cache purge -z egemengunel.com --body '{"hosts":["preview.egemengunel.com"]}' --force
```

## Architecture

A React 18 + TypeScript + Vite SPA, deployed as static files to Cloudflare Pages.
No backend, no data fetching. The styles are plain CSS (`home.css`, `case.css`);
Tailwind is only there for its reset in `src/index.css`.

### Where the content lives

- Homepage and app pages: `src/pages/home/apps.ts` (facts, colors, experience)
  and `AppPage.tsx` (the chapters of each app).
- Case studies: `src/data/caseStudiesData.ts`, typed by `CaseStudy` in
  `src/types/caseStudy.ts`.
- Titles, descriptions and the app intros: `src/data/pages.ts`.

Before writing or editing the copy of any case study, read
`docs/writing-a-case-study.md`. It covers the order of work (source material,
then questions, then a voice note, then prose, then screens), what a section has
to contain, the voice rules, and what never goes on the page.

### Case study page layout

There is no page that lists case studies. Each one is reached from inside its app
(`/<slug>`), wears that app's colors from `src/pages/home/apps.ts`,
and its arrow leads back there. `/case-studies/<slug>` still works as a link of its
own, because CVs use it; the bare `/case-studies` redirects to the homepage, and an app
without a study would redirect to its app page. Coughylyzer
is not one of the four apps, so it is linked from its line in Experience.

The page is `src/pages/caseStudy/`. The first screen is the whole story for someone
who skims (title, problem, approach, outcome, one screen), and under it every section
is a title that opens. Three decisions there are load-bearing:

- **The second section starts open.** It is the strongest one by the writing guide,
  and without it a reader who never clicks sees no work at all.
- **Antenna's `widget-*` images are not shown.** `tiles.tsx` draws them in code,
  keyed by file name, on one grid where a wide tile is exactly two small ones and
  the gap. A chapter whose remaining media mixes tiles and images loses that grid.
- **iOS Safari paints behind its bars with the html background**, so the page sets it
  to the app's flat `base` color.

### Routing

`BrowserRouter` in `main.tsx`; routes declared in `App.tsx`. The homepage and the four
app pages are **one route** (`/:app?`, `src/pages/home/Home.tsx`): `/lucid` is the
homepage with Lucid open. Splitting them would remount the page and kill the animation
where the icon grows into the app. Any other single-segment address is the not found page.

Things about opening and closing that are easy to break:

- **Only first screens wait behind the icons.** Drawing all four pages in advance took
  WebKit from 300 MB to 1 GB on the homepage. The rest of a page is added on press.
- **The icon animation is for tapping an icon.** A direct link, the way back from a case
  study and an iPhone edge swipe (`swipe.ts`) show the app at once, where it was left.
- **The arrows go back in history** when they can, so the browser's own back button never
  reopens what was just closed.
- **Every opening and closing has a time limit** (`done` in `motion.ts`), because Safari can
  stop giving out frames.
- **The movement is in `motion.ts`, as keyframes of transform, opacity and blur.** Those play
  outside the page's thread. A clip-path, or anything set per frame, brings the stutter back.
- **The clock on an iPhone is colored through `components/Clock.tsx`** and the background of
  `<html>`. In dark mode only dark colors stay solid there, so light pages use their ink.

There is no CV on the site on purpose: there is one per role and country, and each person
gets theirs by email.

### Cloudflare Pages constraints

- **Never emit a top-level `404.html`.** Cloudflare enables SPA fallback only in
  its absence; adding one silently breaks every deep link on hard refresh.
- `public/_redirects` and `public/_headers` are copied verbatim into `dist/` by
  Vite and configure the fallback and asset caching. Verify they survive in
  `dist/` after build changes.

- **After a deploy, wait before loading the site, then purge the cache.** While Cloudflare
  switches versions, a new script can be answered with `index.html` and cached as that for
  a year, which leaves a blank page. Check with a throwaway query (`/assets/x.js?check=1`)
  first. The inline script in `index.html` repairs visitors who hit it, and
  `public/assets/404.html` is there so a missing asset is a 404 and not the homepage.

### Per-route metadata

Titles and descriptions live in `src/data/pages.ts`. `useDocumentMeta` uses them for the
browser tab. **Social crawlers do not run JS**, so the `share-pages` plugin in
`vite.config.ts` also writes one HTML file per address (`dist/lucid.html`,
`dist/case-studies/lucid.html`) with its own tags. It replaces the homepage tags in
`index.html` by their exact text and fails the build when the two no longer match. All
addresses share one picture, `public/share.jpg`.

### Assets

The homepage and app pages load their pictures and films from
`src/pages/home/media/` by name, through `files.ts`. Every file in there is built
into the site, used or not, and names are often put together from parts
(`devices/${name}-${on}-s.webp`), so search for the name and not the whole path.

App icons for case studies live in `public/icons/` at 256x256. Case study imagery (screens, before/after
pairs) goes in `public/case-studies/<slug>/<YYYY-MM>/`, dated because
in-progress apps keep changing.

Assets come out of the Sketch source files via the Sketch MCP server: use
`run_code` with `sketch.export` (absolute `output` + explicit `filename`). Note
that `get_design_assets` is for design *system* assets (swatches, symbols, text
styles), not frame images. Check with the user before exporting anything beyond
what was asked for — final assets are often exported by hand and may differ from
what is in the Sketch file.

### Every image must be compressed before it is committed

No exceptions, for any image added from any source — a Sketch export, an App
Store screenshot, a hand-export off the Desktop. `cwebp` and `pngquant` are
installed (`brew install webp pngquant` if a machine lacks them); `sips` on
macOS cannot write WebP, so do not reach for it.

```bash
pngquant --quality 65-90 --speed 1 --strip --force --output out.png in.png
cwebp -q 80 in.png -o out.webp
```

Typical saving is 70-85% (the Lucid intro screenshot went 386K to 72K) with no
visible quality loss. Check the result by reading the file back before
committing. Keep new images in line with the ones already there: roughly
80-250K each, and match the pixel scale of the set a file is joining rather
than committing a raw 1290x2796 export.
