import { startTransition, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { useReducedMotion } from 'framer-motion';
import { AppPage } from './AppPage';
import type { AppSlug, LabApp } from './apps';
import { Settled } from './media';
import { done, elapsed, grown, homePage, play, sample, shrunk, spring, windowAt, type Pose, type Spring, type State } from './motion';

// Fitted to a 60 fps screen recording of iOS opening and closing an app.
const OPEN = { size: 23, place: 23, home: 15 };
// Closing, the window shrinks faster than it travels, and the home screen recovers last.
const CLOSE = { size: 25, place: 19, home: 11 };

/** How dark the home page gets behind an app. */
const SCRIM = 0.3;

/** How much larger than its resting size the moving icon is drawn. Its file is about this large on a phone. */
const ART_DETAIL = 1.6;

const PHONE = '(max-width: 600px) and (orientation: portrait)';
/** The same as --pad in home.css. */
const PHONE_PAD = 132;

/** Read off the live icon. */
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

/** Where an icon comes to rest, even while it is still on its way there. */
function restOf(slug: AppSlug, tilt: number): Pose {
  const button = document.querySelector<HTMLElement>(`[data-home-icon="${slug}"]`)!;
  let x = button.offsetWidth / 2;
  let y = button.offsetHeight / 2;
  for (let el: HTMLElement | null = button; el; el = el.offsetParent as HTMLElement | null) {
    x += el.offsetLeft;
    y += el.offsetTop;
  }
  return { cx: x - window.scrollX, cy: y - window.scrollY, size: button.offsetWidth, angle: tilt };
}

/** How far down each app was read, by its place in the browser's history. */
const readTo = new Map<string, number>();

/** One opening of an app. Opening the same app again later is a new visit. */
export interface Visit {
  id: number;
  /** Later openings lie above earlier ones. */
  order: number;
  app: LabApp;
  /** Opened over another app, so it grows out of the icon at the end of that page. */
  fromNext: boolean;
  /** Already open when it appears: a link straight to it, or the way back to it. */
  instant: boolean;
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
  /** Changes with every press on its icon, when it is about to open. 0 if another one was pressed. */
  pressed: number;
  /** The place in the browser's history that is on screen. */
  entry: string;
  onClose: () => void;
  onNext: (slug: AppSlug) => void;
  /** Closed or fully covered, so it can go back to waiting. */
  onGone: (id: number) => void;
}

/**
 * The opened app, moving the way iOS moves one. The page is a live miniature of
 * itself that scales with the window and stays sharp. The icon shows only for
 * the first and last few frames. The home page behind shrinks, dims and blurs.
 * The movement itself is in motion.ts.
 */
export function AppWorld({ visit, phase, leads, pressed, entry, onClose, onNext, onGone }: AppWorldProps) {
  const { id, order, app, fromNext, instant } = visit;
  const reduced = useReducedMotion();
  /** Where the window is: 0 is the icon and 1 is full screen, for the size and the position. */
  const at = useRef<{ size: State; place: State }>({ size: [0, 0], place: [0, 0] });
  /** What is moving it right now. */
  const moving = useRef<{ size: Spring; place: Spring; all: Animation[] } | null>(null);
  /** The icon it belongs to, as it lies on a home page that is not shrunk. */
  const pose = useRef<Pose | null>(null);
  const opened = useRef(0);
  const leading = useRef(leads);
  leading.current = leads;
  const root = useRef<HTMLDivElement>(null);
  const scrim = useRef<HTMLDivElement>(null);
  const turn = useRef<HTMLDivElement>(null);
  const first = useRef<HTMLDivElement>(null);
  const second = useRef<HTMLDivElement>(null);
  const page = useRef<HTMLDivElement>(null);
  const art = useRef<HTMLImageElement>(null);
  const under = useRef<HTMLImageElement>(null);
  const { world } = app;
  const scroller = useRef<HTMLDivElement>(null);
  // The rest of the page is added when its icon is pressed, so it can be scrolled from the first
  // moment. Four whole pages waiting behind their icons took more memory than an iPhone gives a tab.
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
    const [layer, shade] = [root.current!, scrim.current!];
    // Waiting apps are not drawn at all: four more screens would cost the phone in every frame.
    layer.style.visibility = phase === 'ready' ? 'hidden' : '';
    layer.style.opacity = '';
    if (phase === 'ready' || (phase === 'open' && instant)) {
      // A swipe can come in the middle of a movement, and ends it.
      moving.current?.all.forEach((animation) => animation.cancel());
      moving.current = null;
    }
    if (phase === 'ready') {
      pose.current = null;
      homeScroll.current = null;
      at.current = { size: [0, 0], place: [0, 0] };
      touching.current = false;
      scroller.current!.scrollTop = 0;
      layer.style.top = shade.style.top = '';
    }
    if (phase !== 'open') return;
    if (instant) {
      at.current = { size: [1, 0], place: [1, 0] };
      opened.current = performance.now();
      homePage.rest(1);
      setFull(true);
      setLandedIn(order);
      setFlowsIn(order);
      return;
    }
    // Called back while it was still closing, it turns around where it is.
    const here = moving.current ? moving.current.size.at(elapsed(moving.current.all[0])) : at.current.size;
    if (here[0] !== 0) return;
    opened.current = performance.now();
    pose.current = null;
    layer.style.top = shade.style.top = `${window.scrollY}px`;
  }, [phase, order, instant]);

  // With a finger on its icon it is drawn, too faint to see, so it is there when it opens.
  useEffect(() => {
    if (!pressed || phase !== 'ready') return;
    const { style } = root.current!;
    style.visibility = '';
    style.opacity = '.002';
    startTransition(() => setFull(true));
    const timer = window.setTimeout(() => {
      style.visibility = 'hidden';
      style.opacity = '';
    }, 1000);
    return () => clearTimeout(timer);
  }, [pressed, phase === 'ready']);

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
    const place = entry;
    Object.assign(home.style, { position: 'absolute', inset: '0 0 auto', height: '0', overflow: 'hidden', visibility: 'hidden' });
    html.style.overflow = '';
    world.dataset.flow = world.style.top = '';
    window.scrollTo(0, instant ? readTo.get(place) ?? 0 : y);
    return () => {
      const at = window.scrollY;
      readTo.set(place, at);
      homePage.y = null;
      delete world.dataset.flow;
      inner.scrollTop = at;
      Object.assign(home.style, { position: '', inset: '', height: '', overflow: '', visibility: '' });
      html.style.overflow = 'hidden';
      world.style.top = scrim.current!.style.top = `${homeY}px`;
      window.scrollTo(0, homeY);
      homeScroll.current = homeY;
    };
    // The entry is read once, when the app lands. By the time it leaves, the browser is elsewhere.
  }, [settled]);

  useLayoutEffect(() => {
    if (phase === 'ready') {
      if (!full) return;
      const timer = window.setTimeout(() => setFull(false), 700);
      return () => clearTimeout(timer);
    }
    // Covered, it finishes opening underneath, then goes once it is out of sight.
    if (phase === 'covered') {
      const timer = window.setTimeout(() => onGone(id), 700);
      return () => clearTimeout(timer);
    }

    const home = document.querySelector<HTMLElement>('.lh main')!;
    const icon = homeIcon(app.slug);
    const closing = phase === 'closing';
    const old = moving.current;
    const now = elapsed(old?.all[0]);
    const from = old ? { size: old.size.at(now), place: old.place.at(now) } : at.current;
    const land = () => {
      setLandedIn(order);
      // Opened before the rest was ready: it arrives now, in slices that never block a frame.
      startTransition(() => setFull(true));
    };
    // Already there: it started out open, or was called back before it began to close.
    if (!closing && !old && from.size[0] === 1) {
      land();
      return;
    }
    // Turned around midway, it has to land again before it becomes the document.
    if (closing) {
      setLandedIn(0);
      setFlowsIn(0);
    }

    const parts = [root, scrim, turn, first, second, page, art, under].map((part) => part.current!);
    const [layer, shade, turned, firstBox, secondBox, sheet, artwork, shadow] = parts;
    const to = closing ? 0 : 1;
    const speed = closing ? CLOSE : OPEN;
    const all: Animation[] = [];
    /** The icon and the shade over the home page, which can go on after the window is gone. */
    const late: Animation[] = [];
    const size = spring(from.size, to, speed.size);
    const place = spring(from.place, to, speed.place);
    const ms = Math.max(size.ms, place.ms);
    const behind = leads ? (fromNext && !closing ? null : homePage.move(home, to, reduced ? 40 : speed.home)) : null;
    // Closing, the icon stays until the home page is sharp again. Any earlier, and the real one
    // would take its place blurred.
    const tail = Math.max(ms, behind?.spring.ms ?? 0);
    const phone = matchMedia(PHONE).matches;

    if (reduced) {
      homePage.rest(to);
      all.push(play(layer, sample(ms, (t) => ({ opacity: size.at(t)[0] })), ms));
      artwork.style.visibility = shadow.style.visibility = 'hidden';
    } else {
      const screen = { width: layer.offsetWidth, height: layer.offsetHeight, pad: phone ? PHONE_PAD : 0 };
      const [away] = homePage.away;
      if (closing) {
        // The icons need a moment to settle behind an opening app. Until then, go by where they will be.
        const settled = performance.now() - opened.current > 1500;
        pose.current = settled ? grown(poseOf(icon), away) : restOf(app.slug, app.tilt);
      } else pose.current ??= grown(poseOf(fromNext ? nextIcon(app.slug) : icon), away);
      const target = pose.current;
      // Drawn larger than it rests, because it is stretched while it turns into the window.
      const base = Math.round(target.size * ART_DETAIL);
      for (const image of [artwork, shadow]) image.style.width = image.style.height = `${base}px`;
      // The icon still moves with the home page it sits on.
      const moment = (t: number) =>
        windowAt(size.at(t)[0], place.at(t)[0], shrunk(target, behind ? behind.spring.at(t)[0] : away), screen, base);
      const frames = sample(ms, moment);
      const each = (el: Element, part: keyof (typeof frames)[0]) => all.push(play(el, frames.map((f) => f[part]), ms));
      const icons = closing ? sample(tail, moment) : frames;
      const iconMs = closing ? tail : ms;
      each(turned, 'turn');
      each(firstBox, 'first');
      each(secondBox, 'second');
      each(sheet, 'page');
      late.push(play(artwork, icons.map((f) => f.art), iconMs), play(shadow, icons.map((f) => f.under), iconMs));
      if (phone) firstBox.style.borderRadius = secondBox.style.borderRadius = frames[0].corner.borderRadius;
      else [firstBox, secondBox].forEach((box) => each(box, 'corner'));
      if (icon) icon.style.opacity = '0';
    }
    const dim = behind?.spring ?? size;
    late.push(play(shade, sample(dim.ms, (t) => ({ opacity: dim.at(t)[0] * SCRIM })), dim.ms));
    const everything = [...all, ...late, ...(behind && !reduced ? [behind.animation] : [])];
    old?.all.forEach((animation) => animation.cancel());
    moving.current = { size, place, all: [...all, ...late] };

    // The first frame draws the whole page and can take several frames' time. A movement started
    // before it would skip its own beginning. One turned around midway must not wait.
    let live = true;
    let frame = 0;
    const start = () => everything.forEach((animation) => animation.play());
    if (!old) {
      everything.forEach((animation) => animation.pause());
      frame = requestAnimationFrame(() => (frame = requestAnimationFrame(start)));
    }
    // A page that was still gliding can carry the window along for a moment. Hold it in place,
    // but only until the app is back in its icon: from then on the visitor may scroll.
    const hold = () => {
      const y = homeScroll.current;
      if (y !== null && Math.abs(window.scrollY - y) > 0.5) window.scrollTo(0, y);
    };
    if (closing && leading.current) window.addEventListener('scroll', hold);

    const stop = () => {
      moving.current?.all.forEach((animation) => animation.cancel());
      moving.current = null;
      firstBox.style.borderRadius = secondBox.style.borderRadius = '';
      at.current = { size: [to, 0], place: [to, 0] };
    };
    done(all, ms).then(() => {
      if (!live) return;
      window.removeEventListener('scroll', hold);
      if (!closing) {
        stop();
        if (leading.current) homePage.rest(1);
        land();
        return;
      }
      done(late, tail - ms).then(() => {
        if (!live) return;
        // The real icon is in exactly this spot, so hand over to it.
        layer.style.visibility = 'hidden';
        icon?.style.removeProperty('opacity');
        stop();
        if (leading.current) homePage.rest(0);
        onGone(id);
      });
    });
    return () => {
      live = false;
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', hold);
      // The animations stay as they are: whatever comes next carries on from there.
    };
  }, [id, order, phase, app.slug, onGone, reduced, ...(phase === 'ready' ? [full] : [false])]);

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
        <img ref={under} className="world-art world-under" src={app.icon} alt="" />
        <div className="world-turn" ref={turn}>
          <div className="world-clip" ref={first}>
            <div className="world-clip" ref={second}>
              <div className="world-page" ref={page} style={{ background: world.base }}>
                <div ref={scroller} className="world-content" data-page={app.slug}>
                  <div className="world-sky" style={{ background: world.bg }} />
                  <Settled.Provider value={landed}>
                    <AppPage app={app} full={full} onNext={onNext} />
                  </Settled.Provider>
                </div>
              </div>
            </div>
          </div>
        </div>
        <img ref={art} className="world-art" src={app.icon} alt="" />
      </div>
    </>
  );
}
