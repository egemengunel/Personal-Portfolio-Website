import { useCallback, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';
import '@fontsource-variable/geist/wght.css';
import './home.css';
import { useDocumentMeta } from '../../../hooks/useDocumentMeta';
import { APPS, getApp, type AppSlug } from './apps';
import { AppWorld, type Visit } from './AppWorld';
import { ClusterHome } from './ClusterHome';
import { AppHeader } from './AppHeader';

/** Going home, anything another app was opened over is out of sight and can go. */
const uncovered = (visits: Visit[]) => visits.filter((_, i) => !visits[i + 1]?.fromNext);

/**
 * The homepage prototype at /lab/home: four app icons, tap one and it opens.
 * Not linked from anywhere until it replaces the real homepage.
 */
export default function HomeLab() {
  const [params, setParams] = useSearchParams();
  const app = getApp(params.get('app'));

  // Every app on screen, oldest first: the open one, plus any still closing or being covered.
  const [visits, setVisits] = useState<Visit[]>(() => (app ? [{ id: 1, app, fromNext: false }] : []));
  // The last opened app stays on top of the pile, so it lands above its neighbors.
  const [stack, setStack] = useState<AppSlug[]>(() => APPS.map((a) => a.slug));
  const [shown, setShown] = useState(app);
  if (app !== shown) {
    const top = visits[visits.length - 1];
    setShown(app);
    if (!app) {
      setVisits(uncovered(visits));
    } else {
      setStack([...stack.filter((slug) => slug !== app.slug), app.slug]);
      // Tapping an app that is still closing turns it around. Anything else opens a new one.
      if (shown || top?.app !== app) {
        setVisits([...visits, { id: (top?.id ?? 0) + 1, app, fromNext: shown !== null }]);
      }
    }
  }
  const gone = useCallback((id: number) => setVisits((old) => old.filter((visit) => visit.id !== id)), []);

  useDocumentMeta({ title: 'Homepage lab', description: 'Internal homepage prototype.', path: '/lab/home' });

  // The open app lives in the URL, so the back button closes it.
  const open = useCallback((slug: AppSlug) => setParams({ app: slug }), [setParams]);
  // Moving on to the next app replaces this one, so back always leads home.
  const next = useCallback((slug: AppSlug) => setParams({ app: slug }, { replace: true }), [setParams]);
  const close = useCallback(() => setParams({}), [setParams]);

  // Once the window has landed, hand focus back to the icon it came from.
  const settled = visits.length === 0;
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
      {visits.map((visit, i) => {
        const newest = i === visits.length - 1;
        return (
          <AppWorld
            key={visit.id}
            visit={visit}
            phase={newest && app ? 'open' : visits[i + 1]?.fromNext ? 'covered' : 'closing'}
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
