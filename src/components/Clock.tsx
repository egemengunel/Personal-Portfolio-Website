import { useEffect, useSyncExternalStore } from 'react';
import './clock.css';

/**
 * Keeps the space behind the clock of an iPhone in one solid color. Safari fills it with the
 * background of <html>, but only while something is pinned to the top of the page. That is all
 * this strip is for. It shows nothing itself, and sits above the routes so it never goes away.
 */
export const Clock = () => <div className="clock" aria-hidden="true" />;

/** The colors a page can give the clock: its own, and a dark one for when that is light. */
interface ClockColors {
  base: string;
  ink: string;
}

// With the phone in dark mode, Safari lays a gray fade over the clock when the color is light, and
// lets the page show through. It leaves dark ones alone. There, light pages use their dark ink.
const DARK = '(max-width: 820px) and (prefers-color-scheme: dark)';
const isIPhone = CSS.supports('-webkit-touch-callout', 'none');
const watchDark = (changed: () => void) => {
  const query = matchMedia(DARK);
  query.addEventListener('change', changed);
  return () => query.removeEventListener('change', changed);
};

const WHITE = /^#fff(fff)?$/i;

/** The color of this page, behind the clock and wherever Safari shows more than the page. */
export function useClockColor({ base, ink }: ClockColors, delay = 0) {
  const dark = useSyncExternalStore(watchDark, () => isIPhone && matchMedia(DARK).matches);
  const color = dark && !WHITE.test(ink) ? ink : base;
  useEffect(() => {
    const paint = () => {
      document.documentElement.style.backgroundColor = color;
    };
    if (!delay) return paint();
    const timer = window.setTimeout(paint, delay);
    return () => clearTimeout(timer);
    // The delay belongs to the change of color. On its own it changes nothing.
  }, [color]);
}
