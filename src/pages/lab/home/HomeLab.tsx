import { useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';
import '@fontsource-variable/geist/wght.css';
import './home.css';
import { useDocumentMeta } from '../../../hooks/useDocumentMeta';
import { APP_PAGES, HOME } from '../../../data/pages';
import { APPS, type AppSlug, type LabApp } from './apps';
import { AppWorld, type Visit } from './AppWorld';
import { ClusterHome } from './ClusterHome';
import { prepare } from './prepare';
import { DRAWING } from './Sketch';
import { AppHeader } from './AppHeader';

/** Going home, anything another app was opened over is out of sight and can go. */
const uncovered = (visits: Visit[]) => visits.filter((_, i) => !visits[i + 1]?.fromNext);

interface Worlds {
  /** Every app on screen, oldest first: the open one, plus any still closing or being covered. */
  visits: Visit[];
  /** Drawn and waiting behind their icons. */
  ready: Visit[];
  next: number;
}

/** Opens the app that is waiting, or a new one if there is none yet. */
function opening({ visits, ready, next }: Worlds, app: LabApp, fromNext: boolean): Worlds {
  const waiting = ready.find((visit) => visit.app === app);
  return {
    visits: [...visits, { id: waiting?.id ?? next, order: next, app, fromNext }],
    ready: ready.filter((visit) => visit !== waiting),
    next: next + 1,
  };
}

/** Apps no longer on screen wait for the next tap, one of each. */
function retire({ visits, ready, next }: Worlds, stay: (visit: Visit) => boolean): Worlds {
  const left = visits.filter(stay);
  const back = visits.filter(
    (visit, i) => !stay(visit) && ![...left, ...ready, ...visits.slice(0, i)].some((other) => other.app === visit.app)
  );
  return { visits: left, ready: [...ready, ...back.map((visit) => ({ ...visit, order: 0, fromNext: false }))], next };
}

/**
 * The homepage: four app icons, tap one and it opens. An open app has its own address,
 * /lucid for example, but it is the same page, so the icon can grow into it.
 */
export default function HomeLab({ app }: { app: LabApp | null }) {
  const navigate = useNavigate();

  const [worlds, setWorlds] = useState<Worlds>(() => {
    const none: Worlds = { visits: [], ready: [], next: 1 };
    return app ? opening(none, app, false) : none;
  });
  const { visits, ready } = worlds;
  // The last opened app stays on top of the pile, so it lands above its neighbors.
  const [stack, setStack] = useState<AppSlug[]>(() => APPS.map((a) => a.slug));
  const [shown, setShown] = useState(app);
  if (app !== shown) {
    const top = visits[visits.length - 1];
    setShown(app);
    if (!app) {
      const stay = uncovered(visits);
      setWorlds(retire(worlds, (visit) => stay.includes(visit)));
    } else {
      setStack([...stack.filter((slug) => slug !== app.slug), app.slug]);
      // Tapping an app that is still closing turns it around. Anything else opens a new one.
      if (shown || top?.app !== app) {
        setWorlds(opening(worlds, app, shown !== null));
      }
    }
  }
  const gone = useCallback((id: number) => setWorlds((old) => retire(old, (visit) => visit.id !== id)), []);

  useDocumentMeta(APP_PAGES.find((page) => page.path === `/${app?.slug}`) ?? HOME);

  // The open app lives in the URL, so the back button closes it.
  const open = useCallback((slug: AppSlug) => navigate(`/${slug}`), [navigate]);
  // Moving on to the next app replaces this one, so back always leads home.
  const next = useCallback((slug: AppSlug) => navigate(`/${slug}`, { replace: true }), [navigate]);
  const close = useCallback(() => navigate('/'), [navigate]);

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
          : { ...old, ready: [...old.ready, { id: old.next, order: 0, app: missing, fromNext: false }], next: old.next + 1 }
      );
    });
    return () => {
      live = false;
    };
  }, [missing, ready.length]);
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

  useEffect(() => {
    document.documentElement.style.overflow = app ? 'hidden' : '';
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [app]);

  return (
    <div className="lh">
      {/* React 18 has no type for inert, but it does pass the attribute through. */}
      <main {...(app ? { inert: '' } : {})}>
        <ClusterHome onOpen={open} paused={!settled} stack={stack} />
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
