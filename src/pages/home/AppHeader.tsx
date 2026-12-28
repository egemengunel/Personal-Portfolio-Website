import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { HiArrowLeft } from 'react-icons/hi2';
import { useClockColor } from '../../components/Clock';
import { HOME_COLOR, type LabApp } from './apps';

interface AppHeaderProps {
  app: LabApp | null;
  onClose: () => void;
}

/**
 * The way home, where a website keeps it: the name, top left. It always stays,
 * and once the page scrolls under it, it turns into a thin, blurred pane.
 */
export function AppHeader({ app, onClose }: AppHeaderProps) {
  const reduced = useReducedMotion();
  const [over, setOver] = useState(false);
  const slug = app?.slug;
  useEffect(() => {
    setOver(false);
    if (!slug) return;
    const onScroll = ({ target }: Event) => {
      // The page scrolls inside its layer until the app has landed, then the document does.
      const page = document.querySelector(`[data-page="${slug}"]`);
      if (target === page && page) setOver(page.scrollTop > 12);
      else if (target === document && page?.closest('[data-flow]')) setOver(window.scrollY > 12);
    };
    // Scrolling does not bubble, so catch it on the way down.
    window.addEventListener('scroll', onScroll, { capture: true, passive: true });
    return () => window.removeEventListener('scroll', onScroll, { capture: true });
  }, [slug]);

  // Opening, the clock changes color once the app has grown up to it.
  useClockColor(app ? app.world.base : HOME_COLOR, app && !reduced ? 200 : 0);

  return (
    <AnimatePresence>
      {app && (
        <motion.header
          key={app.slug}
          className="app-header"
          data-over={over}
          style={{ color: app.world.ink }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.25, delay: reduced ? 0 : 0.2 } }}
          exit={{ opacity: 0, pointerEvents: 'none', transition: { duration: 0.12 } }}
        >
          <span className="app-header-pane" style={{ background: `${app.world.base}a6` }} />
          <button onClick={onClose} aria-label={`Close ${app.name} and go back to Egemen Günel`}>
            <HiArrowLeft />
            Egemen Günel
          </button>
        </motion.header>
      )}
    </AnimatePresence>
  );
}
