import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { visualizer } from 'rollup-plugin-visualizer';
import { caseStudies } from './src/data/caseStudiesData';
import { APP_PAGES, HOME, SITE_URL, studyPage } from './src/data/pages';

/**
 * Writes dist/lucid.html, dist/case-studies/lucid.html and so on: the same page as
 * index.html, with its own title and description. Link previews read only the HTML.
 */
const sharePages = (): Plugin => ({
  name: 'share-pages',
  apply: 'build',
  closeBundle() {
    const text = (value: string) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
    const home = readFileSync('dist/index.html', 'utf8');
    for (const page of [...APP_PAGES, ...caseStudies.map(studyPage)]) {
      let html = home;
      for (const [from, to] of [
        [`>${HOME.title}<`, `>${text(page.title)}<`],
        [`"${HOME.title}"`, `"${text(page.title)}"`],
        [`"${HOME.description}"`, `"${text(page.description)}"`],
        [`"${SITE_URL}/"`, `"${SITE_URL}${page.path}"`],
      ]) {
        if (!html.includes(from)) throw new Error(`index.html and src/data/pages.ts no longer match: ${from}`);
        html = html.split(from).join(to);
      }
      const file = `dist${page.path}.html`;
      mkdirSync(dirname(file), { recursive: true });
      writeFileSync(file, html);
    }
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