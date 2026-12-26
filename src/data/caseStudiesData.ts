import type { CaseStudy } from '../types/caseStudy';

export const caseStudies: CaseStudy[] = [
  {
    slug: 'antenna',
    title: 'Antenna',
    tagline: 'Telling someone a spider might be venomous when the model is only half sure.',
    role: 'Design & iOS engineering',
    icon: '/icons/antenna-icon.png',
    stack: ['Swift 6', 'SwiftUI', 'Core ML', 'Vision', 'SwiftData', 'Supabase'],
    links: [
      {
        label: 'View on App Store',
        href: 'https://apps.apple.com/app/id6820905874',
      },
    ],
    gallery: [
      { type: 'image', url: '/case-studies/antenna/2026-12/home.webp' },
      { type: 'image', url: '/case-studies/antenna/2026-12/hornet.webp' },
      { type: 'image', url: '/case-studies/antenna/2026-12/today.webp' },
      { type: 'image', url: '/case-studies/antenna/2026-12/finds.webp' },
    ],
    summary: {
      problem:
        "The category has one app built with care and a long tail of thin wrappers that open straight into a camera feed. Nobody in it had decided what an identification app should feel like to use.",
      approach:
        "Answer the danger question first, report conditions instead of threats, and keep one tile shape doing conditions, camera coaching and results so the whole app reads as one thing.",
      outcome:
        "v1.0 went live on 8 December 2026, in 11 languages, with its own layout for iPhone Duo. The design was drawn twice and thrown out once, after the first version put a full-screen photograph of a recluse on the home screen and I did not want to open my own app.",
    },
    designSystem: {
      heading: 'Two greens and Apple\u2019s palette',
      note:
        "These two are the whole brand. Everything else on screen is a system semantic: the gray ramp, the background and label hierarchies in light and dark, and the verdict states, which are Apple\u2019s green, orange and red rather than anything of mine. That last one is the reason for a rule. Brand green and the system harmless green sit close enough together that brand green is banned anywhere near a verdict, because a green accent beside a severity word reads as a safety signal. Type works the same way. Fifteen styles, and fourteen of them are a platform text style with a weight on top, so the whole app grows when somebody turns their text size up. Heading 3, at 24 points, is the only fixed size in it. All of it is set in SF Rounded, for the same reason the corners are 24 rather than 8.",
      palette: [
        { name: 'Accent', value: '#00B91C' },
        { name: 'Accent text', value: '#00450A' },
      ],
      typeScale: [
        {
          label: 'Heading 1',
          sample: 'Low',
          size: '2.125rem',
          weight: 700,
          maps: '.largeTitle',
        },
        {
          label: 'Heading 2',
          sample: 'Oriental hornet',
          size: '1.75rem',
          weight: 600,
          maps: '.title',
        },
        {
          label: 'Heading 3',
          sample: 'It pollinates flowers and eats mosquitoes.',
          size: '1.5rem',
          weight: 600,
          maps: 'custom, 24pt',
        },
        {
          label: 'Heading 4',
          sample: 'Search for a region or a place.',
          size: '1.375rem',
          weight: 700,
          maps: '.title2',
        },
        {
          label: 'Heading 5',
          sample: 'Take a new photo',
          size: '1.375rem',
          weight: 600,
          maps: '.title2',
        },
        {
          label: 'Heading 6',
          sample: 'Ask anything about this species',
          size: '1.375rem',
          weight: 400,
          maps: '.title2',
        },
        {
          label: 'Heading 7',
          sample: 'Not sure about this one',
          size: '1.25rem',
          weight: 400,
          maps: '.title3',
        },
        {
          label: 'Body 1',
          sample: 'Select from gallery',
          size: '1.0625rem',
          weight: 600,
          maps: '.headline',
        },
        {
          label: 'Body 2',
          sample: 'Give paper wasp nests space, don\u2019t swat.',
          size: '1.0625rem',
          weight: 400,
          maps: '.body',
        },
        {
          label: 'Body 3',
          sample: '39% match',
          size: '1rem',
          weight: 400,
          maps: '.callout',
        },
        {
          label: 'Body 4',
          sample: '1 ID left',
          size: '0.9375rem',
          weight: 400,
          maps: '.subheadline',
        },
        {
          label: 'Body 5',
          sample: 'Active species near you',
          size: '0.8125rem',
          weight: 600,
          maps: '.footnote',
        },
        {
          label: 'Body 6',
          sample: 'One bug, not the whole leaf.',
          size: '0.75rem',
          weight: 500,
          maps: '.caption',
        },
        {
          label: 'Body 7',
          sample: '06:12\u201319:48',
          size: '0.6875rem',
          weight: 600,
          maps: '.caption2',
        },
        {
          label: 'Body 8',
          sample: 'May be incorrect. Not medical advice.',
          size: '0.6875rem',
          weight: 400,
          maps: '.caption2',
        },
      ],
    },
    sections: [
      {
        id: 'the-category',
        heading: 'One serious app, and a lot of camera feeds',
        body: [
          "Antenna is a bug identifier, and my fourth app on the App Store. I started it because the keyword research said there was room. There is one serious app in the category, Picture Insect, built over years, with a real encyclopedia behind it and an interface somebody clearly designed. Then there is everything else.",
          "Everything else opens straight into a camera feed. The same handful of SF Symbols, the same layout, no personality, and a language model sitting where the identification should be, which is not what a language model is for. None of them look like anyone made a decision.",
          "So the bar was to build the second app in this category that someone opens and can tell was designed. That is the whole brief.",
        ],
      },
      {
        id: 'first-design',
        heading: 'The design that scared me off my own app',
        body: [
          "The first version of Antenna lives in a folder called Deprecated now, and there are two passes in there. The original was Sketch only and never coded, lean enough on color that it was closer to wireframes. The second added the color and the styling, and that one got built.",
          "Both came out of Lucid. I had been living in that app for months, and it is colorful and it is playful, and I wanted the opposite for the next one. Muted, native elements, text doing the work, nothing decorative.",
          "Home was a banner across the top with your location and one useful line, then a large card carrying the most dangerous species around you that season, then Your Finds with a small insight underneath.",
          "The card is what killed it. I was implementing the carousel, I had it running on real species for my own area, and it filled the screen with a hornet and then a recluse. I wanted to close the app. It is my app and I wanted to close it.",
          "Anyone frightened of spiders would have deleted it there. No warning, no setting, nothing at all between opening the app and a full-width photograph of the thing they are afraid of. An identification app cannot open like that.",
          "So I stopped, went back to Sketch, moved every screen into Deprecated and redrew the app from scratch. The camera screens were the only thing worth keeping.",
        ],
        media: [
          {
            type: 'image',
            url: '/case-studies/antenna/2026-12/home-first.webp',
            compareWith: '/case-studies/antenna/2026-12/home.webp',
            compareLabels: ['First version', 'Now'],
            caption: "The first version opens on the most dangerous thing near you, at full width. The photos in it are placeholders.",
          },
          {
            type: 'image',
            url: '/case-studies/antenna/2026-12/behaviour-first.webp',
            compareWith: '/case-studies/antenna/2026-12/behaviour.webp',
            compareLabels: ['First version', 'Now'],
            caption: "Why it is there, and how to keep it out. The paragraphs became icons with two-word labels.",
          },
        ],
      },
      {
        id: 'dashboard-not-alarm',
        heading: 'A dashboard, not an alarm',
        body: [
          "What replaced it reports conditions instead of threats. Your location and the weather, how many species are active around you, when bugs are out today, humidity and what it means, sting risk, and how this season compares to a normal year. In San Francisco in November that was 746 active species, and 13 of them can sting or bite. That is the same information the old card carried, without a photograph of any of them.",
          "The only bugs on the screen now are the ones you found yourself, as thumbnails in Your Finds. You opted into those by photographing them.",
          "The corner radius went from 8 to 24 in the same pass. Eight reads clinical, and this is an app people point at something that frightens them. It should feel calm and a little soft rather than like an instrument.",
        ],
        media: [
          {
            type: 'image',
            url: '/case-studies/antenna/2026-09/widget-active-species.webp',
            caption: 'The tile the screen opens on. A count, a word for it, and the one line that matters: 13 of them can sting or bite.',
          },
          {
            type: 'image',
            url: '/case-studies/antenna/2026-09/widget-peak-activity.webp',
            span: 'half',
            caption: 'When they are out today. The dotted line is the rest of the day, with the weather.',
          },
          {
            type: 'image',
            url: '/case-studies/antenna/2026-09/widget-humidity.webp',
            span: 'half',
            caption: 'Humidity, and what it means rather than what it is.',
          },
          {
            type: 'image',
            url: '/case-studies/antenna/2026-12/widget-your-finds.webp',
            caption: 'The only bugs on the screen are the ones you photographed yourself.',
          },
          {
            type: 'image',
            url: '/case-studies/antenna/2026-09/widget-gauge.webp',
            span: 'half',
            caption: 'This season against a normal one.',
          },
          {
            type: 'image',
            url: '/case-studies/antenna/2026-09/widget-sting-risk.webp',
            span: 'half',
            caption: 'Sting risk, and the one instruction that follows from it.',
          },
        ],
      },
      {
        id: 'color-in-the-background',
        heading: 'The color moved to the background',
        body: [
          "Lucid\u2019s rule was that the color is mine and the structure is Apple\u2019s. Antenna is the reverse, and that is deliberate.",
          "The palette is Apple\u2019s semantics, and the brand is two greens: one for surfaces and a deeper one for text on light. Everything on the content layer is glass, so it takes its color from whatever sits behind it rather than carrying any of its own. I wanted to subtract color from the elements themselves, which is the thing Lucid does most of.",
          "What sits behind it is a sky. It tracks the local clock and the season, so the app is lighter at midday than at dusk, and it stops whenever the system says to spend nothing: Reduce Motion, Low Power Mode, a scene that is not in front. It is ported from SwiftUI Sky, an MIT-licensed project, rather than written from scratch. The port is close to the original. What I changed is the timing: I moved the daylight and twilight boundaries and gave each appearance half the daylight arc rather than pinning it to a fixed hour, and those same boundaries drive the app\u2019s light and dark appearance, not just the color of the sky behind it.",
        ],
        media: [
          {
            type: 'image',
            url: '/case-studies/antenna/2026-12/season.webp',
            caption: 'This Season, with the sky showing at the top. Most tiles hold no color of their own, so they take it from what is behind them.',
          },
        ],
      },
      {
        id: 'one-shape',
        heading: 'One shape carries the whole app',
        body: [
          "The tile is the unit. A small label with an icon, one large value, and a line underneath saying what it means. Humidity, 92%, damp air keeps bugs close to cover.",
          "The same object does three unrelated jobs. It reports conditions on Home. It coaches the camera: fill the frame, one bug not the whole leaf. Get closer, as close as is safe. Hold steady, brace your arm or lean in. And it answers questions on a result: what to do, stay calm, lone foragers ignore you. Will there be more, possibly.",
          "That last one is a link. It opens a screen about why it is there and how to keep it out, with icons and short labels instead of paragraphs.",
          "Using one shape for conditions, coaching and answers is what makes it feel like one app. It also means the camera is not its own country with its own visual language, which is where most of these apps come apart.",
        ],
        media: [
          {
            type: 'image',
            url: '/case-studies/antenna/2026-09/widget-humidity.webp',
            span: 'half',
            caption: 'A condition.',
          },
          {
            type: 'image',
            url: '/case-studies/antenna/2026-09/widget-framing.webp',
            span: 'half',
            caption: 'An instruction.',
          },
          {
            type: 'image',
            url: '/case-studies/antenna/2026-09/widget-what-to-do.webp',
            span: 'half',
            caption: 'An answer.',
          },
        ],
      },
      {
        id: 'shutter',
        heading: 'The shutter stays gray until the frame is right',
        body: [
          "Framing is the biggest lever on accuracy in this category, and accuracy is what the one-star reviews are about. Every wrong identification starts with a picture of a leaf.",
          "So the camera coaches you while you aim. Live detection runs on the preview and drives three states: point at a bug, move closer, hold steady. The frame goes from white to orange to green, and the shutter only lights up in the last one. The frame also checks that the thing in it is a bug before it locks on.",
          "It is a hint and not a lock. A gray shutter still takes the photo, so somebody in a hurry can get a bad one through. What catches that is the next screen, which is allowed to say it is not sure.",
        ],
        media: [
          {
            type: 'video',
            url: '/case-studies/antenna/2026-12/camera.mp4',
            poster: '/case-studies/antenna/2026-12/camera.webp',
            frame: '/case-studies/antenna/2026-12/frame.webp',
            caption: 'Closer, steady, and then the shutter lights up. Recreated from the app, because I had no bug at home to film.',
          },
        ],
      },
      {
        id: 'not-sure',
        heading: 'Not sure about this one',
        body: [
          "Coughylyzer put a 0 to 100 score on a model that missed most of what mattered, and the number read as a measurement. That is the mistake I was not going to make twice.",
          "Antenna has no score. Confidence changes the shape of the answer rather than sitting underneath it as a caveat. A high match gives you the verdict first, harmless or use caution or venomous, and then the name. As the match falls the screen becomes a shortlist instead: not sure about this one, three candidates with their own percentages and their own verdicts, and a line under them saying one option here can bite, treat it as the riskiest until you are sure.",
          "I tried confidence bars under each candidate, colored by severity, and took them out. A shorter bar for a lower match reads as this one matters less, and when the lowest match is the one that can hurt you, that is exactly backwards.",
          "The worst mistake is a different one: being sure, and wrong. A hornet called a hoverfly comes back as harmless. So on a confident answer the app also looks at its second and third guess, and if one of them is more dangerous, you get warned about that one too. The cost is that some harmless bugs come with a warning they did not need.",
          "The identification runs on device against a bundled model, so the app is not asking a language model what it is looking at. It knows 450 species, and there are far more than that outside, which is one more reason it has to be able to say it is not sure.",
        ],
        media: [
          {
            type: 'image',
            url: '/case-studies/antenna/2026-12/unsure.webp',
            caption: 'No score and no gauge. Three candidates with their own verdicts, and a line telling you which one to assume until you know.',
          },
        ],
      },
      {
        id: 'iphone-duo',
        heading: 'Designing for a phone that folds',
        body: [
          "Antenna for the iPhone Duo was pretty straightforward. I explored a few ways people lay out their apps on it, and there was not much of a decision left after that.",
          "When I first drew it in September, opening the phone gave you more. Bigger tiles, and a second row in Your Finds. But extra tiles are not a reason to open a phone. So now you see the detail of one of the views instead. It starts on Bugs Out Today, and when you tap This Season or Sting Risk, they open on the side.",
          "A result splits the same way. The photo takes one half, and the verdict and what to do take the other. On a closed phone the answer slides over the photo instead.",
          "The two halves meet at the fold. Apple has a container for that in iOS 27.1, so I did not have to work out where the fold is. iPad uses the same two panes.",
          "The cost is some repetition. The side panel is never empty, so when you first open the phone, the Bugs Out Today tile sits right next to Bugs Out Today.",
        ],
        media: [
          {
            type: 'image',
            url: '/case-studies/antenna/2026-12/duo-home-closed.webp',
            caption: "Closed, you get Home. The buttons stand in a column under the camera.",
          },
          {
            type: 'image',
            url: '/case-studies/antenna/2026-12/duo-home.webp',
            caption: "Open, Home moves over and Bugs Out Today opens beside it.",
          },
          {
            type: 'image',
            url: '/case-studies/antenna/2026-12/duo-result.webp',
            caption: "A result, open. The photo and the answer get a half each.",
          },
        ],
      },
      {
        id: 'where-it-is',
        heading: 'It is live',
        body: [
          "Antenna is out, and you can download it on the App Store. It runs on iPhone, iPhone Duo and iPad, in 11 languages.",
        ],
      },
    ],
  },
  {
    slug: 'lucid',
    title: 'Lucid',
    tagline: 'A study app that had to feel playful without becoming a toy.',
    role: 'Design & iOS engineering',
    icon: '/icons/lucid-icon.png',
    stack: ['Swift 6', 'SwiftUI', 'Supabase', 'MVVM + @Observable'],
    links: [
      {
        label: 'View on App Store',
        href: 'https://apps.apple.com/us/app/lucid-ai-flashcards-quiz/id6766661083',
      },
    ],
    gallery: [
      { type: 'image', url: '/case-studies/lucid/2026-12/collection.webp' },
      { type: 'image', url: '/case-studies/lucid/2026-12/make-definition.webp' },
      { type: 'image', url: '/case-studies/lucid/2026-12/quiz-why.webp' },
      { type: 'image', url: '/case-studies/lucid/2026-12/chat-photo.webp' },
    ],
    summary: {
      problem:
        'Studying meant three apps. One for flashcards, one for quizzes, one for asking a chatbot a question. None of them shared a source, so the same lecture slides had to go in three times to be useful three ways.',
      approach:
        'One app built on a single pile of study material, colorful enough that opening it does not feel like more work, without looking like nobody designed it.',
      outcome:
        'v1.0 shipped in June 2026, and 82% of the people who start onboarding finish it. v1.1 took the sign-in wall out of onboarding. v1.2 rebuilt how you make flashcards, and connected the steps from uploading your notes to practicing your mistakes.',
    },
    metrics: [
      { label: 'First uploads made within the first hour', value: '24 of 27' },
      { label: 'Onboarding completion', value: '81.6%' },
      { label: 'Guests who sign in after arriving', value: '19 of 23' },
    ],
    designSystem: {
      heading: 'Foundations',
      note:
        'Twenty colors to pick from for a collection, each with a hand-tuned dark variant rather than an inversion, and twelve text styles that map onto Dynamic Type instead of fixed point sizes. The sizes below are what those styles render at the default text size. They grow when the reader\u2019s does.',
      palette: [
        { name: 'Red', value: '#F97C7C' },
        { name: 'Coral', value: '#F4A084' },
        { name: 'Orange', value: '#FFC085' },
        { name: 'Yellow', value: '#F9DC7A' },
        { name: 'Olive', value: '#C5CE84' },
        { name: 'Green', value: '#AAD28C' },
        { name: 'Sage', value: '#86B795' },
        { name: 'Mint', value: '#8AD9C6' },
        { name: 'Teal', value: '#7BC4D4' },
        { name: 'Sky Blue', value: '#8EC5FA' },
        { name: 'Denim', value: '#8AA6CC' },
        { name: 'Blue', value: '#9BAFFF' },
        { name: 'Purple', value: '#B49EFF' },
        { name: 'Orchid', value: '#D89CF2' },
        { name: 'Pink', value: '#FA90D2' },
        { name: 'Light Pink', value: '#F7B2BE' },
        { name: 'Berry', value: '#DC8CA8' },
        { name: 'Beige', value: '#E4D2BC' },
        { name: 'Cocoa', value: '#C9A896' },
        { name: 'Slate', value: '#B0BCC9' },
      ],
      typeScale: [
        { label: 'Heading 1', sample: 'Collections', size: '2.125rem', weight: 700, maps: '.largeTitle' },
        { label: 'Heading 2', sample: 'Say hello to Lucid.', size: '1.75rem', weight: 700, maps: '.title' },
        { label: 'Heading 3', sample: 'What are your goals?', size: '1.75rem', weight: 400, maps: '.title' },
        { label: 'Heading 4', sample: 'Name your flashcards', size: '1.375rem', weight: 700, maps: '.title2' },
        { label: 'Heading 5', sample: 'Select a collection', size: '1.25rem', weight: 600, maps: '.title3' },
        { label: 'Heading 6', sample: 'Your subjects', size: '1.25rem', weight: 400, maps: '.title3' },
        { label: 'Body 1', sample: 'Talk with your notes', size: '1.0625rem', weight: 600, maps: '.body' },
        { label: 'Body 2', sample: 'Lucid will adapt to your study style.', size: '1.0625rem', weight: 400, maps: '.body' },
        { label: 'Body 3', sample: 'Prepare for exams', size: '1rem', weight: 600, maps: '.callout' },
        { label: 'Body 4', sample: 'Organize your materials into folders.', size: '1rem', weight: 400, maps: '.callout' },
        { label: 'Body 5', sample: 'Review concepts with customized cards.', size: '0.9375rem', weight: 600, maps: '.subheadline' },
        { label: 'Body 6', sample: 'By continuing, you agree to our terms.', size: '0.8125rem', weight: 600, maps: '.footnote' },
      ],
    },
    sections: [
      {
        id: 'color-and-structure',
        heading: 'The color is mine, the structure is Apple\u2019s',
        body: [
          'Lucid started because a friend and I were students and we were tired of studying across three apps. One for flashcards, one for quizzes, one for asking a chatbot a question. None of them shared a source, so the same lecture slides had to go in three times to be useful three ways. He works on the backend, I do the design and all of the client side.',
          'Studying is a daunting task on its own, and I wanted Lucid to feel like it was on your side rather than like more of the same work. So the app is colorful, and it is colorful on purpose.',
          'The rule I settled on is that the color is mine and the structure is Apple\u2019s. Every icon in the app is an SF Symbol. The tab bar is a real UITabBarController. The sheets are native half sheets. The primary buttons use the system glass prominent style. There is not one hardcoded point size in the type scale: all twelve text styles are named Dynamic Type styles with a weight on top, so the whole app grows when someone turns their text size up.',
          'So the playfulness is all in color, in shape, and in how big things are. Large collection cards with a gradient and a stroke, big icons, secondary colors sitting underneath the glass elements on top of them. Underneath the gradients it behaves exactly like the apps that are already on your phone.',
        ],
      },
      {
        id: 'flashcards',
        heading: 'I was teaching two things at once',
        body: [
          'Anki gives you two text fields for a flashcard, front and back. That is the fast path, and people already understand it. I wanted to do something unique, something that is not just two text fields. So in Lucid you type on the card itself, and you turn it over to write the other side.',
          'In the first version you also had to swipe the finished card away to add it to a stack. So now I was not only teaching you that a card flips, I was teaching you stacking too. I added every hint I could think of. The card flipped on its own when you arrived, and arrows glowed on both sides to say swipe, while there was already a big Save flashcards button sitting at the bottom. That was a conflict, and there was just too much going on. I built the app, so obviously I knew which steps to take. But when you have to teach an interface to people, I do not think it is a good interface.',
          'What I ended up doing is putting the cards side by side, like pages. You do not need to understand any stacking, because you already see the next card. When you finish the term, Definition gets highlighted and everything else is grayed out, so there is only one thing to do. When you start the definition, a new card shows up on the right with a plus on it, and it does a little nudge on its own, like hey, you can add more.',
          'There was a more fun one. Your finished cards sat at the top as a small fanned deck, and you dealt each new card onto it. Fun is the look I want for Lucid, but what happens if someone writes a paragraph as their term? That is super hard to make work on a regular iPhone, let alone on an iPhone Duo and an iPad. And it still had the stack in it, the part I was trying to get rid of. So it did not make it.',
          'What I gave up is the swipe, because adding a card is a button now. I do not see that as a step towards a form. When you tap Term or Definition, the card in front of you still flips like a real flashcard. So by the time you get to studying, you already know what to expect. Tap to turn it around, swipe it when you are done. That swipe used to just dismiss the card. Now it means something: you knew it, or you want to study it again. Be honest with yourself.',
        ],
        media: [
          {
            type: 'image',
            url: '/case-studies/lucid/2026-12/make-first.webp',
            compareWith: '/case-studies/lucid/2026-12/make-term.webp',
            compareLabels: ['Version 1.1', 'Now'],
            caption: 'Before, you had to find out that a card can be swiped. Now you can see that there is a next one.',
          },
          {
            type: 'image',
            url: '/case-studies/lucid/2026-12/try-deck.webp',
            span: 'third',
            caption: 'An early direction. Nicer cards, but you still had to swipe to add one.',
          },
          {
            type: 'image',
            url: '/case-studies/lucid/2026-12/try-fan.webp',
            span: 'third',
            caption: 'The fun one. Those three small cards only work while your terms are one word long.',
          },
          {
            type: 'image',
            url: '/case-studies/lucid/2026-12/try-toss.webp',
            span: 'third',
            caption: 'Term and Definition sit right above the keyboard here. That row is the part I kept.',
          },
          {
            type: 'image',
            url: '/case-studies/lucid/2026-12/make-definition.webp',
            span: 'half',
            caption: 'Once there is a definition, Add card turns green and the next card gets its plus.',
          },
          {
            type: 'image',
            url: '/case-studies/lucid/2026-12/study-knew-it.webp',
            span: 'half',
            caption: 'Studying. Right means you knew it, left means you want to see it again.',
          },
        ],
      },
      {
        id: 'create-button',
        heading: 'I dropped into UIKit for one button',
        body: [
          'The Create button in the tab bar is not a tab. Tapping it opens a half sheet with three options: a new collection, a quiz, or flashcards. Creating something should not be a destination you navigate to and then have to back out of. A sheet you can swipe away is not a burden and it does not take you off the screen you were already on.',
          'On iOS 26 Apple added a tab role for search that changes the whole tab bar layout. The search item gets pulled out to the right as its own action button and the real tabs move over to the leading side, so they are no longer three items centered at the bottom. I wanted that treatment, but for a plus button rather than for search.',
          'SwiftUI would not do it. That role wants to show a view, and I wanted a sheet. Presenting one from there blocked the main thread and deselected whatever tab you were on, so you tapped plus and lost your place. That is not an implementation, it is a bug with a nice appearance.',
          'So the tab bar is a real UITabBarController. Create is an empty view controller that never appears, and the delegate intercepts the selection and presents the sheet instead. There is some hacking in there and I am not going to pretend otherwise.',
          'Since I was already in that file I handled iOS 18 too, which has no floating tab bar and no role that would give me the same thing. There, Create sits in the center, which is where Instagram and TikTok put it, so it is a position people already understand. It does mean the button is in a different place depending on which iOS you are running. I decided that was fine, because in both cases it is in the place that version of iOS has taught people to look.',
        ],
        media: [
          {
            type: 'image',
            url: '/case-studies/lucid/2026-09/tabbar-ios26.webp',
            compareWith: '/case-studies/lucid/2026-09/tabbar-ios18.webp',
            compareLabels: ['iOS 26 & 27', 'iOS 18'],
            compareLayout: 'rows',
            caption: 'The same three destinations. On iOS 26 Create is pulled out to the right as its own button and the tabs move left. On iOS 18 there is no layout that does that, so Create sits in the center.',
          },
        ],
      },
      {
        id: 'collection-color',
        heading: 'One color choice repaints the screen',
        body: [
          'When you create a collection you pick an icon and a color. That color is not just a label on a list row. It becomes the collection\u2019s detail view. The background is a linear gradient running from the color you picked down into the system background, and the Add Study Materials button takes the same color.',
          'The cards carry it too. A collection card is a large gradient, the icon large in one corner and the name large in the other. They are deliberately big, because a list of small rows makes every subject look the same, and this is the screen where your own material lives.',
          'There are twenty colors to pick from. Each one has a hand-tuned dark variant rather than an inverted one, and two deeper tones picked by hand for the smaller things that sit on top of it. Every color in the set has to hold up as a full screen gradient behind real text, not just as a swatch two centimeters wide.',
        ],
        media: [
          {
            type: 'image',
            url: '/case-studies/lucid/2026-12/color-purple.webp',
            compareWith: '/case-studies/lucid/2026-12/color-mint.webp',
            compareLabels: ['Mathematics', 'World History'],
            caption: 'Creating a collection. The card at the top is the real one, and the whole screen follows the color you pick.',
          },
        ],
      },
      {
        id: 'onboarding',
        heading: 'What the onboarding is for',
        body: [
          'Lucid\u2019s onboarding is animated the whole way through. Decorative cards, a carousel, collection cards that blur and get replaced, documents and images and quiz cards sliding in on top of them so it looks like there is something inside. It is more production than most apps this size bother with, and that is on purpose. It is the first thing anyone sees and it sets the expectation that the rest was made with the same care.',
          'Two of the steps ask questions, what your goals are and how you learn best, and they are not decoration. Those answers, along with the institution you pick, choose which suggested prompts appear on the chat screen. Give me a quick pep talk only appears if you said you wanted to stay motivated. They go to the backend as well and affect how the AI answers, though that part is my friend\u2019s side rather than mine.',
          'In the first version the last step was a wall. Sign in with Apple, with no way past it. We put PostHog in to look at that funnel, and around 82% of the people who start onboarding finish it. The drop is immediately after onboarding, not inside it. So we took the wall out, and you can use Lucid as a guest.',
          'What replaced the wall is a set of prompts at the points where signing in is obviously worth something, each with its own wording. Sign in to keep this chat in your history. When you hit a limit it tells you what signing in would give you and that it is free. Instead of asking before you have seen anything, it asks at the moment you would lose something.',
          'In September, 81 people created an account over eleven days and 23 of them signed in. Four did it on arrival. The other nineteen did it later, a median of seven and a half minutes in, at the prompt that fires when their first upload finishes processing. Signing in turned out to be a milestone people reach rather than a gate they pass.',
        ],
        media: [
          {
            type: 'image',
            url: '/case-studies/lucid/2026-12/onboarding-goals.webp',
            compareWith: '/case-studies/lucid/2026-12/onboarding-methods.webp',
            compareLabels: ['Goals', 'How you learn'],
            caption: 'The two steps that ask questions. Both decide what the chat suggests to you later.',
          },
        ],
      },
      {
        id: 'first-session',
        heading: 'Half the people who arrived did nothing at all',
        body: [
          'Those eleven days in September were a paid test. Out of the eighty-one people who created an account, forty-two did nothing. No chatting, no collection, no uploading. They finished onboarding, landed in the app and just stopped. I would have never thought that about half of our users were doing nothing in our app. The ones who did something did it almost immediately: a median of about three minutes to a first upload, and twenty-four of twenty-seven inside the first hour.',
          'We wrote the rule for the test in August, before any money went out. If people install but do not do anything, the product is the problem, and more spending does not fix it. So we stopped.',
          'After onboarding you land on Collections, and when it is empty the screen says it starts with a collection, with one big button under it. I mean that literally. Your chats, your flashcards and your quizzes are only as good as the notes you put in, so that is the very first step. What was missing is everything that comes after it, and that is what most of 1.2 is about.',
          'The other thing we added is reminders. They are local, so they do not cost us anything, and if you studied something they bring you back to that subject. I ask for permission at the end of onboarding, because you have just seen everything the app can do and that is when you are the most motivated. We measure how many people say yes. If it does not work, we will ask at a better moment.',
        ],
      },
      {
        id: 'finished-path',
        heading: 'From your notes to your mistakes',
        body: [
          'You go through onboarding, you create a collection, you upload your algebra notes and your whiteboard photos. And then nothing told you what to do with them. Flashcards and quizzes were there, but you had to go and look for them.',
          'Now when your notes are processed, a little toast comes up and asks how you want to study them. Super simple. I spelled out what each button does, Quiz is test yourself and Flashcards is memorize key facts, because just saying quiz or flashcards asks you to think about it. And it is literally in the name Lucid, being clear.',
          'Say you start with a quiz and get one wrong. The right answer expands and tells you why it is right, your wrong answer stays highlighted, and the other two go dim in the background. We have an explanation for every option, but I only show that one. I did not want a long wall of text the moment you make a mistake. It could have gone in the banner at the bottom, which is what I tried first. Other study apps do it their way, and I wanted this one to be ours.',
          'Undo had to go too. You could see the answer, go back, pick the right one and get ten out of ten, which takes the seriousness out of a quiz. If you skipped a question you can still undo that.',
          'And it would also take away the best part. Get two out of ten wrong, and the main button at the end says Practice 2 mistakes. You tap it and those two are flashcards, and you are already studying them. Retake and Finish are there as small text, so you look at the screen and think, might as well. I also drew a fanned deck and a big score ring for this screen, but they were not really part of our design system and they did not touch what I wanted here.',
          'So your notes become a quiz, and your mistakes become flashcards, without jumping through menus. Whether that moves the forty-two is the number I am watching.',
        ],
        media: [
          {
            type: 'image',
            url: '/case-studies/lucid/2026-12/notes-ready.webp',
            span: 'third',
            caption: 'Your notes finished processing, and the next step comes to you.',
          },
          {
            type: 'image',
            url: '/case-studies/lucid/2026-12/quiz-why.webp',
            span: 'third',
            caption: 'The reason is inside the right answer, and the two that do not matter go dim.',
          },
          {
            type: 'image',
            url: '/case-studies/lucid/2026-12/quiz-result.webp',
            span: 'third',
            caption: 'One big button. Retake and Finish are there if you want them.',
          },
          {
            type: 'image',
            url: '/case-studies/lucid/2026-12/try-result-fan.webp',
            span: 'half',
            caption: 'The fanned deck I drew for the end of a quiz. It did not look like the rest of Lucid.',
          },
          {
            type: 'image',
            url: '/case-studies/lucid/2026-12/try-result-ring.webp',
            span: 'half',
            caption: 'The score ring. Joyful, but it made the score the point instead of the mistakes.',
          },
        ],
      },
      {
        id: 'chat-input',
        heading: 'The weakest thing I shipped was the chat',
        body: [
          'In the first version the chat screen had four suggestion cards above the text field. They read as the primary actions on the screen when they were only meant to be shortcuts. And the text field was glass on a near white background, so the input, the thing the entire screen exists for, ended up as the quietest element on it.',
          'In 1.1 I put the suggestions inside the input, as a row of chips you could scroll. That fixed the order of things, but the examples were pretty generic, and you could never see all of them at the same time.',
          'Now they are three lines of text stacked above the input. If you have collections, up to two of them are about your own notes, which makes them much more tappable. ChatGPT does it like this on its empty screen and that is where I got the idea. The more interesting change is what happens when you tap one. It used to put the text in the field, bring the keyboard up and leave you at the end of a sentence you had already picked. Now we just send it. That is one less step between you and an answer.',
          'Then there are the people who only want the chat. Twelve of the thirty-nine people who did anything in that test used Lucid as a plain AI chat and never brought any material in. That is not the flow I had in mind, but that is what they do, and rather than forcing them through my interface I would rather let them be free. So chat got more ways in. You can take a photo or pick one from your library, with a collection or without.',
          'It also has to be fast. Answers stream in with real formatting, and during testing the app started lagging on math, until iOS just closed it. I could not reproduce it at first. Then my co-founder sent the exact same prompts and it slowed down again, and it was the math engine, with more and more equations piling up while the answer was still coming in. We fixed it before the update went out. I test on an iPhone 12 for this, the oldest one I have. If it is smooth there, it will be fine on the newer ones.',
        ],
        media: [
          {
            type: 'image',
            url: '/case-studies/lucid/2026-12/chat-first.webp',
            compareWith: '/case-studies/lucid/2026-12/chat-now.webp',
            compareLabels: ['Version 1.0', 'Now'],
            caption: 'The first version had four cards asking for more attention than the input. Now the suggestions are just text.',
          },
          {
            type: 'image',
            url: '/case-studies/lucid/2026-12/chat-chips.webp',
            span: 'third',
            caption: 'Version 1.1, in between. Everything in one place, but you only ever saw one and a half suggestions.',
          },
          {
            type: 'image',
            url: '/case-studies/lucid/2026-12/try-chat-cards.webp',
            span: 'third',
            caption: 'Your collections as cards. They compete with the input again, which is the mistake I started with.',
          },
          {
            type: 'image',
            url: '/case-studies/lucid/2026-12/try-chat-sentence.webp',
            span: 'third',
            caption: 'A ready sentence inside the input, where you only swap the collection.',
          },
        ],
      },
      {
        id: 'what-id-change',
        heading: 'What I would change',
        body: [
          'What happens when Lucid says no. People tried to upload twenty-nine documents during those eleven days in September, and twenty-one of them were turned away for being over the page limit.',
          'The limit itself is intentional. A guest gets 20 pages, and when you sign in, which is free, it goes up to 100. But what you see at that moment is your file with an Upgrade button on it, which sounds like you have to pay, when all you have to do is sign in. That one is on me, I will own that. It needs a real failed state that tells you what happened and offers the free step first, and that is going into the next version.',
          'The paywall is something we overlooked too. It opens right after onboarding, before you have made a single quiz or flashcard. That is a good rule of thumb for iOS apps and we just went with it. I would like to test it against showing it later, once Lucid has actually done something for you.',
        ],
      },
    ],
  },
  {
    slug: 'homesketch',
    title: 'HomeSketch',
    tagline: 'Redesigning a room is one AI request. The work was in everything around it.',
    role: 'Design & iOS engineering',
    icon: '/icons/homesketch-icon.png',
    stack: ['Swift 6', 'SwiftUI', 'Liquid Glass', 'Metal', 'Core Data', 'Supabase'],
    links: [
      {
        label: 'View on App Store',
        href: 'https://apps.apple.com/app/id6756826737',
      },
    ],
    gallery: [
      { type: 'image', url: '/case-studies/homesketch/2026-12/create.webp' },
      { type: 'image', url: '/case-studies/homesketch/2026-12/designing.webp' },
      { type: 'image', url: '/case-studies/homesketch/2026-12/result.webp' },
    ],
    summary: {
      problem:
        'Version 1 used the same steps as the other AI room apps: photo, room, style, palette. It was easy to understand and easy to forget.',
      approach:
        'Take the form out. Your photo sits in the middle of one screen, and every style and color you pick fuses to its edge in Liquid Glass.',
      outcome:
        'v2.0 went live on 3 December 2026, with layouts for iPhone, iPad and iPhone Duo. I cannot tell you yet how people use it, because I shipped it without enough analytics. That is the first thing I would change.',
    },
    designSystem: {
      heading: 'One accent, and the rest is Apple\u2019s',
      note:
        'Version 1 had a set of oranges and a gradient. Version 2 has one terracotta, a little lighter in dark mode so labels stay readable on glass, and a tint of it for things you have selected. Backgrounds, labels and text styles are the system\u2019s. The photos of your room and the styles you pick bring enough color on their own.',
      palette: [
        { name: 'Accent', value: '#D96A42' },
        { name: 'Accent, dark mode', value: '#EB8560' },
        { name: 'Selected', value: '#FAEDE8' },
        { name: 'Selected, dark mode', value: '#5A443D' },
      ],
    },
    sections: [
      {
        id: 'familiar',
        heading: 'Familiar made it forgettable',
        body: [
          'HomeSketch was my second app on the App Store, in March 2026. Before I designed it, I looked at how the competitors in this market were doing and what kind of interfaces they had. Something established would beat something new. At least that was the idea I designed version 1 with. If my app felt like the others, people could switch to it without much friction.',
          'So it had the flow most of these apps have. Add a photo and choose the room, choose a style, choose a color palette, with a progress bar on top. I will not argue against that flow. It works.',
          'But somebody looking for an app like this tries a few of them in a row, and mine was one more with the same three steps. Being familiar is also what made it forgettable. I wanted version 2 to feel different from the moment you start creating, because creating is what people open the app for.',
        ],
        media: [
          {
            type: 'image',
            url: '/case-studies/homesketch/2026-12/first-style.webp',
            caption: 'Version 1. Step two of three, like everywhere else.',
          },
        ],
      },
      {
        id: 'form',
        heading: 'The questions were moving the screen for you',
        body: [
          'My first answer was a nicer form. One sheet, with questions that fold away as you answer them: how much should change, which room it is, then a look, then colors. I took this one all the way into the app.',
          'Using it felt off. You tapped an answer, the question closed, the next one opened and the screen moved. If you made a mistake, you had to open that question again, and as soon as you fixed it, it closed and moved you along. Your selections were moving the interface, when you should be the one who starts that change. I think that goes against how an iPhone app should behave, so I dropped it, even though it was already built.',
          'Then I tried to start without a form. In one version, style and color were a single choice. You swiped through finished looks, Soft Coastal for example, while your photo took on the mood of each one. The problem is that a mood on top of a photo is just a color filter. It does not show you a new room, and I was not going to have that in the app.',
          'What stayed was the photo. Once your room was in the middle of the screen, the question became how a choice should attach to it.',
        ],
        media: [
          {
            type: 'image',
            url: '/case-studies/homesketch/2026-12/try-fold.webp',
            span: 'half',
            caption: 'The folding questions. Built, and then dropped.',
          },
          {
            type: 'image',
            url: '/case-studies/homesketch/2026-12/try-looks.webp',
            span: 'half',
            caption: 'Looks to swipe. The preview could only ever be a tint.',
          },
        ],
      },
      {
        id: 'glass',
        heading: 'From a glowing background to a glass rim',
        body: [
          'I put the photo in a circle and let the choices sit around it. In the early versions every pick had its own glow, and the background filled up with color. It was too much, and it competed with the only colors that matter here, the ones you are choosing for your room.',
          'So I took the color out of the background and kept it inside the elements. Palettes became single colors, shown as plain discs. The room question became a few small glass buttons that go away once you answer. That was calmer, but the picks were only sitting on the edge of the photo.',
          'I wanted colors that melt and stick to your room. Liquid Glass already does that. It is a material from Apple that behaves like something gooey, and shapes that come close to each other join up. So the photo got a glass rim, and every pick is its own drop of glass. Tap a style and it flies out of the list and fuses to the rim. Pull it off, and the bridge between them stretches and snaps.',
          'You can pick up to three styles and three colors. Every style becomes its own design, so you compare whole rooms instead of guessing which one to try first.',
        ],
        media: [
          {
            type: 'image',
            url: '/case-studies/homesketch/2026-12/try-glow.webp',
            span: 'third',
            caption: 'Every choice with its own glow. Too colorful.',
          },
          {
            type: 'image',
            url: '/case-studies/homesketch/2026-12/try-plain.webp',
            span: 'third',
            caption: 'The glow is gone, and colors are single colors.',
          },
          {
            type: 'image',
            url: '/case-studies/homesketch/2026-12/try-glass.webp',
            span: 'third',
            caption: 'One piece of glass. This is the one I built.',
          },
        ],
      },
      {
        id: 'metal',
        heading: 'Apple\u2019s glass, and the part I needed Metal for',
        body: [
          'The rim is native SwiftUI. The photo and the picks share one GlassEffectContainer, and its spacing decides how close two shapes have to be before they join. At rest that is 16 points. While you drag a pick it goes up to 40, so the bridge holds on longer as you pull. Let go more than 70 points away and the pick flies back to its list.',
          'When you tap Redesign, the picks melt into a ring made of their own colors, and glass cannot do that. Those are two Metal shaders. One flattens the picks onto the ring and smears them around it. The other blends their colors until they meet all the way round. The ring keeps moving until your designs arrive, and then the circle opens up into the first one. If you leave the app, the work carries on and a Live Activity shows how far it is.',
          'I built this with Claude Code, connected to Xcode and Apple\u2019s documentation. That is how I work now. The screen was running in a day or two, and the rest of the week was polish in code. Without it, an effect like this might have taken me months. What is left for me is the part you see on this page: which version is right, what it should feel like, and when it is finished.',
          'Using the real material has a price. Version 1 ran on iOS 18, and version 2 needs iOS 26. Keeping the older one would have meant imitating the glass and building the main screen twice, for a small part of my downloads that keeps shrinking. I decided that was fine.',
        ],
        media: [
          {
            type: 'video',
            url: '/case-studies/homesketch/2026-12/pull.mp4',
            poster: '/case-studies/homesketch/2026-12/pull.webp',
            span: 'half',
            caption: 'Apple\u2019s glass. A small pull springs back, a longer one snaps the bridge.',
          },
          {
            type: 'video',
            url: '/case-studies/homesketch/2026-12/redesign.mp4',
            poster: '/case-studies/homesketch/2026-12/redesign.webp',
            span: 'half',
            caption: 'Metal takes over. The picks melt into a ring, and the ring opens into the new room.',
          },
        ],
      },
      {
        id: 'renovation',
        heading: 'A renovation, not a coat of paint',
        body: [
          'In version 1 the instructions for the AI were strict. Keep every piece of furniture where it is. Do not relocate, remove or add any. Only change materials and colors. The result was always recognizably your room, but it was your old couch in a new fabric. And if you sent a photo of an empty room, you got an empty room back.',
          'That is not how people renovate. They want to see a new couch, a different wardrobe, another bed, a rug. So I split the prompt into two parts. The walls, the ceiling, the windows, the doors and the camera angle stay exactly where they are. Everything inside them can change, and an empty room gets furnished.',
          'I tested it on eight photos, one of them a completely empty room. The camera stayed put and no window or door moved in any of them. The first kitchen did come back with a new ceiling and downlights in it, so the height and shape of the ceiling went on the list of things that have to stay.',
        ],
        media: [
          {
            type: 'image',
            url: '/case-studies/homesketch/2026-12/kitchen-old-rules.webp',
            compareWith: '/case-studies/homesketch/2026-12/kitchen-new-rules.webp',
            compareLabels: ['Old rules', 'New rules'],
            caption: 'The same kitchen photo, in the same style. The old rules stain the cabinets and keep the stove. The new ones replace the stove, the hood and the sink.',
          },
          {
            type: 'image',
            url: '/case-studies/homesketch/2026-12/room-before.webp',
            compareWith: '/case-studies/homesketch/2026-12/room-after.webp',
            compareLabels: ['Before', 'After'],
            caption: 'An empty bedroom, which version 1 would have left empty.',
          },
        ],
      },
      {
        id: 'screens',
        heading: 'One sheet, from a closed iPhone Duo to an iPad',
        body: [
          'A big part of version 2 was making it a proper app on iPad and iPhone Duo. The Create screen is a photo with a list of choices under it, and that is a tall layout. On a wide screen you would get a small circle in the middle and a lot of nothing next to it.',
          'So the sheet is much bigger on iPad, and when it is wider than it is tall it becomes two columns. Your room is on the left, and the styles, the colors and the Redesign button are on the right. You can see the picks fly from one side to the other. Makeovers goes from one card at a time to a grid.',
          'When you open a saved design on an unfolded Duo, the two columns split at the fold, with the buttons on one half and the rooms on the other. That uses ArrangementView, so nothing important ends up on the hinge.',
          'The tab bar was the part I got wrong first. On iPhone I have my own, because I wanted a Create button in the accent color beside the tabs. I tried a vertical version of it for the Duo, and it fought with the system\u2019s own bar and broke when you folded the phone. The Duo is a brand new kind of phone, and nobody knows yet how it will change. So there, and on iPad, HomeSketch uses Apple\u2019s tab bar. It does mean the bar is different depending on the device you are holding. I think that is a good compromise.',
        ],
        media: [
          {
            type: 'image',
            url: '/case-studies/homesketch/2026-12/duo-open-saved.webp',
            caption: 'A saved design on the open iPhone Duo. The buttons on one half, the rooms on the other.',
          },
          {
            type: 'image',
            url: '/case-studies/homesketch/2026-12/ipad-create.webp',
            caption: 'Create on iPad. The photo and the choices sit side by side.',
          },
          {
            type: 'image',
            url: '/case-studies/homesketch/2026-12/duo-open-makeovers.webp',
            caption: 'Makeovers on the open Duo, with Apple\u2019s tab bar on the side.',
          },
        ],
      },
      {
        id: 'onboarding',
        heading: 'I took the first design out of onboarding',
        body: [
          'In July I made people create their first design inside the onboarding. The idea was that you would see what the app can do before anything else. I did not have proper analytics for it, so I looked at what I had in the database. From what I could see there, it did not help in any substantial way, and in November I took it out.',
          'Creating a design is the main thing you can do in HomeSketch. Locking somebody into it before they have looked around does not feel welcoming, and people know by now that a flow like that ends in a paywall. There is still a paywall at the end of mine. But you are not asked for a photo of your home before you get there.',
          'Now you pick the looks you like, and they melt together and turn into a finished living room. It is the same animation as in the app, with a room I prepared. After that you are in the app, and you can start from one of the makeovers or from your own room.',
        ],
      },
      {
        id: 'change',
        heading: 'What I would change',
        body: [
          'I redesigned the most important screen in the app and did not add the analytics to tell me how it is doing. I do not know which styles and colors people pick, how many they combine, how long they are willing to wait, or if they leave the app while a design is being made. Today I look at the database and estimate.',
          'That matters because this whole version rests on one opinion, that a screen you remember beats a flow you already know. The step I skipped was writing down what I wanted to learn before I started building. Those four questions are what I would add next.',
        ],
      },
    ],
  },
  {
    slug: 'cosmo-papers',
    title: 'Cosmo Papers',
    tagline: 'My first shipped app, rebuilt twice because of an API I could not count on.',
    role: 'Design & iOS engineering',
    icon: '/icons/cosmo-papers-icon.png',
    stack: ['Swift', 'SwiftUI', 'Supabase', 'Python', 'NaturalLanguage', 'Metal', 'Nuke', 'RevenueCat', 'Superwall'],
    links: [{ label: 'View on App Store', href: 'https://apps.apple.com/app/id6746357481' }],
    gallery: [
      { type: 'image', url: '/case-studies/cosmo-papers/2026-12/browse.webp' },
      { type: 'image', url: '/case-studies/cosmo-papers/2026-12/detail.webp' },
      { type: 'image', url: '/case-studies/cosmo-papers/2026-12/favorites.webp' },
      { type: 'image', url: '/case-studies/cosmo-papers/2026-12/widget.webp' },
    ],
    summary: {
      problem:
        "The app shows NASA's Astronomy Picture of the Day. When NASA's API went down, v1 showed nothing. So v2.0 carried its own copy of the archive, and then NASA moved the pictures.",
      approach:
        'Stop depending on it from inside the app. The catalog now lives on a back end I run, so when NASA changes something I can fix it without an app update.',
      outcome:
        'v2.1 went live on 14 November 2026, before NASA retired the old API. The picture of the day is back, and it shows up the same morning NASA publishes it.',
    },
    metrics: [
      { label: 'Picture links that stopped working', value: '10,749' },
      { label: 'Pictures I had to find again', value: '1,139' },
      { label: 'Good enough for Spotlight, out of 10,982', value: '2,743' },
    ],
    sections: [
      {
        id: 'the-api',
        heading: 'An API I did not control took my only shipped app down',
        body: [
          "Cosmo Papers exists because I wanted to browse NASA's Astronomy Picture of the Day and set the images as my wallpaper. It is the app that got me into iOS, and the first thing I designed and shipped myself.",
          'v1.0 came out in June 2025 and pulled everything live from NASA. Over the following year there were US government shutdowns and budget cuts, the API was not maintained properly, and when it went down my app showed nothing. There was no fallback in it. It was my only app on the App Store, I was sending it to companies as proof that I could build for iOS, and it was just broken.',
          'I did not cut it in one go. In November 2025 I shipped a failure threshold to handle the outages. In June 2026 I started putting pictures inside the app. A few weeks later, v2.0 carried the whole archive as a file: every title, every description and the link to every picture, back to 1995.',
        ],
        media: [
          {
            type: 'image',
            url: '/case-studies/cosmo-papers/2026-12/today-first.webp',
            caption: 'Version 1. Everything on this screen came live from NASA.',
          },
        ],
      },
      {
        id: 'broke-again',
        heading: 'I copied the archive, and it broke again',
        body: [
          "It seemed perfect at the time. The catalog was mine, so the API could go down and the app would not care. But the links in that file still pointed at NASA's website.",
          'Then NASA replaced the API and moved the pictures with it. They said the old one would be retired on 1 December 2026. In November it was already returning nothing, and all 10,749 links in my app led nowhere. People saw loading skeletons, and sometimes a message that we could not load the images. I had put a lot of work into v2.0, and it was basically not working.',
          "I always knew it would come to my own back end, and I had been avoiding it because of the effort. NASA can put people on the moon, and I could not count on them for a list of pictures. So this was the time. I started on 4 November, and v2.1 was live on the 14th.",
          "The catalog is now a table I control. A job on the server checks NASA for new pictures, cleans up the text, and looks for the real image when the link NASA gives is only a placeholder. If they change something again, I fix it on my side, and nobody has to wait for an app update and an expedited review.",
          'It cost me the offline catalog. Without a connection the app can only show what it has already loaded. And the picture files still come from NASA, because they are not mine to host. What I own is the list, and that is the part that kept breaking.',
          'It also made me build something for all my apps. I have a dashboard now that watches every service they depend on, and it sends me an email when something goes down, goes stale or recovers. I may not have hundreds of thousands of downloads, but I still want to know when one of my apps breaks.',
        ],
        media: [
          {
            type: 'image',
            url: '/case-studies/cosmo-papers/2026-12/archive.webp',
            caption: 'The end of the archive, June 1995. The links behind it now come from my own table.',
          },
        ],
      },
      {
        id: 'spotlight',
        heading: 'Not every picture of the day is a wallpaper',
        body: [
          'In v2.0 I gave up on showing the picture of the day. With the back end I could bring it back, as part of Spotlight, the row at the top of the app.',
          'The problem is what NASA publishes. It is a 30 year old archive, and next to the nebulae there are diagrams, illustrations, posters and maps. Some of those ended up in Spotlight. I tried to catch them with rules first: size, contrast, black bars, white borders, seams between panels. It is so hard to write a rule for every one of those cases.',
          'So now a vision model looks at every picture, including the whole archive. It gives each one a score for how good it looks and another for whether it is a photo at all. It is an open source model, and it runs by itself whenever a new picture comes in. 2,743 of the 10,982 pictures are good enough for Spotlight, and the category rows show those first too.',
          "Today's picture gets its own rule. If it is great, it is the first thing you see when you open the app. If it is a real photo but a bit dull or dark, it goes to the end of the row. If it is a chart or a diagram, it stays out. So on some days there is no picture of the day in the app.",
        ],
        media: [
          {
            type: 'image',
            url: '/case-studies/cosmo-papers/2026-12/today-now.webp',
            caption: '21 December 2026. The picture of the day was good enough to go first.',
          },
        ],
      },
      {
        id: 'titles',
        heading: 'Big titles, tucked under the pictures',
        body: [
          'In v2.0 every category had a small line of text and an icon. But you do not need an icon to tell you these are auroras. You can literally see the auroras right under it.',
          'So I took the icons out and made the titles huge, 72 points. Each one takes its color from the picture in front of it, so when you swipe, the title changes with it.',
          'And they sit under the pictures on purpose. The picture covers the bottom of the letters, and a thin border around it shows you which one is on top. That gives the list some depth, and the title feels like a part of the row instead of a label on it.',
          'Long names do not fit at that size. Those slide along as you swipe, and you have read the whole name after two or three pictures.',
        ],
        media: [
          {
            type: 'image',
            url: '/case-studies/cosmo-papers/2026-12/browse-second.webp',
            compareWith: '/case-studies/cosmo-papers/2026-12/browse.webp',
            compareLabels: ['Version 2.0', 'Now'],
            caption: 'An icon and a small label, against a title that takes its color from the picture.',
          },
        ],
      },
      {
        id: 'dark',
        heading: 'Still dark, but the stars are gone',
        body: [
          'v1 followed whatever the system was set to, and wherever something broke in dark mode I forced that one part back to light. There were three of those patches by the end. v2.0 made the decision once: the app is dark. Most of these pictures are very dark, and on a white background they never looked right.',
          'I am still holding on to that. What I got wrong was the background. v2.0 had a blue gradient with little stars on it, and every so often a shooting star. It made a 3D space behind the pictures, and it was disorienting when I was scrolling. The background was competing with the thing you came to look at.',
          'Now it is a flat dark gray, and the color comes from what you are looking at. Spotlight and the detail screen take a soft glow from the picture, and so do the titles.',
        ],
        media: [
          {
            type: 'image',
            url: '/case-studies/cosmo-papers/2026-12/detail-second.webp',
            compareWith: '/case-studies/cosmo-papers/2026-12/detail.webp',
            compareLabels: ['Version 2.0', 'Now'],
            caption: 'Stars behind the picture, against a color that comes from the picture.',
          },
        ],
      },
      {
        id: 'one-at-a-time',
        heading: 'One image at a time',
        body: [
          "v1's Explore was a grid of whatever was newest. That is fine for a feed and wrong for choosing a wallpaper, because you scan twenty thumbnails at once and commit to none of them.",
          'Browse shows you roughly one at a time instead, in a row per category, with the next ones peeking in at the edges. NASA does not sort these pictures, so the categories are mine. I took the feeling from old iTunes. Turning an iPhone 3GS sideways and flicking through album covers felt like going through a shelf.',
          'Every swipe gives you a small tap, and there is a rubber band one when you reach the end. If you want everything, each row opens into a grid that goes back to 1995, and you can pinch it smaller.',
        ],
        media: [
          {
            type: 'image',
            url: '/case-studies/cosmo-papers/2026-12/explore-first.webp',
            caption: 'Version 1. Everything at once, newest first.',
          },
        ],
      },
      {
        id: 'search',
        heading: 'Search, and what you are actually buying',
        body: [
          'There was no search in v1. Now it is a single field with no filters and no sort menu. You type what you want and the app works out what you meant.',
          "The understanding part runs on Apple's NaturalLanguage framework. It maps your words onto my categories by meaning, and pulls out years, decades and whether you want pictures without copyright. I chose it over Foundation Models deliberately. Apple Intelligence would have limited it to an iPhone 15 Pro or newer. This one is free and runs on everything.",
          'Free users get plain text matching. Cosmo Plus gets the understanding, and a different field: a glass capsule with a light moving behind it, and a placeholder that cycles through examples, so you learn what it can do by watching it.',
          'I was careful about what the subscription is sold as. It does not buy the images. Those belong to NASA and the photographers, and they are credited in the app. You pay for the curation, the browsing and the search. Selling somebody else\'s photographs would not be right.',
        ],
        media: [
          {
            type: 'image',
            url: '/case-studies/cosmo-papers/2026-12/search.webp',
            caption: 'The highlight shows which part of the query the app understood.',
          },
        ],
      },
      {
        id: 'launch-screen',
        heading: 'The logo becomes the tab',
        body: [
          'The launch is under three seconds. A light goes around the gray planet, the logo turns white, and then it turns to glass and flies up to the top left corner of the app, where it stays.',
          'That let me clean up the navigation. The first tab is our logo, then a heart, then a magnifying glass, and there is no text under any of them. There are only three places to go, so I think that is straightforward enough.',
        ],
        media: [
          {
            type: 'video',
            url: '/case-studies/cosmo-papers/2026-12/launch.mp4',
            poster: '/case-studies/cosmo-papers/2026-12/launch.webp',
            frame: '/case-studies/cosmo-papers/2026-12/frame.webp',
            caption: 'The launch, recorded on my iPhone.',
          },
        ],
      },
      {
        id: 'in-code',
        heading: 'I design this one in code, and it shows in places',
        body: [
          'Cosmo Papers I design in Xcode, on a device, adjusting until it looks right. Part of that I would defend. Almost all of the color comes from the photographs, so a palette would not have done much.',
          'The type scale is the part I would not defend. Two heading styles are both 32 points. Two body styles are both 12. And there is one called body35, between body3 and body4, because at some point I needed a size in between and did not want to renumber everything. That is what happens when a scale grows one screen at a time.',
          'The step I skipped is simple: write the sizes down before building the screens. I redid every title in v2.1, and the scale underneath still looks like this.',
        ],
      },
    ],
  },
  {
    slug: 'coughylyzer',
    title: 'Coughylyzer',
    tagline: "A cough classifier that is only 66% accurate, and an interface I designed before I knew that.",
    role: 'Design & iOS engineering, bachelor thesis',
    icon: '/icons/coughylyzer-icon.png',
    stack: ['Swift', 'SwiftUI', 'Core ML', 'AVFoundation', 'Liquid Glass'],
    links: [{ label: 'View on GitHub', href: 'https://github.com/egemengunel/Coughylyzer' }],
    gallery: [
      { type: 'image', url: '/projects/coughylyzer/coughylyzer1.webp' },
      { type: 'image', url: '/projects/coughylyzer/coughylyzer2.webp' },
      { type: 'image', url: '/projects/coughylyzer/coughylyzer3.webp' },
      { type: 'image', url: '/projects/coughylyzer/coughylyzer4.webp' },
    ],
    summary: {
      problem:
        "Health data is private and heavily regulated, so there is very little public cough data to train on. The accuracy ceiling was set before I wrote any code.",
      approach:
        "Train the classifier for my thesis, then build an iOS app around it that shows a result without pretending to be a medical device.",
      outcome:
        "66% accuracy and 0.3761 recall on abnormal coughs, which is roughly where the published work sits. It was never submitted to the App Store.",
    },
    metrics: [
      { label: 'Test accuracy', value: '66%' },
      { label: 'Macro F1, test split', value: '0.5694' },
      { label: 'Abnormal recall', value: '0.3761' },
      { label: 'People in the dataset', value: '2,635' },
    ],
    designSystem: {
      heading: 'The system underneath',
      note: "Three accents, four score bands, and a mesh gradient built out of the accents themselves. These are the values from the shipped asset catalog, not the ones I drew. The type is the part that dates it: every size is a fixed point value in a custom font file, so none of it answers Dynamic Type. Lucid and Antenna are both built on the platform\u2019s text styles instead.",
      palette: [
        { name: 'Accent primary', value: '#66C8CA' },
        { name: 'Accent secondary', value: '#437EB4' },
        { name: 'Accent tertiary', value: '#2F3D4E' },
        { name: 'Mesh green', value: '#A3F29E' },
        { name: 'Needs attention', value: '#EC5E73' },
        { name: 'Fair', value: '#F3AF77' },
        { name: 'Good', value: '#FCEC60' },
        { name: 'Excellent', value: '#98E189' },
      ],
      typeScale: [
        { label: 'Heading 1', sample: '83', size: '4rem', weight: 700, tracking: '-0.02em', maps: 'fixed, 64pt' },
        { label: 'Heading 2', sample: 'Record', size: '4rem', weight: 400, tracking: '-0.02em', maps: 'fixed, 64pt' },
        { label: 'Heading 3', sample: 'Four Things You Should Know', size: '1.375rem', weight: 700, maps: 'fixed, 22pt' },
        { label: 'Heading 4', sample: 'Lung Score', size: '1.25rem', weight: 600, maps: 'fixed, 20pt' },
        { label: 'Heading 5', sample: 'Excellent Score', size: '1.0625rem', weight: 600, maps: 'fixed, 17pt' },
        { label: 'Body', sample: 'Find a quiet environment with minimal background noise', size: '1.0625rem', weight: 400, maps: 'fixed, 17pt' },
      ],
    },
    sections: [
      {
        id: 'ceiling',
        heading: 'The ceiling was set by the data, not by me',
        body: [
          "Health data is private and heavily regulated, which is the right call, but it means there is almost no public cough data to train on. The research is thin as well. There are a handful of papers suggesting your cough carries some signal about your respiratory health, and not a lot beyond that.",
          "I trained on Coswara, which is crowdsourced: 2,635 people recorded between April 2020 and February 2022, predominantly in India. I tried merging it with COUGHVID, I tried embedding pipelines and transfer learning with HeAR, and none of it beat a hybrid model that combines a log-mel spectrogram branch with four peak-energy features, trained in phases so the CNN did not overpower the small MLP.",
          "The final model gets 66% accuracy and 0.5694 Macro F1 on the held-out test split, which is roughly where the published work sits. I split the data by participant rather than by clip, so the same person could not appear in both training and test. That is a common way these numbers get inflated.",
          "The number that actually matters is abnormal recall: 0.3761. Out of 218 genuinely abnormal coughs in the test set, the model caught 82 and missed 136. For a screening tool the misses are the serious failure, and my thesis conclusion says it plainly: sensitivity is insufficient for clinical decision-making.",
        ],
      },
      {
        id: 'protocol',
        heading: 'The interface is part of the measurement',
        body: [
          "The app cannot tell whether you actually coughed three times. There is no recording quality validation in it. It takes three clips, picks the highest energy one second segment out of each, and classifies that. If you cough weakly, or a door slams, the segment it picks might not contain a cough at all.",
          "I could not fix that in code inside the scope of the thesis, so I did it in the interface. The guide gives one instruction per screen: find a quiet room, sit upright and hold the phone 30cm from your mouth at chest level, then produce three natural coughs in succession. One step at a time rather than a list, because a list gets skimmed and these steps are the measurement protocol.",
          "Before any of that there are four disclaimers you have to pass through. It cannot diagnose pneumonia or COVID-19, it cannot detect a respiratory emergency, it is not a substitute for professional advice, and talk to a doctor if you have symptoms.",
          "The three recordings get averaged, which is a real accuracy decision, but it is also a UX one. The model runs almost instantly, so I could have shown a result after a single cough. Three recordings with a progress count make the result feel earned, and for health data I think that matters.",
        ],
        media: [
          {
            type: 'image',
            url: '/case-studies/coughylyzer/2026-09/protocol.webp',
            caption: 'Four disclaimers before recording, then one instruction per screen. The guide is doing a job the code does not do.',
          },
        ],
      },
      {
        id: 'designed-first',
        heading: 'I designed this app before I trained the model',
        body: [
          "This is the part I would change. I designed the interface first, and at the time I was picturing a classifier that would mostly get it right. A 0 to 100 score and a gauge made sense for that, because you can put a number on a chart and watch it over time, which you cannot really do with \"likely fine\".",
          "Then the model came back at 66% accuracy and 0.3761 recall on abnormal coughs, and the interface never changed to match it.",
          "The score is built from the model's normal probability: 60 points of base, 30 for the gap between normal and abnormal, and 10 for confidence. I picked those weights because they made the range feel right, not because they came from anything.",
          "Here is what that produces. If the model is completely undecided, both probabilities at 0.5, the score lands on 35 and the app says Needs Attention and tells you to consult a healthcare provider. If the model is confidently wrong, which is the failure mode I actually have, the score lands in the 80s and the app says Excellent Score, clear airways, good lung health. There is no hedge on that screen.",
          "So the cautious path is wired to uncertainty, and my model's errors do not look like uncertainty. They look like confidence. I built a safety mechanism for the wrong failure.",
          "I cannot tell you how the false negatives were distributed across confidence, because the training artifacts were on a rented cloud machine I no longer have access to. If they cluster near 0.5 then the caution path catches some of them. I have no way to check.",
          "If I picked this up again, the first change would be to stop rendering a number at all when confidence is near 0.5, and say the recording was not clear enough instead. A measurement failure and a health finding are different things, and the score collapses them into one.",
        ],
        media: [
          {
            type: 'image',
            url: '/case-studies/coughylyzer/2026-09/result.webp',
            caption: 'A score of 83 reads as a measurement. It is one probability from a model that misses 62% of abnormal coughs.',
          },
        ],
      },
      {
        id: 'liquid-glass',
        heading: "What is Apple's and what is mine",
        body: [
          "Everything glass in here is stock. The tab bar, the buttons, the glass effect on the lung icon, the SF Symbols. I did not rebuild Liquid Glass, I adopted it, and it sits on mesh gradients because that is what Apple's guidelines ask for. Glass wants rich content behind it, and it resamples whatever is underneath so it stays legible.",
          "What is mine is the animated mesh gradient, the gauge, the chart, and the choreography of the recording state. The waveform is a row of glass capsules that move with your voice, and when a recording completes they collapse into a single circle with a checkmark, then expand back out for the next one.",
          "The transition was the hardest part to get right. Morphing four capsules into one circle and back, three times in a row, took more work than I expected, and this was a thesis so I was never going to spend a week on a single animation. I am happy with where it ended up.",
        ],
        media: [
          {
            type: 'image',
            url: '/case-studies/coughylyzer/2026-09/record-morph.webp',
            caption: 'After each recording the waveform capsules collapse into a single circle with a checkmark, then expand back out for the next one.',
          },
        ],
      },
      {
        id: 'what-id-change',
        heading: 'What I would change',
        body: [
          "The design and the build drifted apart, because there was no step in my process where the file I drew and the asset catalog got reconciled, and nobody but me ever read the strings. Every accent moved between Sketch and the asset catalog: the teal went from #33CCCC to #66C8CA, the blue from #2980B9 to #437EB4, the navy from #2C3E50 to #2F3D4E. I was correcting each one by eye in Xcode until it looked right on a real screen, and never went back to update the file I drew it in. The padding on the results cards drifted the same way. Nobody made me reconcile them and I did not.",
          "The trend chart formats its x-axis as a weekday abbreviation. Take five recordings on the same Friday and you get five labels reading Fri. It also smooths between points, which I still think is right, because exact values would make it look more precise than it is. The labels are just wrong.",
          "The result explanation is assembled from three strings that were each written to stand alone, so it says \"indicates excellent score\" and then immediately \"indicates excellent respiratory health\", and it says \"continue monitoring your score over time\" twice in the same block.",
          "The Continue button on all three guide screens says Continiue. It has said that the whole time.",
          "Bigger than the copy, the app reduces everything the model produced down to a single number. I would rather show more of what it actually captured, and that needs more interface than a gauge. The guide screens also lean on SF Symbols where small custom animations of someone sitting upright, finding a quiet room and coughing would do the job much better.",
          "The type is the worst of it. I picked a custom font for the character it gave the score screen and took fixed point sizes with it, so none of the app answers Dynamic Type. Anyone who has turned text size up on their phone gets the size I chose instead, in an app that is asking them about their lungs. Lucid and Antenna are both built on the platform\u2019s text styles, which is the fix. This is the one I would go back and change first.",
        ],
        media: [
          {
            type: 'image',
            url: '/case-studies/coughylyzer/2026-09/trend-chart.webp',
            caption: 'Five recordings taken minutes apart on the same Friday, drawn as a week of trend.',
          },
        ],
      },
    ],
  },
];

export const getCaseStudy = (slug?: string): CaseStudy | undefined =>
  caseStudies.find((study) => study.slug === slug);
