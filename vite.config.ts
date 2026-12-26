import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { visualizer } from 'rollup-plugin-visualizer';
import { caseStudies } from './src/data/caseStudiesData';
import { EXPERIENCE } from './src/data/experience';
import { APP_PAGES, HOME, NAME, shareImage, SITE_URL, studyPage, type Page } from './src/data/pages';

const escape = (value: string) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const p = (text: string) => `<p>${escape(text)}</p>`;
const link = (href: string, text: string) => `<a href="${href}">${escape(text)}</a>`;

/**
 * The words of a page as plain HTML, for whoever does not run the JavaScript: most AI
 * assistants, some search engines, and a visitor whose script did not load.
 */
function plainText(page: Page) {
  const study = caseStudies.find((s) => studyPage(s).path === page.path);
  const list = (items: string[]) => `<ul>${items.map((item) => `<li>${item}</li>`).join('')}</ul>`;
  const back = `<p>${link('/', NAME)}</p>`;
  if (study) {
    const { problem, approach, outcome } = study.summary ?? {};
    return [
      `<h1>${escape(`${study.title}: ${study.tagline}`)}</h1>`,
      p(`A case study by ${NAME}. ${study.role}.`),
      ...[problem, approach, outcome].map((text) => (text ? p(text) : '')),
      study.metrics ? list(study.metrics.map((m) => escape(`${m.label}: ${m.value}`))) : '',
      ...study.sections.map((s) => `<h2>${escape(s.heading)}</h2>${s.body.map(p).join('')}`),
      p(`Built with ${study.stack.join(', ')}.`),
      ...(study.links ?? []).map((l) => `<p>${link(l.href, l.label)}</p>`),
      back,
    ].join('\n');
  }
  const studyLine = (s: (typeof caseStudies)[number]) => `${link(studyPage(s).path, `${s.title} case study`)}: ${escape(s.tagline)}`;
  const name = (app: Page) => app.title.split(' · ')[0];
  if (page !== HOME) {
    const own = caseStudies.filter((s) => `/${s.slug}` === page.path);
    return [`<h1>${escape(name(page))}</h1>`, p(page.description), list(own.map(studyLine)), back].join('\n');
  }
  return [
    `<h1>${NAME}</h1>`,
    p(page.description),
    `<h2>Apps</h2>${list(APP_PAGES.map((app) => `${link(app.path, name(app))}: ${escape(app.description)}`))}`,
    `<h2>Case studies</h2>${list(caseStudies.map(studyLine))}`,
    `<h2>Experience</h2>${list(EXPERIENCE.map((e) => escape(`${e.when}: ${e.what}. ${e.detail}`)))}`,
    `<p>${link('https://github.com/egemengunel', 'GitHub')} ${link('https://linkedin.com/in/egemengunel', 'LinkedIn')}</p>`,
  ].join('\n');
}

/**
 * Writes dist/lucid.html, dist/case-studies/lucid.html and so on: the same page as
 * index.html, with its own title, description, picture and words. Link previews read only
 * the HTML. Also writes the sitemap, so a new page cannot be forgotten in it.
 */
const sharePages = (): Plugin => ({
  name: 'share-pages',
  apply: 'build',
  closeBundle() {
    const home = readFileSync('dist/index.html', 'utf8');
    const pages = [HOME, ...APP_PAGES, ...caseStudies.map(studyPage)];
    for (const page of pages) {
      let html = home;
      if (!existsSync(`dist${shareImage(page.path)}`)) throw new Error(`No share picture for ${page.path}. Run node scripts/share-cards.mjs`);
      for (const [from, to] of [
        [`>${HOME.title}<`, `>${escape(page.title)}<`],
        [`"${HOME.title}"`, `"${escape(page.title)}"`],
        [`"${HOME.description}"`, `"${escape(page.description)}"`],
        [`"${HOME.imageAlt}"`, `"${escape(page.imageAlt)}"`],
        [`"${SITE_URL}/"`, `"${SITE_URL}${page.path}"`],
        [`"${SITE_URL}/share.jpg"`, `"${SITE_URL}${shareImage(page.path)}"`],
        ['<div id="root"></div>', `<div id="root"></div>\n    <noscript>\n${plainText(page)}\n    </noscript>`],
      ]) {
        if (!html.includes(from)) throw new Error(`index.html and src/data/pages.ts no longer match: ${from}`);
        html = html.split(from).join(to);
      }
      const file = page === HOME ? 'dist/index.html' : `dist${page.path}.html`;
      mkdirSync(dirname(file), { recursive: true });
      writeFileSync(file, html);
    }
    const urls = pages.map((page) => `  <url><loc>${SITE_URL}${page.path}</loc></url>`).join('\n');
    writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
  },
});

export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    sharePages(),
    mode === 'analyze' && visualizer({
      open: true,
      gzipSize: true,
      brotliSize: true,
    }),
  ].filter(Boolean),
  define: {
    'process.env.NODE_ENV': JSON.stringify(mode)
  },
  optimizeDeps: {
    include: ['react', 'react-dom', 'react/jsx-dev-runtime'],
    force: true // Force dependency optimization on every serve
  },
  server: {
    watch: {
      usePolling: true // Add polling for better HMR
    },
    hmr: {
      overlay: true // Show HMR overlay for better error reporting
    }
  },
  build: {
    target: 'esnext',
    minify: 'terser',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor': ['react', 'react-dom', 'framer-motion'],
          'icons': ['react-icons']
        }
      }
    },
    commonjsOptions: {
      include: [/node_modules/],
      extensions: ['.js', '.cjs']
    }
  }
}));