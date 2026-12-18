import { useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { HiXMark } from 'react-icons/hi2';
import { APPS, type AppSlug } from './apps';

interface DockProps {
  open: AppSlug | null;
  onOpen: (slug: AppSlug) => void;
  onClose: () => void;
}

/** One dock for every app. It sits above them all and stays put while they change. */
export function Dock({ open, onOpen, onClose }: DockProps) {
  const reduced = useReducedMotion();
  // Keep the dot where it was while the dock leaves.
  const last = useRef(0);
  const index = APPS.findIndex((app) => app.slug === open);
  if (index >= 0) last.current = index;

  return (
    <motion.nav
      className="dock"
      data-open={open !== null}
      aria-label="Apps"
      initial={false}
      animate={open ? 'shown' : 'hidden'}
      variants={{
        shown: {
          x: '-50%',
          y: 0,
          opacity: 1,
          transition: reduced ? { duration: 0.2 } : { type: 'spring', stiffness: 380, damping: 34, delay: 0.1 },
        },
        hidden: {
          x: '-50%',
          y: reduced ? 0 : 24,
          opacity: 0,
          transition: { duration: 0.14 },
        },
      }}
    >
      {APPS.map((app) => (
        <button
          key={app.slug}
          data-dock-icon={app.slug}
          aria-label={`Open ${app.name}`}
          aria-current={app.slug === open}
          onClick={() => app.slug !== open && onOpen(app.slug)}
        >
          <img src={app.icon} alt="" draggable={false} />
        </button>
      ))}
      <span className="dock-rule" />
      <button className="dock-close" onClick={onClose} aria-label="Close">
        <HiXMark />
      </button>
      <motion.span
        className="dock-dot"
        initial={false}
        animate={{ x: last.current * 58 }}
        transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 500, damping: 40 }}
      />
    </motion.nav>
  );
}
