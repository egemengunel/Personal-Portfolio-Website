import { useEffect, useLayoutEffect, useRef, type MutableRefObject } from 'react';
import { Link } from 'react-router-dom';
import { animate, useMotionValue, usePresence, useReducedMotion } from 'framer-motion';
import { HiXMark } from 'react-icons/hi2';
import { APPS, type AppSlug, type LabApp } from './apps';

/** A spring with no bounce. A higher speed settles sooner. */
const spring = (speed: number) =>
  ({ type: 'spring', stiffness: speed * speed, damping: 2 * speed, restDelta: 0.001 }) as const;

// Fitted to a 60 fps screen recording of iOS opening and closing an app.
const OPEN = { size: spring(23), place: spring(23), home: spring(15) };
// Closing, the window shrinks faster than it travels, and the home screen recovers last.
const CLOSE = { size: spring(25), place: spring(19), home: spring(11) };

/** Where an icon sits on screen, with its tilt, read off the live element. */
interface Pose {
  cx: number;
  cy: number;
  size: number;
  angle: number;
}

function poseOf(icon: HTMLElement | null): Pose {
  if (!icon) return { cx: window.innerWidth / 2, cy: window.innerHeight / 2, size: 80, angle: 0 };
  const r = icon.getBoundingClientRect();
  // Every ancestor can tilt or scale it, so multiply the transforms up the tree.
  let m = new DOMMatrix();
  for (let el: HTMLElement | null = icon; el && el !== document.body; el = el.parentElement) {
    const t = getComputedStyle(el).transform;
    if (t !== 'none') m = new DOMMatrix(t).multiply(m);
  }
  return {
    cx: r.left + r.width / 2,
    cy: r.top + r.height / 2,
    size: icon.offsetWidth * Math.hypot(m.a, m.b),
    angle: (Math.atan2(m.b, m.a) * 180) / Math.PI,
  };
}

const homeIcon = (slug: AppSlug) => document.querySelector<HTMLElement>(`[data-home-icon="${slug}"] img`);

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
/** 0 before `from`, 1 after `to`. */
const ramp = (p: number, from: number, to: number) => Math.min(1, Math.max(0, (p - from) / (to - from)));

/**
 * The window outline: a rounded rectangle, w by h around its own center, whose
 * top or bottom edge can be narrower. iOS pinches the end nearest the icon.
 */
function outline(cx: number, cy: number, w: number, h: number, radius: number, pinch: number) {
  const top = (w / 2) * (1 - Math.max(0, -pinch));
  const bottom = (w / 2) * (1 - Math.max(0, pinch));
  const y0 = cy - h / 2;
  const y1 = cy + h / 2;
  const r = Math.min(radius, h / 2, top, bottom);
  const k = r * 0.45;
  // Half the width at a given height, so the corners start on the slanted sides.
  const at = (y: number) => mix(top, bottom, (y - y0) / h);
  const a = at(y0 + r);
  const b = at(y1 - r);
  return (
    `M${cx - top + r} ${y0}H${cx + top - r}` +
    `C${cx + top - k} ${y0} ${cx + a} ${y0 + k} ${cx + a} ${y0 + r}L${cx + b} ${y1 - r}` +
    `C${cx + b} ${y1 - k} ${cx + bottom - k} ${y1} ${cx + bottom - r} ${y1}H${cx - bottom + r}` +
    `C${cx - bottom + k} ${y1} ${cx - b} ${y1 - k} ${cx - b} ${y1 - r}L${cx - a} ${y0 + r}` +
    `C${cx - a} ${y0 + k} ${cx - top + k} ${y0} ${cx - top + r} ${y0}Z`
  );
}

interface AppWorldProps {
  app: LabApp;
  /** The icon that was tapped, on the home page or in the dock. */
  origin: HTMLElement | null;
  /** Which app is open right now. Tells a closing app whether another replaced it. */
  current: MutableRefObject<AppSlug | null>;
  onOpen: (slug: AppSlug, origin: HTMLElement) => void;
  onClose: () => void;
}

/**
 * The opened app, moving the way iOS moves one. The page is a live miniature of
 * itself that scales with the window and stays sharp. The icon shows only for
 * the first and last few frames. The home page behind shrinks, dims and blurs.
 */
