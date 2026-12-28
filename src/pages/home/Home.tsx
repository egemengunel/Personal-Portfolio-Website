import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';
import '@fontsource-variable/geist/wght.css';
import './home.css';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { APP_PAGES, HOME } from '../../data/pages';
import { APPS, type AppSlug, type LabApp } from './apps';
import { AppWorld, type Visit } from './AppWorld';
import { homePage } from './motion';
import { ClusterHome } from './ClusterHome';
import { prepare } from './prepare';
import { DRAWING } from './Sketch';
import { AppHeader } from './AppHeader';
import { swipe } from './swipe';

/** Going home, anything another app was opened over is out of sight and can go. */
const uncovered = (visits: Visit[]) => visits.filter((_, i) => !visits[i + 1]?.fromNext);

interface Worlds {
  /**
   * The app all of this is about. In the same state on purpose: React can drop an update made while
   * rendering, and then this is out of date as well, so the next render makes it again.
   */
  shown: LabApp | null;
  /** Every app on screen, oldest first: the open one, plus any still closing or being covered. */
  visits: Visit[];
  /** Drawn and waiting behind their icons. */
  ready: Visit[];
  next: number;
}

/** Opens the app that is waiting, or a new one if there is none yet. */
function opening({ visits, ready, next }: Worlds, app: LabApp, fromNext: boolean, instant = false): Worlds {
  const waiting = ready.find((visit) => visit.app === app);
  return {
    shown: app,
    visits: [...visits, { id: waiting?.id ?? next, order: next, app, fromNext, instant }],
    ready: ready.filter((visit) => visit !== waiting),
    next: next + 1,
  };
}

/** Apps no longer on screen wait for the next tap, one of each. */
function retire({ shown, visits, ready, next }: Worlds, stay: (visit: Visit) => boolean): Worlds {
  const left = visits.filter(stay);
  const back = visits.filter(
    (visit, i) => !stay(visit) && ![...left, ...ready, ...visits.slice(0, i)].some((other) => other.app === visit.app)
  );
  return { shown, visits: left, ready: [...ready, ...back.map((visit) => ({ ...visit, order: 0, fromNext: false, instant: false }))], next };
}

/**
 * The homepage: four app icons, tap one and it opens. An open app has its own address,
 * /lucid for example, but it is the same page, so the icon can grow into it.
 */
