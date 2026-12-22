import { useRef, type PointerEvent } from 'react';
import { file } from './files';

/**
 * The apps as they run, in Apple's own bezels. The pictures are captures from each
 * device, baked into the bezel and cut to its outline.
 */
type Screen = 'iphone' | 'duo-closed' | 'duo-open' | 'ipad';

const SIZES: Record<Screen, { small: number; big: number; sizes: string }> = {
  iphone: { small: 400, big: 680, sizes: '(max-width: 820px) 70vw, 340px' },
  'duo-closed': { small: 460, big: 860, sizes: '(max-width: 820px) 40vw, 340px' },
  'duo-open': { small: 840, big: 1600, sizes: '(max-width: 820px) 90vw, 700px' },
  ipad: { small: 860, big: 1700, sizes: '(max-width: 820px) 90vw, 800px' },
};

export function Device({ name, on = 'iphone', alt, className = '' }: { name: string; on?: Screen; alt: string; className?: string }) {
  const { small, big, sizes } = SIZES[on];
  const url = (size: string) => file(`devices/${name}-${on}${size}.webp`);
  return (
    <img
      className={`device ${className}`}
      src={url('')}
      srcSet={`${url('-s')} ${small}w, ${url('')} ${big}w`}
      sizes={sizes}
      alt={alt}
      loading="lazy"
      draggable={false}
    />
  );
}

/** One card from HomeSketch's Makeovers tab. Drag it to compare, like in the app. */
export function Makeover({ room, title, text }: { room: string; title: string; text: string }) {
  const card = useRef<HTMLDivElement>(null);
  const range = useRef<HTMLInputElement>(null);
  const cut = (percent: number) => {
    card.current?.style.setProperty('--cut', `${percent}%`);
    if (range.current) range.current.value = String(percent);
  };
  const follow = (e: PointerEvent<HTMLDivElement>) => {
    if (e.type === 'pointerdown') {
      // A finger on the photo scrolls the row. Only the handle compares.
      if (e.pointerType === 'touch' && !(e.target as Element).closest('.makeover-grip')) return;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    else if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const { left, width } = e.currentTarget.getBoundingClientRect();
    cut(Math.min(100, Math.max(0, ((e.clientX - left) / width) * 100)));
  };
  return (
    <figure className="makeover">
      <div ref={card} className="makeover-photo" onPointerDown={follow} onPointerMove={follow}>
        <img src={file(`makeovers/${room}-after.webp`)} alt={`${title}, after`} loading="lazy" draggable={false} />
        <img className="before" src={file(`makeovers/${room}-before.webp`)} alt="The same room before" loading="lazy" draggable={false} />
        <span className="makeover-line" aria-hidden="true">
          <span className="makeover-grip">
            <svg width="18" height="12" viewBox="0 0 24 16" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 2 2 8l6 6M16 2l6 6-6 6" />
            </svg>
          </span>
        </span>
        <input ref={range} type="range" defaultValue={50} aria-label={`${title}: compare before and after`} onChange={(e) => cut(Number(e.target.value))} />
      </div>
      <figcaption>
        <strong>{title}</strong>
        {text}
      </figcaption>
    </figure>
  );
}
