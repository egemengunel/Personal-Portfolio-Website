import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { APPS, type AppSlug } from './apps';
import { file } from './files';
import { ContactLinks, Experience, type HomeProps } from './shared';

/** The first picture of each app page. Small, and fetched early so an app never opens onto nothing. */
const FIRST_PICTURES = ['film/collections.webp', 'film/cosmo.webp', 'film/meadow.webp', 'rooms/living-before-s.webp'];

const SPRING = { type: 'spring', stiffness: 260, damping: 20 } as const;

/**
 * The cover of the portfolio PDF, alive. The icons float, can be
 * thrown around, make room for the one being pointed at, and open on tap.
 */
export function ClusterHome({ onOpen, paused, stack }: HomeProps) {
  const [active, setActive] = useState<AppSlug | null>(null);
  const reduced = useReducedMotion();
  const dragged = useRef(false);
  const activeIndex = APPS.findIndex((a) => a.slug === active);
  const activeApp = APPS[activeIndex];

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateY = useSpring(useTransform(px, [-1, 1], [-14, 14]), { stiffness: 80, damping: 16 });
  const rotateX = useSpring(useTransform(py, [-1, 1], [10, -10]), { stiffness: 80, damping: 16 });

  useEffect(() => {
    const timer = window.setTimeout(() => FIRST_PICTURES.forEach((name) => (new Image().src = file(name))), 1500);
    return () => clearTimeout(timer);
  }, []);

  // An open app has to close onto a level, resting icon.
  useEffect(() => {
    if (!paused) return;
    setActive(null);
    px.set(0);
    py.set(0);
  }, [paused, px, py]);

  return (
    <div
      className="cluster-home"
      data-paused={paused}
      onPointerMove={(e) => {
        if (reduced || paused || e.pointerType !== 'mouse') return;
        px.set((e.clientX / window.innerWidth) * 2 - 1);
        py.set((e.clientY / window.innerHeight) * 2 - 1);
      }}
    >
      <section className="cluster-first">
        <motion.div className="cluster" style={{ rotateX, rotateY }}>
          {APPS.map((app, i) => {
            const isActive = app.slug === active;
            const push = activeIndex < 0 || isActive ? 0 : i < activeIndex ? -1 : 1;
            return (
              <motion.button
                key={app.slug}
                className="cluster-icon"
                data-home-icon={app.slug}
                aria-label={`Open ${app.name}, ${app.kind}`}
                initial={reduced ? false : { y: 260, x: `${(1.5 - i) * 80}%`, rotate: 0, opacity: 0 }}
                animate={{
                  x: `${push * 22}%`,
                  y: isActive ? '-6%' : '0%',
                  rotate: isActive ? 0 : app.tilt,
                  scale: isActive ? 1.14 : 1,
                  opacity: 1,
                }}
                transition={SPRING}
                style={{ zIndex: stack.indexOf(app.slug) }}
                onHoverStart={() => !paused && setActive(app.slug)}
                onHoverEnd={() => setActive(null)}
                onFocus={(e) => e.currentTarget.matches(':focus-visible') && setActive(app.slug)}
                onBlur={() => setActive(null)}
                onPointerDown={() => (dragged.current = false)}
                onClick={() => !dragged.current && onOpen(app.slug)}
              >
                <motion.span
                  className="cluster-drag"
                  drag
                  dragSnapToOrigin
                  dragElastic={0.7}
                  dragTransition={{ bounceStiffness: 320, bounceDamping: 14 }}
                  onDragStart={() => (dragged.current = true)}
                >
                  <img
                    src={app.icon}
                    alt=""
                    draggable={false}
                    style={{ animationDelay: `${i * -1.7}s`, animationDuration: `${6 + i}s` }}
                  />
                </motion.span>
              </motion.button>
            );
          })}
        </motion.div>

        <p className="cluster-caption" aria-live="polite">
          <motion.span
            key={active ?? 'idle'}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.16 }}
          >
            {activeApp ? `${activeApp.name}. ${activeApp.headline}` : 'Four apps on the App Store. Open one.'}
          </motion.span>
        </p>

        <h1>Egemen Günel</h1>
        <p className="cluster-line">Designed and engineered for iPhone.</p>
        <ContactLinks />
      </section>
      <Experience />
    </div>
  );
}
