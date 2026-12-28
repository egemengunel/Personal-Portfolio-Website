import { useEffect, useState } from 'react';

/**
 * A strip of plain color at the top of an iPhone. Safari continues the color of whatever is
 * pinned there behind the clock, and lets the page show through when it finds no solid one.
 * It ignores anything 10px or lower, so the strip is a little taller (see home.css).
 */
export function StatusBar({ color, delay = 0 }: { color: string; delay?: number }) {
  const [shown, setShown] = useState(color);
  useEffect(() => {
    const timer = window.setTimeout(() => setShown(color), delay);
    return () => clearTimeout(timer);
  }, [color, delay]);
  // A new element for each color, because Safari can hold on to the color of an old one.
  return <div key={shown} className="status-bar" style={{ backgroundColor: shown }} aria-hidden="true" />;
}
