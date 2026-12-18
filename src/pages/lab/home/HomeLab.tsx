import { useCallback, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';
import '@fontsource-variable/geist/wght.css';
import './home.css';
import { useDocumentMeta } from '../../../hooks/useDocumentMeta';
import { APPS, getApp, type AppSlug } from './apps';
import { AppWorld } from './AppWorld';
import { ClusterHome } from './ClusterHome';

/**
 * The homepage prototype at /lab/home: four app icons, tap one and it opens.
 * Not linked from anywhere until it replaces the real homepage.
 */
export default function HomeLab() {
  const [params, setParams] = useSearchParams();
  const origin = useRef<HTMLElement | null>(null);
  const app = getApp(params.get('app'));
  const current = useRef<AppSlug | null>(null);
  current.current = app?.slug ?? null;

  useDocumentMeta({ title: 'Homepage lab', description: 'Internal homepage prototype.', path: '/lab/home' });

  // The open app lives in the URL, so the back button closes it.
  const open = useCallback(
    (slug: AppSlug, from: HTMLElement) => {
      origin.current = from;
      setParams({ app: slug });
    },
    [setParams]
  );
  const close = useCallback(() => setParams({}), [setParams]);

  // The last opened app stays on top of the pile, so it lands above its neighbors.
  const [stack, setStack] = useState<AppSlug[]>(() => APPS.map((a) => a.slug));
  const [settled, setSettled] = useState(true);
  useEffect(() => {
    if (!app) return;
    setSettled(false);
    setStack((old) => [...old.filter((slug) => slug !== app.slug), app.slug]);
  }, [app]);

  // Once the window has landed, hand focus back to the icon it came from.
  const landed = useCallback(() => {
    if (current.current) return;
    setSettled(true);
    document
      .querySelector<HTMLElement>(`[data-home-icon="${stack[stack.length - 1]}"]`)
      ?.focus({ preventScroll: true });
  }, [stack]);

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
        <ClusterHome onOpen={open} paused={app !== null || !settled} stack={stack} />
      </main>
      <AnimatePresence onExitComplete={landed}>
        {app && (
          <AppWorld
            key={app.slug}
            app={app}
            origin={origin.current}
            current={current}
            onOpen={open}
            onClose={close}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