export default function Home({ app }: { app: LabApp | null }) {
  const navigate = useNavigate();
  const { state, key } = useLocation();

  const [worlds, setWorlds] = useState<Worlds>(() => {
    const none: Worlds = { shown: app, visits: [], ready: [], next: 1 };
    // Arriving on an app, from a link or back from its case study, there is no icon to grow out of.
    return app ? opening(none, app, false, true) : none;
  });
  const { shown, visits, ready } = worlds;
  // The last opened app stays on top of the pile, so it lands above its neighbors.
  const [stack, setStack] = useState<AppSlug[]>(() => APPS.map((a) => a.slug));
  if (app !== shown) {
    const top = visits[visits.length - 1];
    if (!app) {
      const stay = swipe.done ? [] : uncovered(visits);
      setWorlds({ ...retire(worlds, (visit) => stay.includes(visit)), shown: null });
    } else {
      setStack([...stack.filter((slug) => slug !== app.slug), app.slug]);
      const from = swipe.done ? retire(worlds, () => false) : worlds;
      // Tapping an app that is still closing turns it around. Anything else opens a new one.
      if (shown || swipe.done || top?.app !== app) setWorlds(opening(from, app, shown !== null && !swipe.done, swipe.done));
      else setWorlds({ ...worlds, shown: app });
    }
  }
  const gone = useCallback((id: number) => setWorlds((old) => retire(old, (visit) => visit.id !== id)), []);

  useDocumentMeta(APP_PAGES.find((page) => page.path === `/${app?.slug}`) ?? HOME);

  // The open app lives in the URL, so the back button closes it.
  // Going somewhere takes a moment, and a second tap in it would go twice.
  // The arrow is still there for a moment after closing, too.
  const busy = useRef(!app);
  const open = useCallback(
    (slug: AppSlug) => {
      swipe.done = false;
      navigate(`/${slug}`, { state: { from: 'home' } });
    },
    [navigate]
  );
  // Moving on to the next app replaces this one, so back always leads home.
  const next = useCallback(
    (slug: AppSlug) => {
      swipe.done = false;
      navigate(`/${slug}`, { replace: true, state });
    },
    [navigate, state]
  );
  // The arrow is the browser's own back button when home is what came before. Otherwise home takes
  // this app's place. Either way, going back from home never opens the app again.
  const close = useCallback(() => {
    if (busy.current) return;
    busy.current = true;
    swipe.done = false;
    if (state?.from === 'home') navigate(-1);
    else navigate('/', { replace: true });
  }, [navigate, state]);
  useEffect(() => {
    busy.current = !app;
    swipe.done = false;
  }, [app]);

  // Once the window has landed, hand focus back to the icon it came from.
  const settled = visits.length === 0;

  // While the visitor looks at the icons, draw the first screen of each app, one at a time and
  // once its pictures are there. It has to stay: Safari throws away what it drew for a page that
  // is gone, pictures included, and would do it all again in the middle of the opening.
  const reduced = useReducedMotion();
  const missing = settled && !reduced ? APPS.find((a) => !ready.some((visit) => visit.app === a)) : undefined;
  useEffect(() => {
    if (!missing) return;
    let live = true;
    // The first one waits for the icons to be drawn.
    const pause = new Promise((done) => setTimeout(done, ready.length ? 120 : DRAWING));
    Promise.all([prepare(missing.slug), pause]).then(() => {
      if (!live) return;
      setWorlds((old) =>
        [...old.visits, ...old.ready].some((visit) => visit.app === missing)
          ? old
          : { ...old, ready: [...old.ready, { id: old.next, order: 0, app: missing, fromNext: false, instant: false }], next: old.next + 1 }
      );
    });
    return () => {
      live = false;
    };
  }, [missing, ready.length]);
  // The app whose icon has a finger on it. It gets the rest of its page before it opens.
  const [pressed, setPressed] = useState<{ slug: AppSlug | null; times: number }>({ slug: null, times: 0 });
  const press = useCallback((slug: AppSlug) => setPressed(({ times }) => ({ slug, times: times + 1 })), []);

  // Whatever happened on the way, a home page with nothing over it is sharp and complete.
  useLayoutEffect(() => {
    if (!settled) return;
    homePage.rest(0);
    const home = document.querySelector<HTMLElement>('.lh main')!;
    home.querySelectorAll<HTMLElement>('[data-home-icon] img').forEach((icon) => icon.style.removeProperty('opacity'));
  }, [settled]);

  const last = useRef<AppSlug | null>(null);
  if (app) last.current = app.slug;
  useEffect(() => {
    if (!settled || !last.current) return;
    document
      .querySelector<HTMLElement>(`[data-home-icon="${last.current}"]`)
      ?.focus({ preventScroll: true });
  }, [settled]);

  // Going back must not let the browser move the home page under a closing app.
  useEffect(() => {
    history.scrollRestoration = 'manual';
    return () => {
      history.scrollRestoration = 'auto';
    };
  }, []);

  // In a layout effect, so an app that is the document from the start can take it off again.
  useLayoutEffect(() => {
    // An app that is the document scrolls it. That happens before this when React brings the page
    // back whole, after a visitor turned around while a case study was still loading.
    const landed = document.querySelector('.world[data-flow]');
    document.documentElement.style.overflow = app && !landed ? 'hidden' : '';
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [app]);
  // On the way out the apps clean up after the effect above, and one of them locks the page.
  useEffect(
    () => () => {
      document.documentElement.style.overflow = '';
    },
    []
  );

  return (
    <div className="lh">
      {/* React 18 has no type for inert, but it does pass the attribute through. */}
      <main {...(app ? { inert: '' } : {})}>
        <ClusterHome onOpen={open} onTouch={press} paused={!settled} stack={stack} />
      </main>
      {/* Always in the same order. Moving one in the page would make the browser draw it again. */}
      {[...visits, ...ready].sort((a, b) => a.id - b.id).map((visit) => {
        const i = visits.indexOf(visit);
        const newest = i >= 0 && i === visits.length - 1;
        return (
          <AppWorld
            key={visit.id}
            visit={visit}
            phase={i < 0 ? 'ready' : newest && app ? 'open' : visits[i + 1]?.fromNext ? 'covered' : 'closing'}
            leads={newest}
            pressed={visit.app.slug === pressed.slug ? pressed.times : 0}
            entry={key}
            onClose={close}
            onNext={next}
            onGone={gone}
          />
        );
      })}
      <AppHeader app={app} onClose={close} />
    </div>
  );
}
