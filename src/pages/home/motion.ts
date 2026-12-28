/**
 * How an app opens and closes. The whole movement is worked out before it starts and handed to
 * the browser as keyframes of transforms, opacity and blur. Those play outside the page's own
 * thread, the way iOS plays its animations, so nothing the page does meanwhile costs a frame.
 * Anything else, a clip-path for example, would have to be drawn by the page in every frame.
 */

/** Where an icon sits on screen, with its tilt. */
export interface Pose {
  cx: number;
  cy: number;
  size: number;
  angle: number;
}

/** A value and how fast it changes, per second. */
export type State = [value: number, speed: number];

/** A spring with no bounce that starts at any value and speed. A higher `stiff` settles sooner. */
export interface Spring {
  at: (ms: number) => State;
  ms: number;
}

const FRAME = 1000 / 60;

export function spring([from, speed]: State, to: number, stiff: number): Spring {
  const a = from - to;
  const b = speed + stiff * a;
  const at = (ms: number): State => {
    const s = ms / 1000;
    const fade = Math.exp(-stiff * s);
    return [to + (a + b * s) * fade, (b - stiff * (a + b * s)) * fade];
  };
  let ms = 0;
  // Ends when what is left is less than a pixel. The rest of the tail would only delay landing.
  while (ms < 1400 && Math.abs(at(ms)[0] - to) > 0.002) ms += FRAME;
  return { at: (t) => (t >= ms ? [to, 0] : at(t)), ms };
}

export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
/** 0 before `from`, 1 after `to`. */
export const ramp = (p: number, from: number, to: number) => Math.min(1, Math.max(0, (p - from) / (to - from)));

/** One keyframe for every 60th of a second. */
export function sample<T>(ms: number, frame: (ms: number) => T): T[] {
  const count = Math.max(1, Math.ceil(ms / FRAME));
  return Array.from({ length: count + 1 }, (_, i) => frame((i / count) * ms));
}

/** Plays keyframes and keeps the last one until it is cancelled. */
export const play = (el: Element, frames: Keyframe[], ms: number) =>
  el.animate(frames, { duration: Math.max(ms, 1), fill: 'both', easing: 'linear' });

export const elapsed = (animation?: Animation) => Number(animation?.currentTime ?? 0);

/** Resolves when all of them are done, or a little later if the browser never says so. */
export function done(animations: Animation[], ms: number) {
  let timer = 0;
  const late = new Promise<void>((resolve) => {
    timer = window.setTimeout(resolve, ms + 400);
  });
  return Promise.race([Promise.all(animations.map((a) => a.finished)), late])
    .catch(() => {})
    .then(() => clearTimeout(timer));
}

/** The home page behind an app shrinks and blurs. */
const AWAY = { scale: 0.94, blur: 14 };

const homeScale = (away: number) => mix(1, AWAY.scale, away);

/** Shared, because a second app can open while the first is still closing. */
export const homePage = {
  /** Where it was scrolled to while an app is the document, and null when it is the document itself. */
  y: null as number | null,
  motion: null as { spring: Spring; animation: Animation } | null,
  resting: 0,

  /** 0 is home and 1 is behind an app. */
  get away(): State {
    return this.motion ? this.motion.spring.at(elapsed(this.motion.animation)) : [this.resting, 0];
  },

  /** Starts to move it, from wherever it is. */
  move(home: HTMLElement, to: number, stiff: number) {
    const path = spring(this.away, to, stiff);
    home.style.transformOrigin = `50% ${window.scrollY + window.innerHeight / 2}px`;
    const animation = play(
      home,
      sample(path.ms, (ms) => {
        const [h] = path.at(ms);
        return { transform: `scale(${homeScale(h)})`, filter: `blur(${Math.max(0, h * AWAY.blur)}px)` };
      }),
      path.ms
    );
    this.motion?.animation.cancel();
    this.motion = { spring: path, animation };
    return this.motion;
  },

  /** Puts it at one end, sharp and in full size. Behind an app nobody sees the difference. */
  rest(away: number) {
    this.motion?.animation.cancel();
    this.motion = null;
    this.resting = away;
  },
};

