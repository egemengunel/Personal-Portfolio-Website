/**
 * Content for the homepage and the page of each app.
 */

import { APP_INTROS } from '../../data/pages';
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
  /** Nothing here should need an update when a new version ships. */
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
    body: APP_INTROS.lucid,
    facts: [
      ['My part', 'Design and the whole iPhone app'],
      ['With', 'A friend on the backend'],
      ['Built with', 'SwiftUI and UIKit'],
      ['Runs on', 'iPhone, iPad, iPhone Duo'],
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
    body: APP_INTROS.homesketch,
    facts: [
      ['My part', 'Design and engineering, on my own'],
      ['Choose from', 'More than thirty styles'],
      ['Built with', 'SwiftUI, Metal, Supabase'],
      ['Runs on', 'iPhone, iPad, iPhone Duo'],
    ],
    appStore: 'https://apps.apple.com/app/id6756826737',
    site: 'gethomesketch.app',
    caseStudy: '/case-studies/homesketch',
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
    body: APP_INTROS['cosmo-papers'],
    facts: [
      ['My part', 'Design and engineering, on my own'],
      ['First shipped', '2025'],
      ['Built with', 'SwiftUI, Metal, Supabase'],
      ['Runs on', 'iPhone, iPad, iPhone Duo'],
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
    body: APP_INTROS.antenna,
    facts: [
      ['My part', 'Design and engineering, on my own'],
      ['Identifies', 'About 450 species, on the device'],
      ['Built with', 'SwiftUI, Core ML, Vision'],
      ['Runs on', 'iPhone, iPad, iPhone Duo'],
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

export const getApp = (slug: string | null | undefined) => APPS.find((a) => a.slug === slug) ?? null;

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
