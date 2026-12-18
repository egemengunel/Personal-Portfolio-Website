import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { HiArrowLeft } from 'react-icons/hi2';
import type { LabApp } from './apps';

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
  // Keep its colors while it fades out.
  const last = useRef(app);
  if (app) last.current = app;
  const world = last.current?.world;

  useEffect(() => {
    setOver(false);
    if (!slug) return;
    const onScroll = ({ target }: Event) => {
      if (target instanceof HTMLElement && target.matches(`[data-page="${slug}"]`)) setOver(target.scrollTop > 12);
    };
    // Scrolling does not bubble, so catch it on the way down.
    window.addEventListener('scroll', onScroll, { capture: true, passive: true });
    return () => window.removeEventListener('scroll', onScroll, { capture: true });
  }, [slug]);

  return (
    <motion.header
      className="app-header"
      data-open={app !== null}
      data-over={over}
      style={{ color: world?.ink }}
      initial={false}
      animate={{ opacity: app ? 1 : 0 }}
      transition={app ? { duration: 0.25, delay: reduced ? 0 : 0.2 } : { duration: 0.12 }}
    >
      <span className="app-header-pane" style={{ background: world && `${world.base}a6` }} />
      <button onClick={onClose} aria-label={app ? `Close ${app.name} and go back to Egemen Günel` : 'Close'}>
        <HiArrowLeft />
        Egemen Günel
      </button>
    </motion.header>
  );
}
