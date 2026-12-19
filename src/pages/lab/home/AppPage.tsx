import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { APPS, type AppSlug, type LabApp } from './apps';
import { PiDrop, PiScan, PiShieldWarning } from 'react-icons/pi';
import { Tile } from './AntennaTiles';
import { Device, Makeover } from './devices';
import { FlashCard } from './FlashCard';
import { file } from './files';
import { Film, Rooms } from './media';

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

function Facts({ of }: { of: AppSlug }) {
  const app = APPS.find((a) => a.slug === of)!;
  return (
    <dl className="facts">
      {app.facts.map(([label, value]) => (
        <div key={label}>
          <dt style={{ color: app.world.soft }}>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

const EXPLORATIONS = [
  ['fold', 'Questions that fold away', 'One open at a time, with the steps counting down.'],
  ['scroll', 'One long scroll', 'Every answer stays where it is, and the next question appears below.'],
  ['looks', 'Looks to swipe', 'Style and color chosen together, while the photo takes on the mood.'],
  ['bubble', 'Your room in a bubble', 'Up to three ideas stick to its edge.'],
  ['glow', 'Choices in orbit', 'Two looks and two colors, each with its own glow.'],
  ['plain', 'Without the glow', 'Single colors, and every choice lands on the photo.'],
  ['blur', 'Melted together', 'No borders. The photo bleeds into each choice.'],
  ['glass', 'One piece of glass', 'The photo and the choices share one rim. This is the one I built.'],
];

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
      <section className="chapter side side-top">
        <h2>Studying took three apps.</h2>
        <div>
          <p className="chapter-text">
            One for flashcards, one for quizzes, one for asking a chatbot. None of them shared anything, so the same lecture slides went in three times. A friend and I were students and tired of it, so we built one app on one pile of notes.
          </p>
          <Facts of="lucid" />
        </div>
      </section>
      <section className="chapter">
        <h2>The color is mine. The structure is Apple’s.</h2>
        <p className="chapter-text">
          I wanted Lucid to feel like it’s on your side, so it’s colorful on purpose. Underneath, it behaves like the rest of
          your iPhone, with system icons, native sheets and text that grows with your settings. Pick a color for a subject,
          and its whole screen follows.
        </p>
        <Film name="wall" className="film-wall" />
      </section>
      <section className="chapter side">
        <div>
          <h2>You make a flashcard by making one.</h2>
          <p className="chapter-text">
            Anki gives you two text fields. In Lucid you write on the card itself, flip it, and swipe it onto the stack. Go ahead, write on this one.
          </p>
          <p className="chapter-text">
            It’s harder to teach than a form, and I’m still looking for a way to make the stack obvious. I’d rather solve that than go back to two fields.
          </p>
        </div>
        <FlashCard />
      </section>
      <section className="chapter side side-flip">
        <div className="screens versions">
          <figure>
            <Device name="lucid-chat-first" alt="Four large suggestion cards above a faint text field" />
            <figcaption>The first version</figcaption>
          </figure>
          <figure>
            <Device name="lucid-home" alt="Three plain suggestions above a clear text field" />
            <figcaption>Now</figcaption>
          </figure>
        </div>
        <div>
          <h2>The weakest thing I shipped was the chat.</h2>
          <p className="chapter-text">
            Four suggestion cards looked like the point of the screen, and the field below them almost disappeared. That field is what the whole screen is for.
          </p>
          <p className="chapter-text">
            Now the suggestions are plain lines and the field stands out. Tag a collection in it, and the answer comes from your own notes.
          </p>
        </div>
      </section>
      <section className="chapter side">
        <div>
          <h2>Get it wrong, and it tells you why.</h2>
          <p className="chapter-text">
            The explanation opens right under the correct answer. At the end, the questions you missed become a deck to practice.
          </p>
        </div>
        <Film name="lucid-quiz" className="film-open film-phone" />
      </section>
      <section className="chapter side">
        <div>
          <h2>I took out the sign-in wall.</h2>
          <p className="chapter-text">
            Most people finished all seven steps of onboarding, then dropped off right after, where a sign-in screen stood. The steps weren’t losing them, so the wall went.
          </p>
          <p className="chapter-text">
            Now you can use Lucid as a guest. It asks you to sign in when there’s something to keep, like the first file you’ve added.
          </p>
        </div>
        <dl className="numbers">
          <div>
            <dt>finish onboarding</dt>
            <dd>82%</dd>
          </div>
          <div>
            <dt>sign-ins came later, not on arrival</dt>
            <dd>19 of 23</dd>
          </div>
          <div>
            <dt>is how far in they typically were</dt>
            <dd>7½ minutes</dd>
          </div>
        </dl>
      </section>
    </>
  ),
  homesketch: (
    <>
      <section className="chapter side side-top">
        <h2>Your room first, not a form.</h2>
        <div>
          <p className="chapter-text">
            Apps like this tend to open with questions. Choose a room, a style, a palette, press Next. Mine did too. For version 2, I started again from the photo and left the form out.
          </p>
          <Facts of="homesketch" />
        </div>
      </section>
      <section className="chapter">
        <h2>I drew it eight ways.</h2>
        <p className="chapter-text">
          The first two were still forms, just nicer ones. Putting the photo in the middle changed that, and the rest was
          finding out how a choice should attach to it.
        </p>
        <div className="chapter-media strip explorations" tabIndex={0} aria-label="Eight versions of the same screen">
          {EXPLORATIONS.map(([name, title, text]) => (
            <figure key={name}>
              <img src={file(`explorations/${name}.webp`)} alt="" loading="lazy" draggable={false} />
              <figcaption>
                <strong>{title}</strong>
                {text}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section className="chapter">
        <h2>One photo, one screen, three designs.</h2>
        <div className="chapter-media steps">
          <figure>
            <Device name="hs-create" alt="A living room photo with three styles and two colors attached to it" />
            <figcaption>
              <strong>Choose</strong>
              Up to three styles and three colors. Each one attaches itself to your photo.
            </figcaption>
          </figure>
          <figure>
            <Device name="hs-designing" alt="The photo inside a ring of color, with the text Redesigning your room" />
            <figcaption>
              <strong>Wait</strong>
              The choices melt into a ring of their own colors. You can leave the app, and it carries on.
            </figcaption>
          </figure>
          <figure>
            <Device name="hs-result" alt="The finished Coastal living room, the first of three" />
            <figcaption>
              <strong>Compare</strong>
              One design for each style, all saved. Remix the one that’s nearly right.
            </figcaption>
          </figure>
        </div>
      </section>
      <section className="chapter side side-detail">
        <div>
          <h2>A checkmark would have worked.</h2>
          <p className="chapter-text">
            Instead, a style flies to your photo and fuses with it like a drop of glass. Pull it off again, and the bridge between them stretches and snaps.
          </p>
          <p className="chapter-text">
            When the design begins, they all melt into one ring. I drew that part in Metal.
          </p>
        </div>
        <Film name="melt" className="orb" />
      </section>
      <section className="chapter">
        <h2>A kitchen, a garden, an empty room.</h2>
        <p className="chapter-text">
          These are four of the makeovers the app opens on. Drag across one to compare. Any of them can be the starting
          point for your own room.
        </p>
        <div className="chapter-media strip" tabIndex={0} aria-label="Makeovers">
          <Makeover room="kitchen" title="Terracotta Kitchen" text="Clay cabinets and warm tile floors" />
          <Makeover room="garden" title="Tropical Garden" text="Torch-lit paths and lush planting" />
          <Makeover room="empty" title="Cozy Bedroom" text="An empty room, styled and lived in" />
          <Makeover room="bathroom" title="Modern Bathroom" text="Stone tile and dark wood" />
        </div>
      </section>
    </>
  ),
  'cosmo-papers': (
    <>
      <section className="chapter side side-top">
        <h2>This one got me into iOS.</h2>
        <div>
          <p className="chapter-text">
            NASA publishes a picture of space every day, and I wanted them as wallpapers. So I built the app for it. It was the first thing I designed and shipped myself, and the first one I had to rescue.
          </p>
          <Facts of="cosmo-papers" />
        </div>
      </section>
      <section className="chapter side side-wide">
        <div>
          <h2>Then NASA’s API went down.</h2>
          <p className="chapter-text">
            Version 1 loaded everything live. When the API failed, which was often, my only app showed nothing, and I was sending it to companies at the time.
          </p>
          <p className="chapter-text">
            I patched around it for eight months, then took it out. The pictures now live in a catalog of my own that goes back to June 1995, and a new one joins every day.
          </p>
        </div>
        <Device name="cosmo-archive" on="duo-open" alt="The archive of nebulae on an open iPhone Duo, scrolled to 1995" />
      </section>
      <section className="chapter side side-flip">
        <div className="screens versions">
          <figure>
            <Device name="cosmo-first" alt="A white grid of small pictures" />
            <figcaption>The first version</figcaption>
          </figure>
          <figure>
            <Device name="cosmo-browse" alt="Nebulae on black, one picture in the middle of each row" />
            <figcaption>Now</figcaption>
          </figure>
        </div>
        <div>
          <h2>One picture at a time.</h2>
          <p className="chapter-text">
            The first version was a grid. You scan twenty thumbnails and choose none of them.
          </p>
          <p className="chapter-text">
            Now every subject is a row with one picture in the middle and the next one peeking in. I took that from flicking through album covers on an old iPhone. The titles take their color from the pictures.
          </p>
        </div>
      </section>
      <section className="chapter">
        <h2>Space needs a dark room.</h2>
        <p className="chapter-text">
          Version 1 followed the system setting, and I patched it three times where that broke. Then I made the decision once.
          The app is always dark, so the picture is the only bright thing on the screen.
        </p>
        <div className="chapter-media strip" tabIndex={0} aria-label="Wallpapers on the Lock Screen">
          {LOCK_SCREENS.map(([name, alt]) => (
            <img key={name} className="lock" src={file(`lock/${name}.webp`)} alt={alt} loading="lazy" draggable={false} />
          ))}
        </div>
      </section>
      <section className="chapter side side-flip">
        <div className="screens">
          <Device name="cosmo-search" alt="Search results for aurora over Iceland" />
        </div>
        <div>
          <h2>Search the sky in plain words.</h2>
          <p className="chapter-text">
            Type “aurora over Iceland”, and the app works out the subject, the date and the meaning. No filters, no sort menu.
          </p>
          <p className="chapter-text">
            Apple Intelligence could have done this, but only on an iPhone 15 Pro or newer. I used Apple’s older language framework instead, so it works on every iPhone the app runs on.
          </p>
        </div>
      </section>
    </>
  ),
  antenna: (
    <>
      <section className="chapter side side-top">
        <h2>An app people open when something frightens them.</h2>
        <div>
          <p className="chapter-text">
            There is one serious bug identifier, and a long tail of apps that open straight into a camera. I wanted to build
            the second one you can tell was designed. Anyone can name a bug. The work was in how to say that it can hurt you.
          </p>
          <Facts of="antenna" />
        </div>
      </section>
      <section className="chapter side side-flip">
        <div className="screens versions">
          <figure>
            <Device name="ant-first" alt="The first Home, led by a full-width photo marked Venomous" />
            <figcaption>The first version</figcaption>
          </figure>
          <figure>
            <Device name="ant-forecast" alt="The Home that shipped, with active species, humidity and Your Finds" />
            <figcaption>The one that shipped</figcaption>
          </figure>
        </div>
        <div>
          <h2>I scared myself with my own app.</h2>
          <p className="chapter-text">
            The first version was already running. Home opened on the most dangerous species near you, at full width: a
            hornet, then a recluse. I wanted to close it.
          </p>
          <p className="chapter-text">
            So I went back to Sketch, kept the camera and redrew everything else. Home now reports conditions: what’s active,
            the weather, how many can sting. The only bugs on it are the ones you found yourself.
          </p>
        </div>
      </section>
      <section className="chapter">
        <h2>The verdict comes before the name.</h2>
        <p className="chapter-text">
          With a hornet on the curtain, the first question is whether it’s dangerous. So the answer opens with one word, then
          what to do about it, and the species comes last.
        </p>
        <div className="chapter-media verdicts">
          <img src={file('antenna/venomous.webp')} alt="Venomous. It stings hard near its nest and is calm away from it. Give it space. European Hornet." loading="lazy" />
          <img src={file('antenna/caution.webp')} alt="Use Caution. It stings once and dies and pollinates crops widely. Scrape the sting out. Western Honey Bee." loading="lazy" />
          <img src={file('antenna/harmless.webp')} alt="Harmless. It tastes foul to birds and migrates enormous distances. Leave it be. Monarch." loading="lazy" />
        </div>
      </section>
      <section className="chapter side side-flip">
        <div className="screens">
          <Device name="ant-unsure" alt="Not sure about this one. Three wasps with their percentages and verdicts, and a warning to treat it as the riskiest" />
        </div>
        <div>
          <h2>When it’s unsure, it says so.</h2>
          <p className="chapter-text">
            My thesis app put a score on a model that missed most of what mattered, and the number read like a measurement.
            Here, a weak match changes the answer itself. You get a shortlist, and a line telling you to assume the riskiest.
          </p>
          <p className="chapter-text">
            I tried a confidence bar under each one and took them out. A shorter bar says this one matters less, and that’s
            backwards when it’s the one that bites.
          </p>
        </div>
      </section>
      <section className="chapter side">
        <div>
          <h2>One tile carries the whole app.</h2>
          <p className="chapter-text">
            A label, one large value, and a line that says what it means. The same shape reports the weather, coaches you
            while you frame the photo, and tells you what to do about what you found. That’s why the camera feels like part
            of the app, and the shutter stays gray until the photo is one it can read.
          </p>
        </div>
        <div className="three-tiles">
          <figure>
            <Tile className="tile-b" icon={<PiDrop />} label="Humidity" value="92%" note="Damp air keeps bugs close to cover." />
            <figcaption>A condition</figcaption>
          </figure>
          <figure>
            <Tile className="tile-c" icon={<PiScan />} label="Framing" value="Fill the frame" note="One bug, not the whole leaf." />
            <figcaption>An instruction</figcaption>
          </figure>
          <figure>
            <Tile className="tile-d" icon={<PiShieldWarning />} label="What to do" value="Stay calm" note="Lone foragers ignore you; avoid the nest." />
            <figcaption>An answer</figcaption>
          </figure>
        </div>
      </section>
      <section className="chapter side side-wide">
        <div>
          <h2>Drawn for a phone nobody had yet.</h2>
          <p className="chapter-text">
            I laid Antenna out for iPhone Duo weeks before it went on sale, against a screen size instead of a device. Open
            it, and the photo takes one side while the answer takes the other.
          </p>
        </div>
        <Device name="ant-result" on="duo-open" alt="A hornet beside its verdict and details on an open iPhone Duo" />
      </section>
    </>
  ),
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
            {/* Each sentence starts its own line. */}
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

      <section className={`world-end end-${app.slug}`}>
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
