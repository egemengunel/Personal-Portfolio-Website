/**
 * What each picture and recording in the case studies shows, for people who listen to the
 * page. The caption says what to notice, this says what is there. Keyed by address, because
 * some screens appear in more than one place.
 */
const ALTS: Record<string, string> = {
  // Antenna
  '/case-studies/antenna/2026-12/home.webp': 'Home in San Francisco: 746 active species, 13 of them can sting or bite, tiles for bugs out today and humidity, and Your Finds',
  '/case-studies/antenna/2026-12/hornet.webp': 'A result. Under the photo it says Venomous, then what to do, then the name, European Hornet',
  '/case-studies/antenna/2026-12/today.webp': 'Bugs Out Today, a curve of the day that says few bugs are out',
  '/case-studies/antenna/2026-12/finds.webp': 'Your Finds, a grid of four photographed bugs with their names',
  '/case-studies/antenna/2026-12/home-first.webp': 'A dark green banner, and a large photo card marked Venomous, Mediterranean recluse',
  '/case-studies/antenna/2026-12/behaviour-first.webp': 'Oriental Hornet, explained in paragraphs and bullet points',
  '/case-studies/antenna/2026-12/behaviour.webp': 'European Hornet, explained in tiles with icons and short labels',
  '/case-studies/antenna/2026-12/season.webp': 'This Season, a green chart of the year that says About usual',
  '/case-studies/antenna/2026-12/unsure.webp': 'Not sure about this one. Three wasps with 77, 18 and 3 percent matches, each marked Use Caution',
  '/case-studies/antenna/2026-12/duo-home-closed.webp': 'Home on a closed iPhone Duo, with the buttons in a column on the right',
  '/case-studies/antenna/2026-12/duo-home.webp': 'An open iPhone Duo with Bugs Out Today on the left and the Home tiles on the right',
  '/case-studies/antenna/2026-12/duo-result.webp': 'An open iPhone Duo with the photo of a hornet on the left and the verdict, Venomous, on the right',
  '/case-studies/antenna/2026-12/camera.mp4': 'The camera frame turns from white to orange to green around a ladybug, and then the shutter lights up',

  // Lucid
  '/case-studies/lucid/2026-12/collection.webp': 'The Mathematics collection in purple, with its flashcards, quizzes and images',
  '/case-studies/lucid/2026-12/make-definition.webp': 'Writing the definition of a flashcard, with a green Add card button above the keyboard',
  '/case-studies/lucid/2026-12/quiz-why.webp': 'A wrong quiz answer in red, and the right one in green with an explanation inside it',
  '/case-studies/lucid/2026-12/chat-photo.webp': 'The chat with a photo of an equation attached and the question How do I solve this in two steps',
  '/case-studies/lucid/2026-12/make-first.webp': 'One card with faint arrows on both sides, a Flip button and a Save flashcards button',
  '/case-studies/lucid/2026-12/make-term.webp': 'A card with the term filled in, Definition highlighted, and the edge of the next card on the right',
  '/case-studies/lucid/2026-12/try-deck.webp': 'A green card on a small stack, with the hint Swipe card to add',
  '/case-studies/lucid/2026-12/try-fan.webp': 'Three small finished cards fanned out above the card being written',
  '/case-studies/lucid/2026-12/try-toss.webp': 'A purple card with Term, Definition and Add card in a row above the keyboard',
  '/case-studies/lucid/2026-12/study-knew-it.webp': 'A flashcard tilting to the right and turning green, marked Knew it',
  '/case-studies/lucid/2026-09/tabbar-ios26.webp': 'Chat and Collections on the left, and a plus button on its own on the right',
  '/case-studies/lucid/2026-09/tabbar-ios18.webp': 'Chat, Create and Collections, with Create in the center',
  '/case-studies/lucid/2026-12/color-purple.webp': 'Creating the Mathematics collection, all in purple',
  '/case-studies/lucid/2026-12/color-mint.webp': 'Creating the World History collection, all in mint',
  '/case-studies/lucid/2026-12/onboarding-goals.webp': 'What are your goals, with six choices to select',
  '/case-studies/lucid/2026-12/onboarding-methods.webp': 'How do you learn the best, with six choices to select',
  '/case-studies/lucid/2026-12/notes-ready.webp': 'Your notes are ready, with a Quiz button and a Flashcards button',
  '/case-studies/lucid/2026-12/quiz-result.webp': 'Quiz complete with 8 out of 10, and a large button to practice 2 mistakes',
  '/case-studies/lucid/2026-12/try-result-fan.webp': 'Quiz complete, with a fanned deck that says 3 mistake cards ready',
  '/case-studies/lucid/2026-12/try-result-ring.webp': 'Great job, with 7 out of 10 inside a large green ring',
  '/case-studies/lucid/2026-12/chat-first.webp': 'Four large suggestion cards above a faint text field',
  '/case-studies/lucid/2026-12/chat-now.webp': 'Three plain suggestions above a clear text field',
  '/case-studies/lucid/2026-12/chat-chips.webp': 'Suggestions as a row of chips inside the text field, the second one cut off',
  '/case-studies/lucid/2026-12/try-chat-cards.webp': 'Three colored collection cards above the text field',
  '/case-studies/lucid/2026-12/try-chat-sentence.webp': 'A ready sentence in the text field: Quiz me on Mathematics before Friday',

  // HomeSketch
  '/case-studies/homesketch/2026-12/create.webp': 'A living room photo in a circle on a closed iPhone Duo, with three styles and two colors attached to its edge',
  '/case-studies/homesketch/2026-12/designing.webp': 'The same photo alone in its circle, with the text Redesigning your room',
  '/case-studies/homesketch/2026-12/result.webp': 'The finished Scandinavian living room, with the next design beside it',
  '/case-studies/homesketch/2026-12/first-style.webp': 'Select A Style, a grid of style photos under a three-part progress bar',
  '/case-studies/homesketch/2026-12/try-fold.webp': 'A form with Layout and Room answered and folded away, and Pick a look open',
  '/case-studies/homesketch/2026-12/try-looks.webp': 'A room photo tinted blue above a card for the Soft Coastal look',
  '/case-studies/homesketch/2026-12/try-glow.webp': 'The photo in a circle with two looks and two colors around it, on a background of blue, yellow and red glows',
  '/case-studies/homesketch/2026-12/try-plain.webp': 'The same circle on white, with styles and plain color discs on its edge',
  '/case-studies/homesketch/2026-12/try-glass.webp': 'The photo and its styles and colors joined by one glass rim',
  '/case-studies/homesketch/2026-12/pull.mp4': 'A style is pulled away from the photo, and the glass bridge between them stretches and snaps',
  '/case-studies/homesketch/2026-12/redesign.mp4': 'The styles and colors melt into a ring around the photo, and the ring opens into the new room',
  '/case-studies/homesketch/2026-12/kitchen-old-rules.webp': 'A kitchen with darker wood cabinets and the old white stove still in place',
  '/case-studies/homesketch/2026-12/kitchen-new-rules.webp': 'The same kitchen with a new range, a plaster hood and a farmhouse sink',
  '/case-studies/homesketch/2026-12/room-before.webp': 'An empty bedroom with a bare bulb and moving boxes',
  '/case-studies/homesketch/2026-12/room-after.webp': 'The same bedroom with a bed, a rug, curtains and warm lamps',
  '/case-studies/homesketch/2026-12/duo-open-saved.webp': 'An open iPhone Duo with the buttons on the left and a redesigned kitchen on the right',
  '/case-studies/homesketch/2026-12/ipad-create.webp': 'The Create sheet on iPad, with the photo on the left and styles and colors on the right',
  '/case-studies/homesketch/2026-12/duo-open-makeovers.webp': 'Makeovers as a grid on an open iPhone Duo, with the tab bar on the right edge',

  // Cosmo Papers
  '/case-studies/cosmo-papers/2026-12/browse.webp': 'Browse in black, with the titles Nebulae and Hubble & Webb in large letters behind the pictures',
  '/case-studies/cosmo-papers/2026-12/detail.webp': 'An aurora over snowy mountains, with its title in the same purple as the light',
  '/case-studies/cosmo-papers/2026-12/favorites.webp': 'Favorites, a grid of nebulae and auroras',
  '/case-studies/cosmo-papers/2026-12/widget.webp': 'The Cosmo Papers widget on a Home Screen, showing the Milky Way above rock towers',
  '/case-studies/cosmo-papers/2026-12/today-first.webp': 'Today on a white screen, with a galaxy and a long description under it',
  '/case-studies/cosmo-papers/2026-12/archive.webp': 'The nebulae archive scrolled down to June 1995',
  '/case-studies/cosmo-papers/2026-12/today-now.webp': 'Today, with a spiral galaxy in front of its large title',
  '/case-studies/cosmo-papers/2026-12/browse-second.webp': 'Browse with a small icon and a small label above each row',
  '/case-studies/cosmo-papers/2026-12/detail-second.webp': 'The Butterfly Nebula on a dark blue background with small stars',
  '/case-studies/cosmo-papers/2026-12/explore-first.webp': 'Explore, a white grid of small pictures',
  '/case-studies/cosmo-papers/2026-12/search.webp': 'A search for aurora over Iceland with the word Aurora highlighted, above a grid of results',
  '/case-studies/cosmo-papers/2026-12/launch.mp4': 'The planet logo lights up, turns to glass and flies to the top left corner of the app',

  // Coughylyzer
  '/projects/coughylyzer/coughylyzer1.webp': 'Results, with a lung score of 60 on a gauge and a chart of past scores',
  '/projects/coughylyzer/coughylyzer2.webp': 'Recording, with a waveform of glass capsules on a green and blue gradient',
  '/projects/coughylyzer/coughylyzer3.webp': 'A checkmark in a glass circle, and the text Recording 2 of 3 completed',
  '/projects/coughylyzer/coughylyzer4.webp': 'One result, with a score of 60 and a paragraph about what it means',
  '/case-studies/coughylyzer/2026-09/protocol.webp': 'Four Things You Should Know, beside a guide screen about how to sit',
  '/case-studies/coughylyzer/2026-09/result.webp': 'A score of 83, called an Excellent Score, with a chart and an explanation',
  '/case-studies/coughylyzer/2026-09/record-morph.webp': 'The waveform capsules, and the circle with a checkmark they turn into',
  '/case-studies/coughylyzer/2026-09/trend-chart.webp': 'Lung Score History, a smooth line over five labels that all say Fri',
};

export const altOf = (url?: string) => (url && ALTS[url]) || '';
