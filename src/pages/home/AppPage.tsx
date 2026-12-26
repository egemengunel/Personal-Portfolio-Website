import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { APPS, type AppSlug, type LabApp } from './apps';
import { AntennaTiles } from './AntennaTiles';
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
      <section className="chapter side side-wide">
        <div>
          <h2>Studying took three apps.</h2>
          <p className="chapter-text">
              One for flashcards, one for quizzes, one for asking a chatbot a question. None of them shared a source, so the same lecture slides had to go in three times to be useful three ways. A friend and I were students and we were tired of it, so we built one app on one pile of notes.
            </p>
          <Facts of="lucid" />
        </div>
        <Device name="lucid-collection" on="ipad" alt="Mathematics on iPad, with its flashcards, quizzes, images and files on one page" />
      </section>
      <section className="chapter side">
        <div>
          <h2>I took out the sign-in wall.</h2>
          <p className="chapter-text">
              In version 1.0, the last step of onboarding was a wall. You signed in, or you didn’t get in. Most people finished all seven steps, so onboarding wasn’t where anyone was leaving. They left right after it.
            </p>
            <p className="chapter-text">
              So we took the wall out. Since version 1.1 you can use Lucid as a guest, and it asks at the moment you would lose something, instead of before you’ve seen anything. Signing in turned out to be a milestone people reach rather than a gate they pass.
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
      <section className="chapter">
        <h2>The color is mine. The structure is Apple’s.</h2>
        <p className="chapter-text">
              Studying is a daunting task on its own, and I wanted Lucid to feel like it was on your side rather than like more of the same work. So it’s colorful, and it’s colorful on purpose. Underneath, it behaves like the apps that are already on your phone, with system icons, native sheets and text that grows with your settings. Pick a color for a subject, and its whole screen follows.
            </p>
        <Film name="wall" className="film-wall" />
      </section>
      <section className="chapter side">
        <div>
          <h2>You make a flashcard by making one.</h2>
          <p className="chapter-text">
              In Lucid you write on the card itself, and it turns over like a real one. The first version also had you swipe each card onto a stack, so I was teaching two things at once. If you have to teach an interface to someone, I don’t think it’s a good interface.
            </p>
            <p className="chapter-text">
              Now the next card waits right beside the one you’re writing, and the button you need lights up when you need it. Go ahead, make one.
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
              The first version had four suggestion cards above the text field. They looked like the main thing on the screen when they were only meant to be shortcuts, and the field, the thing the entire screen exists for, ended up as the quietest element on it.
            </p>
            <p className="chapter-text">
              Now the suggestions are plain lines and the field stands out, which is what it should have done in the first place. Tag a collection in it, and the answer comes from your own notes.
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
        <div className="chapter-media strip explorations" role="group" tabIndex={0} aria-label="Eight versions of the same screen">
          {EXPLORATIONS.map(([name, title, text]) => (
            <figure key={name}>
              <Device name={`hs-draw-${name}`} alt={title} />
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
        <div className="chapter-media trio trio-tall">
          <figure>
            <Device name="hs-create" on="duo-closed" alt="On a closed iPhone Duo, a living room photo with three styles and two colors attached to it" />
            <figcaption>
              <strong>Choose</strong>
              Up to three styles and three colors. Each one attaches itself to your photo.
            </figcaption>
          </figure>
          <figure>
            <Device name="hs-designing" on="duo-closed" alt="The photo inside a ring of color, with the text Redesigning your room" />
            <figcaption>
              <strong>Wait</strong>
              The choices melt into a ring of their own colors. You can leave the app, and it carries on.
            </figcaption>
          </figure>
          <figure>
            <Device name="hs-result" on="duo-closed" alt="The finished Scandinavian living room, the first of three" />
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
        <div className="chapter-media strip" role="group" tabIndex={0} aria-label="Makeovers">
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
              I wanted to browse NASA’s picture of the day and set it as my wallpaper, so I built the app for it. It was the first thing I designed and shipped myself, and the first one I had to rescue.
            </p>
          <Facts of="cosmo-papers" />
        </div>
      </section>
      <section className="chapter side side-wide">
        <div>
          <h2>Then NASA’s API went down.</h2>
          <p className="chapter-text">
              Version 1 loaded everything live, with no fallback. When the API went down, and it went down often, the app showed nothing at all. It was my only app on the App Store, and I was sending it to companies as proof that I could build for iOS. It was just broken, and there was nothing I could do about it from my side.
            </p>
            <p className="chapter-text">
              I didn’t cut it in one go. Looking at my commit history now, it reads as a year-long retreat from a dependency I kept trying to live with. The app now reads from a catalog of my own that goes back to June 1995, and a new picture joins it every day.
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
              The first version was a grid. That’s fine for a feed and wrong for choosing a wallpaper, because you scan twenty thumbnails at once and commit to none of them.
            </p>
            <p className="chapter-text">
              Now every subject is a row with one picture in the middle and the next one peeking in. I took that from turning an old iPhone sideways and flicking through album covers. It felt like going through a shelf rather than reading a list, and that’s the feeling I wanted for picking a wallpaper.
            </p>
        </div>
      </section>
      <section className="chapter">
        <h2>Dark was one decision, not three workarounds.</h2>
        <p className="chapter-text">
              Version 1 had no position on appearance at all. It followed the system, and wherever something broke in dark mode, I forced it back to light. Three separate fixes for a decision I had never actually made. Now the app is always dark, so the pictures are the only bright thing on the screen, which is what a wallpaper app should be.
            </p>
        <div className="chapter-media strip" role="group" tabIndex={0} aria-label="Wallpapers on the Lock Screen">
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
          <h2>You type what you want. It works out what you meant.</h2>
          <p className="chapter-text">
              There was no search in version 1 at all. Now it’s one field, with no filters and no sort menu. Type “aurora over Iceland”, and the app works out the subject, the date and the meaning.
            </p>
            <p className="chapter-text">
              Apple Intelligence could have done this, but only on an iPhone 15 Pro or newer. I chose Apple’s older language framework deliberately, because it works on every iPhone the app runs on.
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
              There is one serious bug identifier, with an interface somebody clearly designed. Everything else opens straight into a camera feed, and none of them look like anyone made a decision. I wanted to build the second app in this category that you open and can tell was designed. That was the whole brief.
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
              I had the first version running on real species for my own area, and it filled the screen with a hornet and then a recluse. It is my app, and I wanted to close it.
            </p>
            <p className="chapter-text">
              Anyone frightened of spiders would have deleted it there. So I went back to Sketch, kept the camera and redrew everything else. Home now reports conditions instead of threats: what’s active, the weather, how many can sting. The only bugs on it are the ones you found yourself.
            </p>
        </div>
      </section>
      <section className="chapter">
        <h2>The verdict comes before the name.</h2>
        <p className="chapter-text">
          With a hornet on the curtain, the first question is whether it’s dangerous. So the answer opens with one word, then
          what to do about it, and the species comes last. On an open iPhone Duo, the photo takes one side and the answer
          takes the other.
        </p>
        <div className="chapter-media trio">
          <Device name="ant-result" on="duo-open" alt="Venomous. It stings hard near its nest and is calm away from it. Give it space. European Hornet." />
          <Device name="ant-caution" on="duo-open" alt="Use Caution. It stings once and dies and pollinates crops widely. Scrape the sting out. Western Honey Bee." />
          <Device name="ant-harmless" on="duo-open" alt="Harmless. It eats aphids in numbers and migrates to hills. Let it work. Convergent Lady Beetle." />
        </div>
      </section>
      <section className="chapter side side-flip">
        <div className="screens">
          <Device name="ant-unsure" alt="Not sure about this one. Three wasps with their percentages and verdicts, and a warning to treat it as the riskiest" />
        </div>
        <div>
          <h2>When it’s unsure, it says so.</h2>
          <p className="chapter-text">
              My thesis app put a score on a model that missed most of what mattered, and the number read like a measurement. I wasn’t going to make that mistake twice. Here, a weak match changes the answer itself. You get a shortlist, and a line telling you to treat it as the riskiest until you’re sure.
            </p>
            <p className="chapter-text">
              I tried a confidence bar under each one and took them out. A shorter bar reads as this one matters less, and when that’s the one that bites, it’s exactly backwards.
            </p>
        </div>
      </section>
      <section className="chapter">
        <h2>One tile carries the whole app.</h2>
        <p className="chapter-text">
              A label, one large value, and a line that says what it means. The same shape reports the weather, coaches you while you frame the photo, and tells you what to do about what you found. That’s what makes it feel like one app.
            </p>
            <p className="chapter-text">
              The shutter stays gray until the photo is one the app can read. It’s a small piece of rudeness that buys a lot.
            </p>
        <AntennaTiles />
      </section>
      <section className="chapter">
        <h2>Open the phone, and the details open with it.</h2>
        <p className="chapter-text">
          On a closed iPhone Duo you get Home. Opening it doesn’t give you more tiles, it gives you the detail of one of them.
          It starts on Bugs Out Today, and whatever you tap opens on the side.
        </p>
        <div className="chapter-media duo-pair">
          <Device name="ant-home" on="duo-closed" alt="Home on a closed iPhone Duo, with active species, Bugs Out Today, humidity and Your Finds" />
          <Device name="ant-home" on="duo-open" alt="An open iPhone Duo, with Bugs Out Today on the left and the Home tiles on the right" />
        </div>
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
