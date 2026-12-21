import { startTransition, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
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

const nextIcon = (slug: AppSlug) =>
  document.querySelector<HTMLElement>(`.world:not([aria-hidden='true']) [data-next-icon="${slug}"]`);

/**
 * How far away the home page is right now: 0 is home and 1 is behind an app. Shared, because a
 * second app can open while the first is still closing, and both depend on it.
 * `y` is where it was scrolled to while an app is the document, and null when it is the document itself.
 */
export const homePage: { away: number; y: number | null } = { away: 0, y: null };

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
  /** Later openings lie above earlier ones. */
  order: number;
  app: LabApp;
  /** Opened over another app, so it grows out of the icon at the end of that page. */
  fromNext: boolean;
}

interface AppWorldProps {
  visit: Visit;
  /**
   * Ready means drawn and waiting behind its icon, so opening it only has to move it.
   * Covered means another app was opened over this one.
   */
  phase: 'ready' | 'open' | 'covered' | 'closing';
  /** The newest visit. Only that one moves the home page. */
  leads: boolean;
  onClose: () => void;
  onNext: (slug: AppSlug) => void;
  /** Closed or fully covered, so it can go back to waiting. */
  onGone: (id: number) => void;
}

/**
 * The opened app, moving the way iOS moves one. The page is a live miniature of
 * itself that scales with the window and stays sharp. The icon shows only for
 * the first and last few frames. The home page behind shrinks, dims and blurs.
 */
