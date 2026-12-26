/**
 * Makes the pictures that link previews show, one for every app and case study, in
 * public/share. Run it after changing a headline or a tagline, or adding a study:
 *
 *   node scripts/share-cards.mjs
 *
 * Needs Node 23 or newer, Google Chrome, and sips, which macOS has.
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { caseStudies } from '../src/data/caseStudiesData.ts';

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const at = (path) => pathToFileURL(resolve(path)).href;
const studies = 'public/case-studies';

// Colors and headlines from src/pages/home/apps.ts, which only Vite can load.
const APPS = {
  lucid: {
    bg: '#fddcd1', ink: '#4a0f2c', soft: '#6f2446',
    headline: 'Everything you study, in one place.',
    screens: [`${studies}/lucid/2026-12/collection.webp`, `${studies}/lucid/2026-12/make-definition.webp`],
  },
  homesketch: {
    bg: 'radial-gradient(120% 90% at 70% 45%, #dd7446 0%, #c4532d 45%, #a03c20 100%)', ink: '#fff', soft: '#fff', wide: true,
    headline: 'See the room before you build it.',
    screens: [`${studies}/homesketch/2026-12/result.webp`, `${studies}/homesketch/2026-12/create.webp`],
  },
  'cosmo-papers': {
    bg: 'radial-gradient(110% 90% at 75% 20%, #27306b 0%, #0d1033 45%, #04050f 100%)', ink: '#fff', soft: '#c9cdea',
    headline: 'The universe, on your Lock Screen.',
    // Only pictures that may be reused, with their credit on the card. Many in the app belong to their photographers.
    screens: ['src/pages/home/media/lock/hubble-webb.webp', 'src/pages/home/media/lock/nebulae.webp'],
    credits: ['Picture: NASA, ESA, CSA, STScI, K. Pontoppidan, A. Pagan (STScI)', 'Picture: NASA, ESA, CSA, STScI, Webb ERO Production Team'],
  },
  antenna: {
    bg: '#a2d393', ink: '#0d3b1e', soft: '#2b5238',
    headline: 'Know if it’s dangerous. Then know its name.',
    screens: [`${studies}/antenna/2026-12/finds.webp`, `${studies}/antenna/2026-12/home.webp`],
  },
  coughylyzer: {
    bg: '#d5dfec', ink: '#16202e', soft: '#45546a', square: true,
    screens: ['public/projects/coughylyzer/coughylyzer1.webp'],
  },
};

const card = ({ bg, ink, soft, wide, square }, { name, icon, title, label, screen, credit }) => `<!doctype html><meta charset="utf-8"><style>
@font-face { font-family: Display; src: url(${at('node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff2')}); }
@font-face { font-family: Text; font-weight: 100 900; src: url(${at('node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2')}); }
* { margin: 0; box-sizing: border-box; }
body { width: 1200px; height: 630px; overflow: hidden; position: relative; background: ${bg}; color: ${ink}; font-family: Text; }
main { position: absolute; inset: 64px auto 60px 72px; width: ${wide ? 600 : 640}px; display: flex; flex-direction: column; }
.app { display: flex; align-items: center; gap: 18px; font-size: 30px; font-weight: 600; }
.app img { width: 76px; filter: drop-shadow(0 6px 10px #0003); }
h1 { margin: auto 0; font: 400 ${title.length > 60 ? 74 : 88}px/1.04 Display; letter-spacing: -.015em; text-wrap: balance; }
.by { font-size: 26px; color: ${soft}; }
.credit { position: absolute; right: 24px; bottom: 16px; padding: 6px 12px; border-radius: 99px; background: #000b; font-size: 15px; color: #fff; }
.screen { position: absolute; right: ${wide ? 64 : 104}px; top: 72px; width: ${wide ? 430 : 340}px; filter: drop-shadow(0 24px 34px #0004); }
${square ? '.screen { right: 72px; top: 72px; width: 400px; height: 640px; object-fit: cover; border-radius: 32px 32px 0 0; }' : ''}
</style><main><p class="app"><img src="${at(icon)}">${name}</p><h1>${title}</h1><p class="by">${label}</p></main><img class="screen" src="${at(screen)}">${credit ? `<p class="credit">${credit}</p>` : ''}`;

const temp = mkdtempSync(join(tmpdir(), 'share-'));
mkdirSync('public/share', { recursive: true });

const shoot = (file, html) => {
  writeFileSync(join(temp, 'card.html'), html);
  execFileSync(CHROME, ['--headless=new', '--hide-scrollbars', '--allow-file-access-from-files', '--window-size=1200,630', `--user-data-dir=${temp}/profile`, `--screenshot=${temp}/card.png`, at(join(temp, 'card.html'))], { stdio: 'ignore' });
  execFileSync('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '82', `${temp}/card.png`, '--out', `public/share/${file}.jpg`], { stdio: 'ignore' });
  console.log(`public/share/${file}.jpg`);
};

for (const study of caseStudies) {
  const { slug, title: name, tagline } = study;
  const app = APPS[slug];
  const icon = app.headline ? `src/pages/home/media/${slug}-icon.webp` : `public${study.icon}`;
  if (app.headline) shoot(slug, card(app, { name, icon, title: app.headline, label: 'Egemen Günel', screen: app.screens[0], credit: app.credits?.[0] }));
  shoot(`${slug}-case-study`, card(app, { name, icon, title: tagline, label: 'Case study by Egemen Günel', screen: app.screens.at(-1), credit: app.credits?.at(-1) }));
}
rmSync(temp, { recursive: true, force: true });
