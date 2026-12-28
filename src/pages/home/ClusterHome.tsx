import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { APPS, type AppSlug } from './apps';
import { homePage } from './AppWorld';
import { DRAWING, Sketch } from './Sketch';
import { ContactLinks, Experience, type HomeProps } from './shared';

/** Settles without swinging past its mark. */
const SETTLE = { type: 'spring', stiffness: 200, damping: 30 } as const;

/** The icons are drawn once per visit, not every time the home page comes back. */
let drawn = false;

/** Where the visitor left the home page when a case study replaced it. */
let leftAt = 0;

/**
 * The cover of the portfolio PDF, alive. The icons rest at their tilt,
 * can be picked up, and open on tap. The others slide aside for the one being pointed at.
 */
export function ClusterHome({ onOpen, onTouch, paused, stack }: HomeProps) {
  const [active, setActive] = useState<AppSlug | null>(null);
  const reduced = useReducedMotion();
  const dragged = useRef(false);

  const [sketching, setSketching] = useState(!drawn && !paused && !reduced);
  // Opening an app ends the drawing, because the app starts from the real icon.
  if (paused && sketching) setSketching(false);
  useEffect(() => {
    const timer = window.setTimeout(() => {
      drawn = true;
      setSketching(false);
    }, DRAWING);
    return () => clearTimeout(timer);
  }, []);

  // A case study scrolls the same document. Take the home page's own place back before an open
  // app reads it. The apps come after this in the page, so their effects run later.
  useLayoutEffect(() => {
    window.scrollTo(0, leftAt);
    return () => {
      leftAt = homePage.y ?? window.scrollY;
    };
  }, []);

  const activeIndex = APPS.findIndex((a) => a.slug === active);
  const activeApp = APPS[activeIndex];

  // Crossing the gap between two icons must not close it and open it again.
  const leaving = useRef(0);
  const point = (slug: AppSlug | null) => {
    clearTimeout(leaving.current);
    if (slug) setActive(slug);
    else leaving.current = window.setTimeout(() => setActive(null), 140);
  };
  useEffect(() => () => clearTimeout(leaving.current), []);

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateY = useSpring(useTransform(px, [-1, 1], [-5, 5]), { stiffness: 50, damping: 22 });
  const rotateX = useSpring(useTransform(py, [-1, 1], [4, -4]), { stiffness: 50, damping: 22 });

  // An open app has to close onto a level, resting icon. The icons only go back once the app
  // covers them: moving under the blur would make the browser redraw all of it in every frame.
  useEffect(() => {
    if (!paused) return;
    clearTimeout(leaving.current);
    const timer = window.setTimeout(() => {
      setActive(null);
      px.set(0);
      py.set(0);
    }, 450);
    return () => clearTimeout(timer);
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
            const drift = { animationDelay: `${i * -1.7}s`, animationDuration: `${16 + i}s` };
            const aside = activeIndex < 0 ? 0 : Math.sign(i - activeIndex);
            return (
              <motion.button
                key={app.slug}
                className="cluster-icon"
                data-home-icon={app.slug}
                aria-label={`Open ${app.name}, ${app.kind}`}
                initial={reduced ? false : { y: 260, x: `${(1.5 - i) * 80}%`, rotate: 0, opacity: 0 }}
                animate={{
                  x: `${aside * 30}%`,
                  y: 0,
                  rotate: app.tilt,
                  scale: isActive ? 1.07 : 1,
                  opacity: 1,
                }}
                transition={SETTLE}
                // Never changes while pointing: the icons part instead of passing through each other.
                style={{ zIndex: stack.indexOf(app.slug) }}
                onHoverStart={() => !paused && point(app.slug)}
                onHoverEnd={() => !paused && point(null)}
                onFocus={(e) => e.currentTarget.matches(':focus-visible') && point(app.slug)}
                onBlur={() => !paused && point(null)}
                onPointerDown={() => {
                  dragged.current = false;
                  onTouch(app.slug);
                }}
                onClick={() => !dragged.current && onOpen(app.slug)}
              >
                <motion.span
                  className={`cluster-drag${sketching ? ' is-sketch' : ''}`}
                  drag
                  dragSnapToOrigin
                  dragElastic={0.4}
                  dragTransition={{ bounceStiffness: 220, bounceDamping: 30 }}
                  style={{ '--i': i } as CSSProperties}
                  onDragStart={() => (dragged.current = true)}
                >
                  <img src={app.icon} alt="" draggable={false} style={drift} />
                  {sketching && <Sketch slug={app.slug} index={i} drift={drift} />}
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
        <p className="cluster-line">
          Product and design engineer, <span>from first sketch to App Store</span>
        </p>
        <ContactLinks />
      </section>
      <Experience />
    </div>
  );
}