/** An icon on the home page, where it is while the home page is this far away. */
export function shrunk(pose: Pose, away: number): Pose {
  const s = homeScale(away);
  const [x, y] = [window.innerWidth / 2, window.innerHeight / 2];
  return { cx: x + (pose.cx - x) * s, cy: y + (pose.cy - y) * s, size: pose.size * s, angle: pose.angle };
}

/** The other way round: where it is once the home page is back. */
export function grown(pose: Pose, away: number): Pose {
  const s = homeScale(away);
  const [x, y] = [window.innerWidth / 2, window.innerHeight / 2];
  return { cx: x + (pose.cx - x) / s, cy: y + (pose.cy - y) / s, size: pose.size / s, angle: pose.angle };
}

export interface Screen {
  width: number;
  height: number;
  /**
   * How far the window reaches past the top and bottom of the screen. On a phone Safari shows the
   * page behind its bars too, and the round corners leave the screen there instead of vanishing.
   */
  pad: number;
}

/** The corners of the window on a phone, as a part of its width. The same as those of the icon. */
const PHONE_CORNER = 0.26;

/**
 * One moment of the movement. The page never changes shape: it scales evenly, and two boxes
 * with round corners, slid over each other, leave just the part of it that fits the window.
 */
export function windowAt(size: number, place: number, from: Pose, screen: Screen, art: number) {
  const t = Math.min(1, Math.max(0, size));
  const q = Math.min(1, Math.max(0, place));
  const { width: W, height: H, pad } = screen;
  const tallest = H + 2 * pad;
  // On a wide screen the width leads, so the page keeps its sides.
  // On a phone it arrives there a touch early, or a hairline of home would linger at the sides.
  const w = mix(from.size, W, pad ? Math.min(1, t * 1.012) : 1 - (1 - t) ** 1.35);
  const h = mix(from.size, tallest, t);
  const cx = mix(from.cx, W / 2, q);
  const cy = mix(from.cy, H / 2, q);
  const scale = Math.max(w / W, h / tallest);

  // What the window cuts off the page, in the page's own pixels.
  const side = Math.max(0, (W - w / scale) / 2);
  const top = Math.min(pad * (1 - t), Math.max(0, tallest - h / scale));
  const bottom = Math.max(0, tallest - h / scale - top);

  const angle = from.angle * (1 - ramp(t, 0, 0.35));
  // iOS pinches the end nearest the icon. Leaning the window back does the same.
  const toward = Math.max(-1, Math.min(1, (from.cy - H / 2) / (H * 0.2)));
  const lean = -toward * 11 * 4 * t * (1 - t) * Math.min(1, w / h);
  const middle = top + h / scale / 2;
  const corner = pad ? W * PHONE_CORNER : (Math.min(Math.min(w, h) * 0.26, 72) * (1 - ramp(t, 0.94, 1))) / scale;
  const icon = `translate(${cx}px, ${cy}px) rotate(${angle}deg) scale(${w / art}, ${h / art}) translate(${-art / 2}px, ${-art / 2}px)`;

  return {
    turn: {
      transform: `translate(${cx}px, ${cy + pad}px) rotate(${angle}deg) perspective(1200px) rotateX(${lean}deg) scale(${scale}) translate(${-W / 2}px, ${-middle}px)`,
      opacity: ramp(t, 0.01, 0.06),
    },
    // The first box keeps the top and left corners, the second the bottom and right ones.
    first: { transform: `translate(${side}px, ${top}px)` },
    second: { transform: `translate(${-2 * side}px, ${-top - bottom}px)` },
    page: { transform: `translate(${side}px, ${bottom}px)` },
    corner: { borderRadius: `${corner}px` },
    art: { transform: icon, opacity: 1 - ramp(t, 0.04, 0.15) },
    under: { transform: icon, opacity: 1 - ramp(t, 0.06, 0.3) },
  };
}
