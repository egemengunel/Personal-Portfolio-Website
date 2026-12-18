/**
 * Content for the homepage prototypes at /lab/home. A separate copy on purpose,
 * like the other lab mocks, so experimenting here cannot break the real pages.
 *
 * Versions and dates were checked against the App Store on 18 Dec 2026.
 */

export type AppSlug = 'lucid' | 'homesketch' | 'cosmo-papers' | 'antenna';

export interface LabApp {
  slug: AppSlug;
  name: string;
  kind: string;
  icon: string;
  /** Resting tilt in the cluster, in degrees. Matches the portfolio PDF cover. */
  tilt: number;
  /** The one decision worth opening the app for. */
  decision: string;
  body: string;
  /** The release `latest` describes. */
  version: string;
  /** What that release changed. */
  latest: string;
  facts: [label: string, value: string][];
  appStore: string;
  /** Null until the case study exists. */
  caseStudy: string | null;
  panels: string[];
  /** The app's own world: page color, ink, and the button that sits on it. */
  world: { bg: string; ink: string; soft: string; button: string; onButton: string };
}

const panels = (slug: string, count: number) =>
  Array.from({ length: count }, (_, i) => `/lab/home/${slug}-${i + 1}.webp`);

export const APPS: LabApp[] = [
  {
    slug: 'lucid',
    name: 'Lucid',
    kind: 'AI study app',
    icon: '/lab/home/lucid-icon.webp',
    tilt: 9,
    // The word joiner keeps sign-in on one line.
    decision: 'I took the sign-\u2060in wall out of onboarding.',
    body: 'You start as a guest, and Lucid asks for an account when there is something worth keeping. 82% of the people who start onboarding finish it. I design the app and build all of the iOS client. A friend builds the backend.',
    version: '1.2',
    latest: 'Swipeable flashcards, quiz mistakes that turn into a new deck, and layouts that keep every card clear of the fold on iPhone Duo.',
    facts: [
      ['Status', 'In review'],
      ['Runs on', 'iPhone, iPad, iPhone Duo'],
      ['Made by', 'Two of us'],
    ],
    appStore: 'https://apps.apple.com/app/id6766661083',
    caseStudy: '/case-studies/lucid',
    panels: panels('lucid', 6),
    world: {
      bg: 'linear-gradient(165deg, #ffd3c2 0%, #ffb3c4 55%, #ff8fbb 100%)',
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
    icon: '/lab/home/homesketch-icon.webp',
    tilt: 3,
    decision: 'The same room. New finishes.',
    body: 'You photograph a room and see it restyled, with the camera angle and the furniture where you left them. I wanted to see a renovation before paying for one, not a fantasy room that a contractor could never build.',
    version: '2.0',
    latest: 'One sheet instead of a three-step wizard. Styles and colors fuse onto your photo like drops of glass.',
    facts: [
      ['Released', '3 Dec 2026'],
      ['Runs on', 'iPhone, iPad, iPhone Duo'],
      ['Made by', 'Me'],
    ],
    appStore: 'https://apps.apple.com/app/id6756826737',
    caseStudy: null,
    panels: panels('homesketch', 6),
    world: {
      bg: 'radial-gradient(120% 90% at 70% 45%, #dd7446 0%, #c4532d 45%, #a03c20 100%)',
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
    icon: '/lab/home/cosmo-papers-icon.webp',
    tilt: -4,
    decision: 'I cut the API. Then the local catalog went stale.',
    body: 'NASA’s picture API kept going down and took my only app with it, so I bundled the whole archive. That fixed the outages and froze the catalog. So I rebuilt it again.',
    version: '2.1',
    latest: 'The catalog moved to a server, and a vision model ranks the pictures, so today’s photo arrives the same morning.',
    facts: [
      ['Released', '14 Nov 2026'],
      ['Runs on', 'iPhone, iPad, iPhone Duo'],
      ['Made by', 'Me'],
    ],
    appStore: 'https://apps.apple.com/app/id6746357481',
    caseStudy: '/case-studies/cosmo-papers',
    panels: panels('cosmo', 4),
    world: {
      bg: 'radial-gradient(110% 90% at 75% 20%, #27306b 0%, #0d1033 45%, #04050f 100%)',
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
    icon: '/lab/home/antenna-icon.webp',
    tilt: -8,
    decision: 'Confidence had to change the shape of the answer.',
    body: 'Point the camera at a bug and the first thing you get is whether to worry. When the model is unsure, the screen stops naming one species and shows a shortlist, with the riskiest one to assume until you know.',
    version: '1.0',
    latest: 'Identification runs on the phone itself. I designed the app twice: the first home screen opened on a hornet, and I wanted to close it.',
    facts: [
      ['Released', '8 Dec 2026'],
      ['Runs on', 'iPhone, iPad, iPhone Duo'],
      ['Made by', 'Me'],
    ],
    appStore: 'https://apps.apple.com/app/id6820905874',
    caseStudy: '/case-studies/antenna',
    panels: panels('antenna', 6),
    world: {
      bg: 'radial-gradient(130% 46% at 78% 112%, #a9d795 99.6%, transparent 100%), radial-gradient(150% 60% at 12% 116%, #c6e3b4 99.6%, transparent 100%), linear-gradient(180deg, #fddccb 0%, #fbeadb 100%)',
      ink: '#0d3b1e',
      soft: '#2b5238',
      button: '#0d3b1e',
      onButton: '#ffffff',
    },
  },
];

export const getApp = (slug: string | null) => APPS.find((a) => a.slug === slug) ?? null;

export const EXPERIENCE = [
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
  },
];
