import { startTransition, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { animate, useMotionValue, useReducedMotion } from 'framer-motion';
import { AppPage } from './AppPage';
import type { AppSlug, LabApp } from './apps';
import { Settled } from './media';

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
  // Anything not laid out measures as a point in the top left corner.
  if (!icon?.offsetWidth) return { cx: window.innerWidth / 2, cy: window.innerHeight / 2, size: 80, angle: 0 };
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

const nextIcon = (slug: AppSlug) => document.querySelector<HTMLElement>(`[data-next-icon="${slug}"]`);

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

/** One opening of an app. Opening the same app again later is a new visit. */
export interface Visit {
  id: number;
  app: LabApp;
  /** Opened over another app, so it grows out of the icon at the end of that page. */
  fromNext: boolean;
}

interface AppWorldProps {
  visit: Visit;
  /** Covered means another app was opened over this one. */
  phase: 'open' | 'covered' | 'closing';
  /** The newest visit. Only that one moves the home page. */
  leads: boolean;
  onClose: () => void;
  onNext: (slug: AppSlug) => void;
  /** Closed or fully covered, so it can be unmounted. */
  onGone: (id: number) => void;
}

/**
 * The opened app, moving the way iOS moves one. The page is a live miniature of
 * itself that scales with the window and stays sharp. The icon shows only for
 * the first and last few frames. The home page behind shrinks, dims and blurs.
 */
export function AppWorld({ visit, phase, leads, onClose, onNext, onGone }: AppWorldProps) {
  const { id, app, fromNext } = visit;
  const reduced = useReducedMotion();
  // 0 is the icon and 1 is full screen, for the size, the position and the home page.
  const size = useMotionValue(0);
  const place = useMotionValue(0);
  const away = useMotionValue(fromNext ? 1 : 0);
  const pose = useRef<Pose | null>(null);
  const closing = useRef(false);
  const leading = useRef(leads);
  leading.current = leads;
  const root = useRef<HTMLDivElement>(null);
  const scrim = useRef<HTMLDivElement>(null);
  const shell = useRef<HTMLDivElement>(null);
  const page = useRef<HTMLDivElement>(null);
  const art = useRef<HTMLImageElement>(null);
  const turn = useRef<HTMLDivElement>(null);
  const under = useRef<HTMLImageElement>(null);
  const { world } = app;
  const [landed, setLanded] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);
  const settled = landed && phase === 'open';

  // While it moves, an app is a layer over the part of the home page in view, with its own
  // scrolling. It is not position: fixed, because Safari paints flat strips behind its bars for that.
  useLayoutEffect(() => {
    root.current!.style.top = scrim.current!.style.top = `${window.scrollY}px`;
  }, []);

  // Once it lands it becomes the document, so iOS Safari runs it under its bars.
  // Runs before the pose is read below, so both see the page in the same place.
  useLayoutEffect(() => {
    const world = root.current;
    const inner = scroller.current;
    const home = document.querySelector<HTMLElement>('.lh main');
    if (!settled || !world || !inner || !home) return;
    const html = document.documentElement;
    const homeY = window.scrollY;
    const y = inner.scrollTop;
    Object.assign(home.style, { position: 'absolute', inset: '0 0 auto', height: '0', overflow: 'hidden', visibility: 'hidden' });
    html.style.overflow = '';
    world.dataset.flow = world.style.top = '';
    window.scrollTo(0, y);
    return () => {
      const at = window.scrollY;
      delete world.dataset.flow;
      inner.scrollTop = at;
      Object.assign(home.style, { position: '', inset: '', height: '', overflow: '', visibility: '' });
      html.style.overflow = 'hidden';
      world.style.top = `${homeY}px`;
      window.scrollTo(0, homeY);
    };
  }, [settled]);

  useLayoutEffect(() => {
    const home = document.querySelector<HTMLElement>('.lh main');

    const paint = () => {
      if (!root.current || !scrim.current || !shell.current || !page.current || !art.current || !turn.current || !under.current) return;
      const t = size.get();
      const q = place.get();
      const h = away.get();

      if (reduced) {
        root.current.style.opacity = String(t);
        art.current.style.visibility = under.current.style.visibility = 'hidden';
        return;
      }

      if (home && leading.current) {
        const still = h === 0 || (t === 1 && h === 1);
        home.style.transformOrigin = `50% ${window.scrollY + window.innerHeight / 2}px`;
        home.style.transform = still ? '' : `scale(${mix(1, 0.94, h)})`;
        home.style.filter = still ? '' : `blur(${h * 14}px)`;
      }
      scrim.current.style.opacity = String((fromNext && !closing.current ? t : h) * 0.3);

      // Closing follows the live icon, which may still be settling.
      if (closing.current) pose.current = poseOf(homeIcon(app.slug));
      const from = (pose.current ??= poseOf(fromNext ? nextIcon(app.slug) : homeIcon(app.slug)));
      const W = window.innerWidth;
      const H = root.current.offsetHeight;
      const full = t === 1 && q === 1;
      // On a wide screen the width leads, so the page keeps its proportions and its sides.
      const w = mix(from.size, W, W > H ? 1 - (1 - t) ** 1.35 : t);
      const tall = mix(from.size, H, t);
      const cx = mix(from.cx, W / 2, q);
      const cy = mix(from.cy, H / 2, q);

      // Landed: the real icon is in exactly this spot, so hand over to it.
      const landed = closing.current && t === 0 && q === 0;
      // Opacity, because the parts inside set their own visibility and would stay behind.
      root.current.style.opacity = landed ? '0' : '';
      const icon = homeIcon(app.slug);
      if (icon) icon.style.opacity = landed ? '' : '0';

      const radius = Math.min(Math.min(w, tall) * 0.26, 72) * (1 - ramp(t, 0.94, 1));
      const toward = Math.max(-1, Math.min(1, (from.cy - H / 2) / (H * 0.2)));
      const pinch = toward * 0.1 * (Math.min(w, tall) / w) * 4 * t * (1 - t);
      const s = shell.current.style;
      s.clipPath = full ? 'none' : `path("${outline(cx, cy, w, tall, radius, pinch)}")`;
      const turned = turn.current.style;
      turned.transformOrigin = `${cx}px ${cy}px`;
      turned.transform = full ? 'none' : `rotate(${from.angle * (1 - ramp(t, 0, 0.35))}deg)`;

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

      // A copy of the icon lies under the window and casts the icon's own shadow. It is
      // outside the clip and tilts with the window, so nothing changes at the swap.
      const u = under.current.style;
      u.width = u.height = a.width;
      u.transform = a.transform;
      u.opacity = String(1 - ramp(t, 0.06, 0.3));
      u.visibility = t > 0.3 ? 'hidden' : 'visible';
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
      if (home && leading.current) home.style.transform = home.style.filter = '';
      homeIcon(app.slug)?.style.removeProperty('opacity');
    };
  }, [app.slug, fromNext, size, place, away, reduced]);

  useEffect(() => {
    closing.current = phase === 'closing';
    const to = closing.current ? 0 : 1;
    const springs = closing.current ? CLOSE : OPEN;
    const fade = { duration: 0.2 };
    const run = [
      animate(size, to, reduced ? fade : springs.size),
      animate(place, to, reduced ? fade : springs.place),
      animate(away, to, reduced ? fade : springs.home),
    ];
    let live = true;
    let timer = 0;
    if (phase === 'closing') Promise.all(run).then(() => live && onGone(id));
    // The rest of the page arrives once nothing is moving, in slices that never block a frame.
    if (phase === 'open') Promise.all(run).then(() => live && startTransition(() => setLanded(true)));
    // A covered app finishes opening underneath, then goes once it is out of sight.
    if (phase === 'covered') timer = window.setTimeout(() => onGone(id), 700);
    return () => {
      live = false;
      clearTimeout(timer);
      run.forEach((controls) => controls.stop());
    };
  }, [id, phase, onGone, size, place, away, reduced]);

  useEffect(() => {
    if (phase !== 'open') return;
    root.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase, onClose]);

  return (
    <>
      <div className="world-scrim" ref={scrim} style={{ zIndex: 50 + id }} />
      <div
        ref={root}
        className="world"
        role="dialog"
        aria-label={app.name}
        tabIndex={-1}
        style={{ zIndex: 50 + id, color: world.ink, pointerEvents: phase === 'open' ? 'auto' : 'none' }}
      >
        <div className="world-turn" ref={turn}>
          <img ref={under} className="world-art world-under" src={app.icon} alt="" />
          <div className="world-window" ref={shell}>
            <div className="world-page" ref={page} style={{ background: world.base }}>
              <div ref={scroller} className="world-content" data-page={app.slug}>
                <div className="world-sky" style={{ background: world.bg }} />
                <Settled.Provider value={settled}>
                  <AppPage app={app} full={landed} onNext={onNext} />
                </Settled.Provider>
              </div>
            </div>
            <img ref={art} className="world-art" src={app.icon} alt="" />
          </div>
        </div>
      </div>
    </>
  );
}
