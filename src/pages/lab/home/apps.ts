/**
 * Content for the homepage prototypes at /lab/home. A separate copy on purpose,
 * like the other lab mocks, so experimenting here cannot break the real pages.
 *
 * Versions and dates were checked against the App Store on 18 Dec 2026.
 */

import { file } from './files';

export type AppSlug = 'lucid' | 'homesketch' | 'cosmo-papers' | 'antenna';

export interface LabApp {
  slug: AppSlug;
  name: string;
  kind: string;
  icon: string;
  /** Resting tilt in the cluster, in degrees. Matches the portfolio PDF cover. */
  tilt: number;
  /** What the app does for you. Plain words, said once, as a statement. */
  headline: string;
  body: string;
  /** The release `latest` describes. */
  version: string;
  /** What that release changed. */
  latest: string;
  facts: [label: string, value: string][];
  appStore: string;
  /** The app's own landing page, without the protocol. */
  site: string;
  /** Null until the case study exists. */
  caseStudy: string | null;
  /** The app's own world: page color, the same as one flat color, ink, and the button that sits on it. */
  world: { bg: string; base: string; ink: string; soft: string; button: string; onButton: string };
}

export const APPS: LabApp[] = [
  {
    slug: 'lucid',
    name: 'Lucid',
    kind: 'AI study app',
    icon: file('lucid-icon.webp'),
    tilt: 9,
    headline: 'Everything you study, in one place.',
    body: 'Notes, PDFs, slides and photos go in. Flashcards, quizzes and a tutor that has read all of it come out.',
    version: '1.2',
    latest: 'Swipe through your cards, and turn quiz mistakes into a new deck.',
    facts: [
      ['Status', 'In review'],
      ['Runs on', 'iPhone, iPad, iPhone Duo'],
      ['My part', 'Design and the iPhone app'],
    ],
    appStore: 'https://apps.apple.com/app/id6766661083',
    site: 'uselucid.app',
    caseStudy: '/case-studies/lucid',
    world: {
      // The ground color in the PortfolioFilms project. The films are drawn on it.
      bg: '#fddcd1',
      base: '#fddcd1',
      ink: '#4a0f2c',
      soft: '#6f2446',
      button: '#4a0f2c',
      onButton: '#ffffff',
    },
  },
  {
    slug: 'homesketch',
    name: 'HomeSketch',
    kind: 'AI interior design',
    icon: file('homesketch-icon.webp'),
    tilt: 3,
    headline: 'See the room before you build it.',
    body: 'One photo in. Your own room back in a new style, from the same angle, with the walls and windows where you left them.',
    version: '2.0',
    latest: 'The three-step setup is gone. Photo, styles and colors now share one screen.',
    facts: [
      ['Released', '3 Dec 2026'],
      ['Runs on', 'iPhone, iPad, iPhone Duo'],
      ['My part', 'All of it'],
    ],
    appStore: 'https://apps.apple.com/app/id6756826737',
    site: 'gethomesketch.app',
    caseStudy: null,
    world: {
      bg: 'radial-gradient(120% 90% at 70% 45%, #dd7446 0%, #c4532d 45%, #a03c20 100%)',
      base: '#c4532d',
      ink: '#ffffff',
      soft: '#fff1ea',
      button: '#ffffff',
      onButton: '#8a2f14',
    },
  },
  {
    slug: 'cosmo-papers',
    name: 'Cosmo Papers',
    kind: 'Space wallpapers',
    icon: file('cosmo-papers-icon.webp'),
    tilt: -4,
    headline: 'The universe, on your Lock Screen.',
    body: 'NASA has published a picture of space every day since 1995. Cosmo Papers turns them into wallpapers.',
    version: '2.1',
    latest: 'Today’s picture arrives the same morning, and the most beautiful ones rise to the top.',
    facts: [
      ['Released', '14 Nov 2026'],
      ['Runs on', 'iPhone, iPad, iPhone Duo'],
      ['My part', 'All of it'],
    ],
    appStore: 'https://apps.apple.com/app/id6746357481',
    site: 'cosmopapers.app',
    caseStudy: '/case-studies/cosmo-papers',
    world: {
      bg: 'radial-gradient(110% 90% at 75% 20%, #27306b 0%, #0d1033 45%, #04050f 100%)',
      base: '#0a0c26',
      ink: '#ffffff',
      soft: '#c9cdea',
      button: '#ffffff',
      onButton: '#0b0e2a',
    },
  },
  {
    slug: 'antenna',
    name: 'Antenna',
    kind: 'Bug identifier',
    icon: file('antenna-icon.webp'),
    tilt: -8,
    headline: 'Know if it’s dangerous. Then know its name.',
    body: 'Point the camera at a bug. The verdict comes first, the name second, and your photo never leaves the device.',
    version: '1.0',
    latest: 'The first release.',
    facts: [
      ['Released', '8 Dec 2026'],
      ['Runs on', 'iPhone, iPad, iPhone Duo'],
      ['My part', 'All of it'],
    ],
    appStore: 'https://apps.apple.com/app/id6820905874',
    site: 'getantenna.app',
    caseStudy: '/case-studies/antenna',
    world: {
      bg: '#a2d393',
      base: '#a2d393',
      ink: '#0d3b1e',
      soft: '#2b5238',
      button: '#0d3b1e',
      onButton: '#ffffff',
    },
  },
];

export const getApp = (slug: string | null) => APPS.find((a) => a.slug === slug) ?? null;

export const EXPERIENCE: { when: string; what: string; detail: string; caseStudy?: string }[] = [
  {
    when: '2025 to now',
    what: 'Independent design and iOS engineer',
    detail: 'Four apps, from the first Sketch frame to App Store review. Lucid is with a friend on the backend.',
  },
  {
    when: 'Jun to Sep 2025',
    what: 'Web developer intern, WeDance, Munich (remote)',
    detail: 'Real-time chat that reconnects on its own, and a Facebook event import that grew listings by 40%. Nuxt, Vue, TypeScript.',
  },
  {
    when: 'Sep 2024',
    what: 'First place, AI campaign program',
    detail: 'Lucerne University of Applied Sciences.',
  },
  {
    when: '2022 to 2026',
    what: 'Computer Engineering, Opole University of Technology',
    detail: 'My thesis was Coughylyzer, a cough classifier that runs on the phone and tells you how unsure it is.',
    caseStudy: '/case-studies/coughylyzer',
  },
];
