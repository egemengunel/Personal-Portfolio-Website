import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { APPS, type AppSlug, type LabApp } from './apps';
import { AntennaTiles } from './AntennaTiles';
import { file } from './files';
import { Film, Rooms } from './media';

const screen = (name: string) => file(`screens/${name}.webp`);

const STAGES: Record<AppSlug, ReactNode> = {
  lucid: (
    <div className="stage-media stage-film">
      <Film name="collections" className="" />
    </div>
  ),
  homesketch: <Rooms />,
  'cosmo-papers': (
    <div className="stage-media stage-film">
      <Film name="cosmo" className="" />
    </div>
  ),
  antenna: (
    <div className="stage-media stage-film">
      <Film name="meadow" className="" />
    </div>
  ),
};

const STYLES = ['Japandi', 'Soho', 'Coastal', 'Rainbow', 'Luxury', 'Rustic', 'Bohemian', 'Modern', 'Cozy', 'Scandinavian'];

const LOCK_SCREENS = [
  ['hubble-webb', 'A star forming, seen by Webb'],
  ['mars', 'The Curiosity rover on Mars'],
  ['aurora', 'An aurora seen from orbit'],
  ['galaxies', 'A spiral galaxy'],
  ['moon', 'The Moon'],
  ['stars-supernovae', 'A star shedding its outer layers'],
  ['comets', 'A comet above the edge of the Earth'],
  ['nebulae', 'A nebula'],
];

