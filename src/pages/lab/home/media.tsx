import { createContext, useContext, useEffect, useRef, useState, type PointerEvent } from 'react';
import { animate, useReducedMotion } from 'framer-motion';
import { file } from './files';

const SMALL = '(max-width: 820px)';
const AV1 = 'video/mp4; codecs="av01.0.08M.08"';

/** False while the app is opening or closing. Films hold still then, so the animation has the device to itself. */
export const Settled = createContext(true);

/**
 * A silent loop. The browser takes the first version it can play: AV1, or H.264
 * at twice the size, each with a smaller one for phones. Nothing loads until the
 * film is close to the screen, and it stops when it leaves.
 *
 * `tall` films are arranged differently for phones, so those have a poster of their own.
 */
export function Film({ name, className = 'film', tall = false }: { name: string; className?: string; tall?: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();
  const settled = useContext(Settled);

  useEffect(() => {
    const el = video.current;
    if (!el || reduced || !settled) return;
    const watch = new IntersectionObserver(
      ([entry]) => {
        // Play can be refused, in battery saver for one. The poster stays up then.
        if (entry.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { rootMargin: '200px' }
    );
    watch.observe(el);
    return () => {
      watch.disconnect();
      el.pause();
    };
  }, [reduced, settled]);

  const poster = file(`film/${name}${tall && window.matchMedia(SMALL).matches ? '-s' : ''}.webp`);

  return (
    // The poster is the background too: Safari drops the first before the film has a frame to show.
    <video ref={video} className={className} poster={poster} style={{ backgroundImage: `url(${poster})` }} muted loop playsInline preload="none" aria-hidden="true">
      <source media={SMALL} src={file(`film/${name}-s.av1.mp4`)} type={AV1} />
      <source media={SMALL} src={file(`film/${name}-s.mp4`)} type="video/mp4" />
      <source src={file(`film/${name}.av1.mp4`)} type={AV1} />
      <source src={file(`film/${name}.mp4`)} type="video/mp4" />
    </video>
  );
}

const ROOMS = ['living', 'kitchen', 'empty', 'exterior'];

export const picture = (name: string) => ({
  src: file(`rooms/${name}.webp`),
  srcSet: `${file(`rooms/${name}-s.webp`)} 1000w, ${file(`rooms/${name}.webp`)} 2000w`,
  // Cropped to fill the stage, so it is wider than the screen when the screen is tall.
  sizes: 'max(100vw, 130vh)',
  draggable: false,
});

/**
 * HomeSketch's before and after, the size of the screen. It wipes through the rooms
 * by itself, like the App Store film. Taking the handle pauses that, and a moment
 * after letting go it moves on to the next room.
 */
export function Rooms() {
  const reduced = useReducedMotion();
  const settled = useContext(Settled);
  // Counts up forever. The room before stays underneath while the next fades in.
  const [turn, setTurn] = useState(0);
  const stage = useRef<HTMLDivElement>(null);
  const range = useRef<HTMLInputElement>(null);
  /** The last room that started its wipe. */
  const wiped = useRef(-1);
  const tour = useRef<{ pause: () => void; resume: () => void }>();

  const cut = (percent: number) => {
    (stage.current?.lastElementChild as HTMLElement | null)?.style.setProperty('--cut', `${percent}%`);
    if (range.current) range.current.value = String(percent);
  };

  useEffect(() => {
    if (reduced) {
      cut(50);
      return;
    }
    if (!settled) {
      // Holds still while the app opens or closes.
      if (wiped.current < 0) cut(100);
      return;
    }
    let timer = 0;
    const next = new Image();
    const name = ROOMS[(turn + 1) % ROOMS.length];
    const advance = () => {
      // Wait while the stage is scrolled away, or the next room has not arrived yet.
      const away = (stage.current?.getBoundingClientRect().bottom ?? 0) <= 0;
      if (away || !next.complete) timer = window.setTimeout(advance, 600);
      else setTurn(turn + 1);
    };
    const moveOn = (wait: number) => {
      if (!next.src) {
        Object.assign(next, picture(`${name}-before`));
        new Image().srcset = picture(`${name}-after`).srcSet;
      }
      clearTimeout(timer);
      timer = window.setTimeout(advance, wait);
    };
    if (wiped.current === turn) {
      // The app was closed on this room and opened again. Carry on with the next one.
      moveOn(1200);
      return () => clearTimeout(timer);
    }
    wiped.current = turn;
    cut(100);
    const wipe = animate(100, 30, {
      duration: 2.2,
      delay: turn ? 1.5 : 0.3,
      ease: [0.65, 0, 0.15, 1],
      onUpdate: cut,
      onComplete: () => moveOn(2600),
    });
    let paused = false;
    const pause = () => {
      paused = true;
      wipe.stop();
      clearTimeout(timer);
    };
    tour.current = { pause, resume: () => paused && moveOn(1800) };
    return pause;
  }, [turn, reduced, settled]);

  const follow = (e: PointerEvent<HTMLDivElement>) => {
    if (e.type === 'pointerdown') {
      tour.current?.pause();
      e.currentTarget.setPointerCapture(e.pointerId);
    } else if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const box = e.currentTarget.getBoundingClientRect();
    cut(Math.min(100, Math.max(0, ((e.clientX - box.left) / box.width) * 100)));
  };

  return (
    <div
      className="stage-media rooms"
      onPointerDown={follow}
      onPointerMove={follow}
      onLostPointerCapture={() => tour.current?.resume()}
    >
      <input
        ref={range}
        className="rooms-range"
        type="range"
        aria-label="Compare before and after"
        onFocus={(e) => e.currentTarget.matches(':focus-visible') && tour.current?.pause()}
        onBlur={() => tour.current?.resume()}
        onChange={(e) => {
          tour.current?.pause();
          cut(Number(e.target.value));
        }}
      />
      <div ref={stage} className="rooms-stack">
        {[turn - 1, turn]
          .filter((n) => n >= 0)
          .map((n) => {
            const room = ROOMS[n % ROOMS.length];
            return (
              <div key={n} className="room">
                <img {...picture(`${room}-before`)} alt="A room before" />
                <img {...picture(`${room}-after`)} className="after" alt="The same room redesigned by HomeSketch" />
                <div className="rooms-shade" />
                <div className="rooms-line">
                  <span aria-hidden="true">
                    <svg width="24" height="16" viewBox="0 0 24 16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M8 2 2 8l6 6M16 2l6 6-6 6" />
                    </svg>
                  </span>
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
}