export function AppWorld({ app, origin, current, onOpen, onClose }: AppWorldProps) {
  const reduced = useReducedMotion();
  const [isPresent, safeToRemove] = usePresence();
  // 0 is the icon and 1 is full screen, for the size, the position and the home page.
  const size = useMotionValue(0);
  const place = useMotionValue(0);
  const away = useMotionValue(0);
  const pose = useRef<Pose | null>(null);
  const closing = useRef(false);
  const root = useRef<HTMLDivElement>(null);
  const scrim = useRef<HTMLDivElement>(null);
  const shell = useRef<HTMLDivElement>(null);
  const page = useRef<HTMLDivElement>(null);
  const art = useRef<HTMLImageElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const { world } = app;

  useLayoutEffect(() => {
    const home = document.querySelector<HTMLElement>('.lh main');
    // With two worlds on screen, only the newest one moves the home page.
    const leads = () => !current.current || current.current === app.slug;

    const paint = () => {
      if (!root.current || !scrim.current || !shell.current || !page.current || !art.current) return;
      const t = size.get();
      const q = place.get();
      const h = away.get();

      if (reduced) {
        root.current.style.opacity = String(t);
        art.current.style.visibility = 'hidden';
        return;
      }

      if (home && leads()) {
        const still = h === 0 || (t === 1 && h === 1);
        home.style.transformOrigin = `50% ${window.scrollY + window.innerHeight / 2}px`;
        home.style.transform = still ? '' : `scale(${mix(1, 0.94, h)})`;
        home.style.filter = still ? '' : `blur(${h * 14}px)`;
      }
      scrim.current.style.opacity = String(h * 0.3);

      // Closing follows the live icon, which may still be settling.
      if (closing.current) pose.current = poseOf(homeIcon(app.slug));
      const from = (pose.current ??= poseOf(origin ?? homeIcon(app.slug)));
      const W = window.innerWidth;
      const H = window.innerHeight;
      const full = t === 1 && q === 1;
      // On a wide screen the width leads, so the page keeps its proportions and its sides.
      const w = mix(from.size, W, W > H ? 1 - (1 - t) ** 1.35 : t);
      const tall = mix(from.size, H, t);
      const cx = mix(from.cx, W / 2, q);
      const cy = mix(from.cy, H / 2, q);

      // Landed: the real icon is in exactly this spot, so hand over to it.
      const landed = closing.current && t === 0 && q === 0;
      root.current.style.visibility = landed ? 'hidden' : 'visible';
      const icon = homeIcon(app.slug);
      if (icon) icon.style.opacity = landed ? '' : '0';

      const radius = Math.min(Math.min(w, tall) * 0.26, 72) * (1 - ramp(t, 0.94, 1));
      const toward = Math.max(-1, Math.min(1, (from.cy - H / 2) / (H * 0.2)));
      const pinch = toward * 0.1 * (Math.min(w, tall) / w) * 4 * t * (1 - t);
      const s = shell.current.style;
      s.clipPath = full ? 'none' : `path("${outline(cx, cy, w, tall, radius, pinch)}")`;
      s.transformOrigin = `${cx}px ${cy}px`;
      s.transform = full ? 'none' : `rotate(${from.angle * (1 - ramp(t, 0, 0.35))}deg)`;

      // The whole page, scaled to cover the window and pinned to its top edge.
      const scale = Math.max(w / W, tall / H);
      page.current.style.transform = full
        ? 'none'
        : `translate(${cx - (W * scale) / 2}px, ${cy - tall / 2}px) scale(${scale})`;
      page.current.style.opacity = String(ramp(t, 0.01, 0.06));

      const a = art.current.style;
      a.width = a.height = `${from.size}px`;
      a.transform = `translate(${cx - w / 2}px, ${cy - tall / 2}px) scale(${w / from.size}, ${tall / from.size})`;
      a.opacity = String(1 - ramp(t, 0.04, 0.15));
      a.visibility = t > 0.15 ? 'hidden' : 'visible';

      // Wear the icon's own shadow near the icon, so nothing pops at the swap.
      const shade = 1 - ramp(t, 0, 0.2);
      root.current.style.filter =
        shade === 0
          ? ''
          : `drop-shadow(0 1px 2px rgb(27 27 31 / ${0.15 * shade})) drop-shadow(0 12px 14px rgb(27 27 31 / ${0.2 * shade}))`;
    };

    // Three springs tick in each frame. Draw once, after all of them.
    let queued = false;
    const schedule = () => {
      if (queued) return;
      queued = true;
      queueMicrotask(() => {
        queued = false;
        paint();
      });
    };
    paint();
    const stops = [size, place, away].map((value) => value.on('change', schedule));
    return () => {
      stops.forEach((stop) => stop());
      if (home && leads()) home.style.transform = home.style.filter = '';
      homeIcon(app.slug)?.style.removeProperty('opacity');
    };
  }, [app.slug, origin, current, size, place, away, reduced]);

  useEffect(() => {
    if (!isPresent && current.current) {
      // Another app is opening on top. Hold still until it covers this one.
      const timer = setTimeout(() => safeToRemove?.(), 700);
      return () => clearTimeout(timer);
    }
    closing.current = !isPresent;
    const to = isPresent ? 1 : 0;
    const springs = isPresent ? OPEN : CLOSE;
    const fade = { duration: 0.2 };
    const run = [
      animate(size, to, reduced ? fade : springs.size),
      animate(place, to, reduced ? fade : springs.place),
      animate(away, to, reduced ? fade : springs.home),
    ];
    let live = true;
    Promise.all(run).then(() => live && !isPresent && safeToRemove?.());
    return () => {
      live = false;
      run.forEach((controls) => controls.stop());
    };
  }, [isPresent, safeToRemove, current, size, place, away, reduced]);

  useEffect(() => {
    if (!isPresent) return;
    close.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isPresent, onClose]);

  return (
    <>
      <div className="world-scrim" ref={scrim} />
      <div
        ref={root}
        className="world"
        role="dialog"
        aria-modal="true"
        aria-label={app.name}
        style={{ color: world.ink, pointerEvents: isPresent ? 'auto' : 'none' }}
      >
        <div className="world-window" ref={shell}>
          <div className="world-page" ref={page} style={{ background: world.bg }}>
            <div className="world-content">
              <section className="world-first">
                <div className="world-copy">
                  <p className="world-name">
                    <img src={app.icon} alt="" />
                    <span>
                      {app.name}
                      <small style={{ color: world.soft }}>{app.kind}</small>
                    </span>
                  </p>
                  <h1>{app.decision}</h1>
                  <p className="world-body" style={{ color: world.soft }}>
                    {app.body}
                  </p>
                  <div className="world-actions">
                    {app.caseStudy && (
                      <Link
                        to={app.caseStudy}
                        className="pill"
                        style={{ background: world.button, color: world.onButton }}
                      >
                        Read the case study
                      </Link>
                    )}
                    <a
                      href={app.appStore}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pill"
                      style={
                        app.caseStudy
                          ? { boxShadow: `inset 0 0 0 1.5px ${world.ink}` }
                          : { background: world.button, color: world.onButton }
                      }
                    >
                      App Store
                    </a>
                    {!app.caseStudy && <span style={{ color: world.soft }}>Case study coming</span>}
                  </div>
                </div>

                <div className="world-panels" tabIndex={0} aria-label={`${app.name} screens`}>
                  {app.panels.map((src, i) => (
                    <img
                      key={src}
                      src={src}
                      alt={`${app.name} App Store screen ${i + 1}`}
                      draggable={false}
                    />
                  ))}
                </div>
              </section>

              <section className="world-latest">
                <h2>New in {app.version}</h2>
                <div>
                  <p>{app.latest}</p>
                  <dl>
                    {app.facts.map(([label, value]) => (
                      <div key={label}>
                        <dt style={{ color: world.soft }}>{label}</dt>
                        <dd>{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </section>
            </div>

            <nav className="dock" aria-label="Apps">
              {APPS.map((other) => (
                <button
                  key={other.slug}
                  aria-label={`Open ${other.name}`}
                  aria-current={other.slug === app.slug}
                  onClick={(e) =>
                    other.slug !== app.slug && onOpen(other.slug, e.currentTarget.querySelector('img')!)
                  }
                >
                  <img src={other.icon} alt="" />
                </button>
              ))}
              <span className="dock-rule" />
              <button ref={close} className="dock-close" onClick={onClose} aria-label="Close">
                <HiXMark />
              </button>
            </nav>
          </div>
          <img ref={art} className="world-art" src={app.icon} alt="" />
        </div>
      </div>
    </>
  );
}
