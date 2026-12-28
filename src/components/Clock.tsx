import { useEffect, useLayoutEffect } from 'react';
import './clock.css';

/**
 * Keeps the space behind the clock of an iPhone in one solid color. Safari has no setting for
 * it. What it does, from WebKit's source (LocalFrameView::fixedContainerEdges):
 *
 * - It fills that space only while something is pinned to the top of the page. After the first
 *   tap or scroll it stops looking, but keeps what it had found for as long as that element
 *   exists. So this sits above the routes and is never taken away or replaced.
 * - Under a backdrop filter it finds no single color, and takes the background of <html>.
 * - It reads that background again only when something pinned to an edge changes. See nudge().
 *
 * Should Safari not fill it, the strip paints the color there itself. WebKit cuts pinned things
 * off below the clock, but not inside a layer of their own, which is what the outer element is.
 */
export function Clock() {
  return (
    <div className="clock" aria-hidden="true">
      <div>
        <span />
      </div>
    </div>
  );
}

const PHONE = '(max-width: 820px)';
const isPhone = () => CSS.supports('-webkit-touch-callout', 'none') && matchMedia(PHONE).matches;

/** Pins something invisible to the bottom for a moment, so Safari reads its colors again. */
function nudge() {
  const pin = document.createElement('div');
  pin.className = 'clock-nudge';
  document.body.append(pin);
  const timer = window.setTimeout(() => pin.remove(), 120);
  return () => {
    clearTimeout(timer);
    pin.remove();
  };
}

/** The color of this page, behind the clock and wherever Safari shows more than the page. */
export function useClockColor(color: string, delay = 0) {
  useLayoutEffect(() => {
    document.documentElement.style.backgroundColor = color;
  }, [color]);
  useEffect(() => {
    let stop = () => {};
    // Never in the same moment as the background: Safari has to know the new one first.
    const timer = window.setTimeout(() => {
      document.documentElement.style.setProperty('--clock', color);
      if (isPhone()) stop = nudge();
    }, Math.max(delay, 50));
    return () => {
      clearTimeout(timer);
      stop();
    };
    // The delay belongs to the change of color. On its own it changes nothing.
  }, [color]);
}
