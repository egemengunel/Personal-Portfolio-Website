import type { CaseStudy } from '../types/caseStudy';

/**
 * Title and description of every address on the site. The pages use them for the browser
 * tab, and the build writes them into one HTML file per address (see vite.config.ts),
 * because the crawlers behind link previews never run the JavaScript.
 *
 * vite.config.ts imports this outside of Vite, so nothing here may use import.meta.
 */

export const SITE_URL = 'https://egemengunel.com';
export const NAME = 'Egemen Günel';

/** What each app does, in a line or two. Also the text on the app's own page. */
export const APP_INTROS = {
  lucid: 'Notes, PDFs, slides and photos go in. Flashcards, quizzes and a tutor that has read all of it come out.',
  homesketch:
    'One photo in. Your own room back in a new style, from the same angle, with the walls and windows where you left them.',
  'cosmo-papers':
    'NASA has published a picture of space every day since 1995. Cosmo Papers turns them into wallpapers.',
  antenna:
    'Point the camera at a bug. The verdict comes first, the name second, and your photo never leaves the device.',
} as const;

const APP_NAMES: Record<keyof typeof APP_INTROS, string> = {
  lucid: 'Lucid',
  homesketch: 'HomeSketch',
  'cosmo-papers': 'Cosmo Papers',
  antenna: 'Antenna',
};

export interface Page {
  path: string;
  title: string;
  description: string;
  /** What the picture in a link preview shows. Made by scripts/share-cards.mjs. */
  imageAlt: string;
}

/** The picture in link previews: /lucid has /share/lucid.jpg, a case study /share/lucid-case-study.jpg. */
export const shareImage = (path: string) => {
  if (path === '/') return '/share.jpg';
  const slug = path.split('/').pop();
  return `/share/${slug}${path.startsWith('/case-studies/') ? '-case-study' : ''}.jpg`;
};

export const HOME: Page = {
  path: '/',
  title: `${NAME} · Product and design engineer`,
  description:
    'I design iOS apps and then build them, from first sketch to App Store. Lucid, HomeSketch, Cosmo Papers and Antenna.',
  imageAlt: 'The icons of Lucid, HomeSketch, Cosmo Papers and Antenna above the name Egemen Günel',
};

export const APP_PAGES: Page[] = (Object.keys(APP_INTROS) as (keyof typeof APP_INTROS)[]).map((slug) => ({
  path: `/${slug}`,
  title: `${APP_NAMES[slug]} · ${NAME}`,
  description: APP_INTROS[slug],
  imageAlt: `The ${APP_NAMES[slug]} icon and name beside a screen of the app`,
}));

/** Takes the study instead of importing them all, so the homepage does not download their text. */
export const studyPage = (study: CaseStudy): Page => ({
  path: `/case-studies/${study.slug}`,
  title: `${study.title} case study · ${NAME}`,
  description: study.tagline,
  imageAlt: `${study.title} case study. ${study.tagline}`,
});
