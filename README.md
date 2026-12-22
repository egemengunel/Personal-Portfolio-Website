# Personal Portfolio Website

The portfolio of Egemen Günel: a homepage, a page for each app and their case studies.
Visit the live site at [egemengunel.com](https://egemengunel.com).

## 🛠 Tech Stack

- React 18
- TypeScript
- Vite
- Plain CSS, with Tailwind's reset
- Framer Motion

## 🔧 Running it

```bash
npm ci
npm run dev      # dev server on :5173
npm run build    # typecheck and build into dist/
```

## 👤 Author

Egemen Günel
- Website: [egemengunel.com](https://egemengunel.com)
- GitHub: [@egemengunel](https://github.com/egemengunel)
- LinkedIn: [egemengunel](https://linkedin.com/in/egemengunel/)

## 📜 License

MIT License - see the [LICENSE.md](LICENSE.md) file for details

---

© 2024 Egemen Günel. All rights reserved.
## 🧭 Routing & Deployment

The site is a React SPA (`react-router-dom`) deployed to Cloudflare Pages.

Routes:

| Path | Page |
|---|---|
| `/` | Homepage |
| `/lucid`, `/homesketch`, `/cosmo-papers`, `/antenna` | The homepage with that app open |
| `/case-studies/:slug` | A case study |

`/case-studies` and the old `/lab/home` links redirect. Anything else is the not found page.

### Cloudflare Pages notes

- `public/_redirects` contains `/* /index.html 200` so deep links like
  `/case-studies/lucid` resolve on a hard refresh. Cloudflare also falls back to
  SPA behaviour automatically **as long as the build output has no top-level
  `404.html`** — do not add one.
- `public/_headers` caches the fingerprinted `/assets/*` bundle forever and
  forces revalidation of `index.html`.

### Link previews

Social crawlers do not run JavaScript, so the build writes one HTML file per address
(`dist/lucid.html`, `dist/case-studies/lucid.html`) with its own title and description.
See `vite.config.ts` and `src/data/pages.ts`.

### Exporting design assets from Sketch

App icons for case studies live in `public/icons/` at 256x256. Case study imagery (screens,
before/after pairs) goes in `public/case-studies/<slug>/<YYYY-MM>/` — dated,
because in-progress apps keep changing. Assets are exported from the Sketch
source files via the Sketch MCP server (`sketch.export`).

Exported PNGs should be compressed before committing. `sips` on this machine
cannot write WebP, so install the encoder first:

```bash
brew install webp
```
