/** The Experience list on the homepage. The build also writes it into the HTML, see vite.config.ts. */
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
    detail: 'My thesis was Coughylyzer, a cough classifier that runs on the phone, and the app around it.',
    caseStudy: '/case-studies/coughylyzer',
  },
];