export function AppWorld({ visit, phase, leads, onClose, onNext, onGone }: AppWorldProps) {
  const { id, order, app, fromNext } = visit;
  const reduced = useReducedMotion();
  // 0 is the icon and 1 is full screen, for the size, the position and the home page.
  const size = useMotionValue(0);
  const place = useMotionValue(0);
  const away = useMotionValue(fromNext ? 1 : 0);
  const pose = useRef<Pose | null>(null);
  const closing = useRef(false);
  /** The resting icon a closing app returns to, while that holds still. */
  const rest = useRef<Pose | null>(null);
  const opened = useRef(0);
  // Read once, not in every frame: asking for a size makes Safari lay the page out again.
  const height = useRef(0);
  const base = useRef(0);
  const waiting = useRef(phase === 'ready');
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
  const scroller = useRef<HTMLDivElement>(null);
  // The rest of the page is added while the app waits, so it can be scrolled from the first moment.
  const [full, setFull] = useState(false);
  // Both remember which opening they belong to, so a quick reopening never starts out as landed.
  const [landedIn, setLandedIn] = useState(0);
  const [flowsIn, setFlowsIn] = useState(0);
  const landed = phase === 'open' && landedIn === order;
  const settled = landed && flowsIn === order;
  const touching = useRef(false);
  /** Where the home page was scrolled to, while this closes. */
  const homeScroll = useRef<number | null>(null);
  const scrolled = useRef(0);

  // While it moves, an app is a layer over the part of the home page in view, with its own
  // scrolling. It is not position: fixed, because Safari paints flat strips behind its bars for that.
  useLayoutEffect(() => {
    waiting.current = phase === 'ready';
    if (phase === 'ready') {
      closing.current = false;
      pose.current = null;
      homeScroll.current = null;
      [size, place, away].forEach((value) => value.set(0));
      scroller.current!.scrollTop = 0;
      root.current!.style.top = scrim.current!.style.top = '';
    }
    if (phase !== 'open' || size.get() !== 0) return;
    opened.current = performance.now();
    // Another app may still be closing. Carry on from where the home page is.
    away.set(fromNext ? 1 : homePage.away);
    root.current!.style.top = scrim.current!.style.top = `${window.scrollY}px`;
  }, [phase, fromNext, size, place, away]);

  useLayoutEffect(() => {
    // Only as a layer is it as tall as the screen. Once it is the document, it is as long as the
    // page, and iOS reports a resize whenever the address bar folds away.
    const measure = () => {
      if (!root.current!.hasAttribute('data-flow')) height.current = root.current!.offsetHeight;
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [phase]);

  useEffect(() => {
    const el = scroller.current!;
    const down = () => (touching.current = true);
    const up = (e: TouchEvent) => (touching.current = e.touches.length > 0);
    const moved = () => (scrolled.current = performance.now());
    const passive = { passive: true };
    el.addEventListener('touchstart', down, passive);
    el.addEventListener('touchend', up, passive);
    el.addEventListener('touchcancel', up, passive);
    el.addEventListener('scroll', moved, passive);
    return () => {
      el.removeEventListener('touchstart', down);
      el.removeEventListener('touchend', up);
      el.removeEventListener('touchcancel', up);
      el.removeEventListener('scroll', moved);
    };
  }, []);

  // Becoming the document changes what scrolls, which would cut off a finger or a glide.
  // So it waits for a still moment. Until then the page scrolls inside its layer.
  useEffect(() => {
    if (!landed || settled) return;
    const still = () => !touching.current && performance.now() - scrolled.current > 160;
    const timer = window.setInterval(() => still() && flushSync(() => setFlowsIn(order)), 60);
    return () => clearInterval(timer);
  }, [landed, settled, order]);

  // Safari shows this color wherever it has not drawn the page yet, like under its folding bar.
  useLayoutEffect(() => {
    if (!landed) return;
    const behind = document.querySelector<HTMLElement>('.lh')!;
    behind.style.backgroundColor = world.base;
    return () => {
      behind.style.backgroundColor = '';
    };
  }, [landed, world.base]);

  // Once it lands it becomes the document, so iOS Safari runs it under its bars.
  // Runs before the pose is read below, so both see the page in the same place.
  useLayoutEffect(() => {
    const world = root.current;
    const inner = scroller.current;
    const home = document.querySelector<HTMLElement>('.lh main');
    if (!settled || !world || !inner || !home) return;
    const html = document.documentElement;
    const homeY = window.scrollY;
    homePage.y = homeY;
    const y = inner.scrollTop;
    Object.assign(home.style, { position: 'absolute', inset: '0 0 auto', height: '0', overflow: 'hidden', visibility: 'hidden' });
    html.style.overflow = '';
    world.dataset.flow = world.style.top = '';
    window.scrollTo(0, y);
    return () => {
      const at = window.scrollY;
      homePage.y = null;
      delete world.dataset.flow;
      inner.scrollTop = at;
      Object.assign(home.style, { position: '', inset: '', height: '', overflow: '', visibility: '' });
      html.style.overflow = 'hidden';
      world.style.top = scrim.current!.style.top = `${homeY}px`;
      window.scrollTo(0, homeY);
      homeScroll.current = homeY;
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
        root.current.style.opacity = waiting.current ? '0' : String(t);
        art.current.style.visibility = under.current.style.visibility = 'hidden';
        return;
      }

      // A page that was still gliding can carry the window along for a moment. Hold it in place.
      if (leading.current && closing.current && homeScroll.current !== null && Math.abs(window.scrollY - homeScroll.current) > 0.5)
        window.scrollTo(0, homeScroll.current);

      if (home && leading.current && !waiting.current) {
        homePage.away = h;
        const still = h === 0 || (t === 1 && h === 1);
        home.style.transformOrigin = `50% ${window.scrollY + window.innerHeight / 2}px`;
        home.style.transform = still ? '' : `scale(${mix(1, 0.94, h)})`;
        home.style.filter = still ? '' : `blur(${h * 14}px)`;
      }
      scrim.current.style.opacity = String((fromNext && !closing.current ? t : h) * 0.3);

      const W = window.innerWidth;
      const H = height.current;
      // Closing returns to the icon, which still moves with the home page it sits on.
      if (closing.current) {
        const still = rest.current;
        const s = mix(1, 0.94, homePage.away);
        pose.current = still
          ? {
              cx: W / 2 + (still.cx - W / 2) * s,
              cy: window.innerHeight / 2 + (still.cy - window.innerHeight / 2) * s,
              size: still.size * s,
              angle: still.angle,
            }
          : poseOf(homeIcon(app.slug));
      }
      const from = (pose.current ??= poseOf(fromNext && !waiting.current ? nextIcon(app.slug) : homeIcon(app.slug)));
      const full = t === 1 && q === 1;
      // On a wide screen the width leads, so the page keeps its proportions and its sides.
      const w = mix(from.size, W, W > H ? 1 - (1 - t) ** 1.35 : t);
      const tall = mix(from.size, H, t);
      const cx = mix(from.cx, W / 2, q);
      const cy = mix(from.cy, H / 2, q);

      // Landed: the real icon is in exactly this spot, so hand over to it.
      const landed = closing.current && t === 0 && q === 0;
      // Opacity, because the parts inside set their own visibility and would stay behind.
      // Waiting is not quite zero, or the browser would not keep it drawn.
      root.current.style.opacity = waiting.current ? '.002' : landed ? '0' : '';
      const icon = homeIcon(app.slug);
      if (icon && !waiting.current) icon.style.opacity = landed ? '' : '0';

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
      page.current.style.opacity = waiting.current ? '1' : String(ramp(t, 0.01, 0.06));

      // Both icons keep one size in the layout and only ever scale.
      const a = art.current.style;
      if (!base.current) {
        base.current = Math.round(from.size);
        for (const image of [art.current, under.current]) image.style.width = image.style.height = `${base.current}px`;
      }
      a.transform = `translate(${cx - w / 2}px, ${cy - tall / 2}px) scale(${w / base.current}, ${tall / base.current})`;
      a.opacity = String(1 - ramp(t, 0.04, 0.15));
      a.visibility = t > 0.15 ? 'hidden' : 'visible';

      // A copy of the icon lies under the window and casts the icon's own shadow. It is
      // outside the clip and tilts with the window, so nothing changes at the swap.
      const u = under.current.style;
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
      if (!waiting.current) homeIcon(app.slug)?.style.removeProperty('opacity');
    };
  }, [app.slug, fromNext, phase === 'ready', size, place, away, reduced]);

  useEffect(() => {
    if (phase === 'ready') {
      if (full) return;
      const timer = window.setTimeout(() => startTransition(() => setFull(true)), 700);
      return () => clearTimeout(timer);
    }
    closing.current = phase === 'closing';
    rest.current = null;
    // Turned around midway, it has to land again before it becomes the document.
    if (closing.current) {
      setLandedIn(0);
      setFlowsIn(0);
    }
    // The icons need a moment to settle behind an opening app. Until then, follow the live one.
    const home = document.querySelector<HTMLElement>('.lh main');
    if (closing.current && home && performance.now() - opened.current > 1500) {
      const moved = home.style.transform;
      home.style.transform = '';
      rest.current = poseOf(homeIcon(app.slug));
      home.style.transform = moved;
    }
    const to = closing.current ? 0 : 1;
    const springs = closing.current ? CLOSE : OPEN;
    const fade = { duration: 0.2 };
    let run: ReturnType<typeof animate>[] = [];
    let live = true;
    let timer = 0;
    let frame = 0;
    const go = () => {
      run = [
        animate(size, to, reduced ? fade : springs.size),
        animate(place, to, reduced ? fade : springs.place),
        animate(away, to, reduced ? fade : springs.home),
      ];
      if (phase === 'closing') Promise.all(run).then(() => live && onGone(id));
      if (phase === 'open')
        Promise.all(run).then(() => {
          if (!live) return;
          setLandedIn(order);
          // Opened before the rest was ready: it arrives now, in slices that never block a frame.
          startTransition(() => setFull(true));
        });
    };
    // The first frame draws the whole page and can take several frames' time. A spring started
    // before it would skip its own beginning. One turned around midway must keep its speed.
    if (size.get() === 0 || size.get() === 1) frame = requestAnimationFrame(() => (frame = requestAnimationFrame(go)));
    else go();
    // A covered app finishes opening underneath, then goes once it is out of sight.
    if (phase === 'covered') timer = window.setTimeout(() => onGone(id), 700);
    return () => {
      live = false;
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      run.forEach((controls) => controls.stop());
    };
  }, [id, order, phase, app.slug, onGone, size, place, away, reduced]);

  useEffect(() => {
    if (phase !== 'open') return;
    root.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase, onClose]);

  return (
    <>
      <div className="world-scrim" ref={scrim} style={{ zIndex: 50 + order }} />
      <div
        ref={root}
        className="world"
        role="dialog"
        aria-label={app.name}
        tabIndex={-1}
        aria-hidden={phase === 'ready'}
        {...(phase === 'ready' ? { inert: '' } : {})}
        style={{ zIndex: 50 + order, color: world.ink, pointerEvents: phase === 'open' ? 'auto' : 'none' }}
      >
        <div className="world-turn" ref={turn}>
          <img ref={under} className="world-art world-under" src={app.icon} alt="" />
          <div className="world-window" ref={shell}>
            <div className="world-page" ref={page} style={{ background: world.base }}>
              <div ref={scroller} className="world-content" data-page={app.slug}>
                <div className="world-sky" style={{ background: world.bg }} />
                <Settled.Provider value={landed}>
                  <AppPage app={app} full={full} onNext={onNext} />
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