const CHAPTERS: Record<AppSlug, ReactNode> = {
  lucid: (
    <>
      <section className="chapter">
        <h2>Notes become flashcards.</h2>
        <p className="chapter-text">
          A PDF, a slide deck, a photo of a handwritten page. Lucid finds what matters and writes the cards.
        </p>
        <Film name="notes" className="film-open film-notes" />
      </section>
      <section className="chapter side side-film">
        <Film name="mistake" className="film-open" />
        <div>
          <h2>Mistakes become the next deck.</h2>
          <p className="chapter-text">Get a quiz question wrong, and it comes back as a card to practice.</p>
        </div>
      </section>
      <section className="chapter side side-film side-film-end">
        <div>
          <h2>Photograph a problem. See every step.</h2>
          <p className="chapter-text">The study chat reads the page and works through it, line by line.</p>
        </div>
        <Film name="snap" className="film-open" />
      </section>
      <section className="chapter">
        <h2>A color for every subject.</h2>
        <p className="chapter-text">
          Choose it once, and everything inside that collection follows, from the background to the buttons.
        </p>
        <Film name="wall" className="film-wall" />
      </section>
    </>
  ),
  homesketch: (
    <>
      <section className="chapter side">
        <div>
          <h2>Styles melt into the photo.</h2>
          <p className="chapter-text">
            Pick a style or a color and it fuses onto your room like a drop of glass. Then they all melt together into a
            ring of color, and the design begins.
          </p>
        </div>
        <Film name="melt" className="orb" />
      </section>
      <section className="chapter">
        <h2>More than thirty styles.</h2>
        <p className="chapter-text">Choose up to three, and the same room comes back three ways.</p>
        <div className="chapter-media strip" tabIndex={0} aria-label="Styles">
          {STYLES.map((style) => (
            <figure key={style}>
              <img src={file(`rooms/${style.toLowerCase()}.webp`)} alt="" loading="lazy" draggable={false} />
              <figcaption>{style}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section className="chapter side">
        <Film name="reveal" className="orb orb-tall" />
        <div>
          <h2>The new room opens from the center.</h2>
          <p className="chapter-text">
            A flash, a ripple, and the room you had becomes the room you wanted. The melt, the ring and the ripple are all
            drawn in Metal.
          </p>
        </div>
      </section>
    </>
  ),
  'cosmo-papers': (
    <>
      <section className="chapter">
        <h2>Thirty years of looking up.</h2>
        <p className="chapter-text">
          Nebulae, auroras, the surface of Mars. Each one arrives with its credit and an astronomer’s explanation.
        </p>
        <div className="chapter-media strip" tabIndex={0} aria-label="Wallpapers on the Lock Screen">
          {LOCK_SCREENS.map(([name, alt]) => (
            <img key={name} className="lock" src={file(`lock/${name}.webp`)} alt={alt} loading="lazy" draggable={false} />
          ))}
        </div>
      </section>
      <section className="chapter side">
        <div>
          <h2>Search the sky in plain words.</h2>
          <p className="chapter-text">
            Type “green aurora over mountains”. The app works out the subject, the date and the meaning, then finds the
            picture.
          </p>
        </div>
        <div className="screens">
          <img className="screen" src={screen('cosmo-search')} alt="Search results for Moon" loading="lazy" />
          <img className="screen" src={screen('cosmo-lockscreen')} alt="A picture previewed as a wallpaper, with the time over it" loading="lazy" />
        </div>
      </section>
    </>
  ),
  antenna: (
    <>
      <section className="chapter">
        <h2>The answer, in one word.</h2>
        <p className="chapter-text">
          Venomous, Use Caution or Harmless. You read it before the name, the details or anything else.
        </p>
        <div className="chapter-media strip strip-center" tabIndex={0} aria-label="Antenna results">
          <img className="screen" src={screen('ant-result-venomous')} alt="A European hornet, marked Venomous" loading="lazy" />
          <img className="screen" src={screen('ant-result-caution')} alt="A western honey bee, marked Use Caution" loading="lazy" />
          <img className="screen" src={screen('ant-result-harmless')} alt="A monarch butterfly, marked Harmless" loading="lazy" />
        </div>
      </section>
      <section className="chapter side">
        <div>
          <h2>What’s out near you, today.</h2>
          <p className="chapter-text">
            Nearby sightings and the weather, read together. How many species are active, when they peak, and how many of
            them can sting.
          </p>
        </div>
        <AntennaTiles />
      </section>
      <section className="chapter side">
        <div className="screens">
          <img className="screen" src={screen('ant-low-confidence')} alt="Three possible matches with their percentages" loading="lazy" />
          <img className="screen" src={screen('ant-bugs-out-today')} alt="Today's forecast for bug activity" loading="lazy" />
        </div>
        <div>
          <h2>When it’s unsure, it says so.</h2>
          <p className="chapter-text">
            Two wasps can look the same. Antenna shows the likely matches and tells you to treat the bug as the riskiest of
            them.
          </p>
        </div>
      </section>
    </>
  ),
};

/** What went into it, for the people who build things. */
const CRAFT: Record<AppSlug, [title: string, text: string][]> = {
  lucid: [
    ['82% finish onboarding.', 'Signing in comes later, at the moment it becomes useful, instead of standing at the door.'],
    ['Write on the card itself.', 'There is no form. Tap the card, type, flip it, and swipe for the next one.'],
    ['Built for the fold.', 'On iPhone Duo the app opens into two panes, and a flashcard never lands on the crease.'],
  ],
  homesketch: [
    ['Three steps became one.', 'Version 1 was a wizard. Version 2 is a single sheet, with every choice visible at once.'],
    ['Every version is kept.', 'Compare it with the original, save it to Photos, or remix it into something else.'],
    ['It keeps working.', 'Leave the app and the design carries on, with its progress in a Live Activity.'],
  ],
  'cosmo-papers': [
    ['Today’s picture, today.', 'The catalog checks with NASA through the morning, so the new picture is there soon after it’s published.'],
    ['It understands the question.', 'Search reads your words with Apple’s language framework, on the device, on every supported iPhone.'],
    ['The best rise to the top.', 'Every new picture is scored for how it will look on a Lock Screen before it reaches Spotlight.'],
  ],
  antenna: [
    ['All on the device.', 'A Core ML model knows about 450 species. No account, and no photo is ever uploaded.'],
    ['The camera knows when.', 'Move closer. Hold steady. The shutter waits until the photo is good enough to identify.'],
    ['Designed twice.', 'The first version opened on a hornet. The one that shipped opens on the sky outside your window.'],
  ],
};

/** Only the first screen exists until the app has landed, so opening it stays light. */
export function AppPage({ app, full, onNext }: { app: LabApp; full: boolean; onNext?: (slug: AppSlug) => void }) {
  const { world } = app;
  const out = { target: '_blank', rel: 'noopener noreferrer' };
  return (
    <>
      <section className={`stage stage-${app.slug}`}>
        {STAGES[app.slug]}
        <div className="stage-copy">
          <p className="stage-name">
            <img src={app.icon} alt="" />
            {app.name}
          </p>
          <h1>
            {/* Each sentence starts its own line when there is no room for both. */}
            {app.headline.split(/(?<=\.) /).map((sentence) => (
              <span key={sentence}>{sentence} </span>
            ))}
          </h1>
          <p className="stage-body" style={{ color: world.soft }}>
            {app.body}
          </p>
          <div className="world-actions">
            <a href={app.appStore} {...out} className="pill" style={{ background: world.button, color: world.onButton }}>
              App Store
            </a>
            {app.caseStudy && (
              <Link to={app.caseStudy} state={{ from: app.slug }} className="pill" style={{ boxShadow: `inset 0 0 0 1.5px ${world.ink}` }}>
                Case study
              </Link>
            )}
            <a href={`https://${app.site}`} {...out} className="plain">
              {app.site}
            </a>
          </div>
        </div>
      </section>

      {full && <Chapters app={app} />}
      {full && onNext && <NextApp app={APPS[(APPS.indexOf(app) + 1) % APPS.length]} onOpen={onNext} />}
    </>
  );
}

function Chapters({ app }: { app: LabApp }) {
  const { world } = app;
  const out = { target: '_blank', rel: 'noopener noreferrer' };
  return (
    <>
      {CHAPTERS[app.slug]}

      <section className="chapter craft">
        {CRAFT[app.slug].map(([title, text]) => (
          <div key={title}>
            <h3>{title}</h3>
            <p style={{ color: world.soft }}>{text}</p>
          </div>
        ))}
      </section>

      <section className={`world-end end-${app.slug}`}>
        <h2>Version {app.version}</h2>
        <p className="chapter-text" style={{ color: world.soft }}>
          {app.latest}
        </p>
        <dl>
          {app.facts.map(([label, value]) => (
            <div key={label}>
              <dt style={{ color: world.soft }}>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <ul>
          <li>
            <a href={app.appStore} {...out}>
              Get {app.name} <span>App Store</span>
            </a>
          </li>
          {app.caseStudy && (
            <li>
              <Link to={app.caseStudy} state={{ from: app.slug }}>
                Read how it was made <span>Case study</span>
              </Link>
            </li>
          )}
          <li>
            <a href={`https://${app.site}`} {...out}>
              Visit the website <span>{app.site}</span>
            </a>
          </li>
        </ul>
        {app.slug === 'cosmo-papers' && (
          <p className="world-credit" style={{ color: world.soft }}>
            Images from NASA’s Astronomy Picture of the Day, by NASA, ESA, CSA, STScI and others. Cosmo Papers is
            independent and not endorsed by NASA.
          </p>
        )}
      </section>
    </>
  );
}

/** The next app waits at the end of the page, on its own color. It opens out of this icon. */
function NextApp({ app, onOpen }: { app: LabApp; onOpen: (slug: AppSlug) => void }) {
  return (
    <button
      className="next-app"
      style={{ background: app.world.bg, color: app.world.ink }}
      aria-label={`Next app: ${app.name}, ${app.kind}`}
      onClick={() => onOpen(app.slug)}
    >
      <span>
        <span className="next-label" style={{ color: app.world.soft }}>
          Next app
        </span>
        <span className="next-name">{app.name}</span>
      </span>
      <img data-next-icon={app.slug} src={app.icon} alt="" draggable={false} style={{ transform: `rotate(${app.tilt}deg)` }} />
    </button>
  );
}
