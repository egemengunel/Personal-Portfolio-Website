import type { CSSProperties } from 'react';
import type { AppSlug } from './apps';
import { file } from './files';
import { SKETCHES } from './sketches';

/** How long the whole thing takes, from paper to icon. */
export const DRAWING = 2800;

/** Where the color starts in each icon, in percent: the end of the pen stroke, the sparkle, the planet, an antenna. */
const BLOOM: Record<AppSlug, [number, number]> = {
  lucid: [62, 66],
  homesketch: [74, 25],
  'cosmo-papers': [50, 48],
  antenna: [34, 33],
};

type Point = [number, number];

const points = (d: string): Point[] =>
  d
    .slice(1, -1)
    .split('L')
    .map((p) => p.split(' ').map(Number) as Point);
const path = (all: Point[]) => 'M' + all.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L');

/** Goes around a shape the way a hand does: never quite on the line, and a little past where it began. */
function loosely(d: string, seed: number, wobble: number): string {
  const corners = points(d);
  const start = Math.floor((seed * 0.37 * corners.length) % corners.length);
  const ring = [...corners.slice(start), ...corners.slice(0, start)];
  const out: Point[] = [];
  let along = 0;
  const walk = (a: Point, b: Point) => {
    const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const steps = Math.max(1, Math.round(length / 12));
    for (let i = 0; i < steps; i++) {
      const t = along + (length * i) / steps;
      out.push([
        a[0] + ((b[0] - a[0]) * i) / steps + wobble * (Math.sin(t / 47 + seed) + 0.5 * Math.sin(t / 19 + seed * 3)),
        a[1] + ((b[1] - a[1]) * i) / steps + wobble * (Math.cos(t / 53 + seed * 2) + 0.5 * Math.sin(t / 23 + seed)),
      ]);
    }
    along += length;
  };
  ring.forEach((point, i) => walk(point, ring[(i + 1) % ring.length]));
  const past = along + 45;
  for (let i = 0; along < past && i < ring.length - 1; i++) walk(ring[i], ring[i + 1]);
  return path(out);
}

/** Long straight edges, drawn through their corners like a ruler line. */
const edges = (d: string): string[] =>
  points(d).flatMap((a, i, all) => {
    const b = all[(i + 1) % all.length];
    const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (length < 70) return [];
    const over = 26 / length;
    const by: Point = [(b[0] - a[0]) * over, (b[1] - a[1]) * over];
    return [path([[a[0] - by[0], a[1] - by[1]], [b[0] + by[0], b[1] + by[1]]])];
  });

/** One scribble back and forth across the shapes. It is clipped to them. */
function hatching(shapes: string[]): string {
  const all = shapes.flatMap(points);
  const left = Math.min(...all.map((p) => p[0]));
  const right = Math.max(...all.map((p) => p[0]));
  const top = Math.min(...all.map((p) => p[1]));
  const bottom = Math.max(...all.map((p) => p[1]));
  const out: Point[] = [];
  const height = bottom - top;
  for (let x = left - height * 0.7, i = 0; x < right; x += 15 + 4 * Math.sin(i * 2.3), i++) {
    const low: Point = [x, bottom + 6 * Math.sin(i)];
    const high: Point = [x + height * 0.7, top + 6 * Math.cos(i * 1.7)];
    out.push(...(i % 2 ? [high, low] : [low, high]));
  }
  return path(out);
}

const DRAWINGS = Object.fromEntries(
  Object.entries(SKETCHES).map(([slug, [tile, ...shapes]], n) => [
    slug,
    {
      tile,
      shapes,
      first: [tile, ...shapes].map((d, i) => loosely(d, n + i + 1, i ? 2 : 1.1)),
      again: [tile, ...shapes].map((d, i) => loosely(d, n * 2 + i + 5, i ? 4.2 : 2.2)),
      edges: shapes.flatMap(edges),
      hatching: hatching(shapes),
    },
  ])
) as Record<AppSlug, { tile: string; shapes: string[]; first: string[]; again: string[]; edges: string[]; hatching: string }>;

const Lines = ({ of, className }: { of: string[]; className: string }) => (
  <g className={className}>
    {of.map((d) => (
      <path key={d} d={d} pathLength={1} />
    ))}
  </g>
);

/**
 * An icon as a pencil sketch on paper, lying over the real one: an icon grid, loose strokes,
 * some shading. Then color blooms through the paper while the lines turn to light and drift
 * off, and a highlight passes over what is left.
 */
export function Sketch({ slug, index, drift }: { slug: AppSlug; index: number; drift: CSSProperties }) {
  const { tile, shapes, first, again, edges, hatching } = DRAWINGS[slug];
  const [x, y] = BLOOM[slug];
  return (
    <span className="cluster-sketch" style={{ ...drift, '--i': index, '--x': `${x}%`, '--y': `${y}%` } as CSSProperties} aria-hidden="true">
      <svg className="sketch-paper" viewBox="0 0 512 512">
        <path d={tile} />
      </svg>
      {/* Safari only draws the masked paper once the bloom moves. Until then this one covers the icon. */}
      <svg className="sketch-cover" viewBox="0 0 512 512">
        <path d={tile} />
      </svg>
      <svg className="sketch-sheen" viewBox="0 0 512 512">
        <clipPath id={`tile-${slug}`}>
          <path d={tile} />
        </clipPath>
        <linearGradient id={`sheen-${slug}`}>
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset=".5" stopColor="#fff" stopOpacity=".6" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <g clipPath={`url(#tile-${slug})`}>
          <rect x="-460" y="-200" width="380" height="912" fill={`url(#sheen-${slug})`} />
        </g>
      </svg>
      {/* Layers that only move, fade and blur, so the graphics chip can do it alone. */}
      <svg className="sketch-ripple" viewBox="0 0 512 512">
        <path d={tile} />
      </svg>
      <svg className="sketch-light" viewBox="0 0 512 512">
        {shapes.map((d) => (
          <path key={d} d={d} />
        ))}
      </svg>
      <svg className="sketch-lines" viewBox="0 0 512 512">
        <clipPath id={`shapes-${slug}`}>
          <path d={shapes.join('')} clipRule="evenodd" />
        </clipPath>
        <g className="guides">
          <path pathLength={1} d="M256 8V504" />
          <path pathLength={1} d="M8 256H504" />
          <circle pathLength={1} cx="256" cy="256" r="190" />
          <circle pathLength={1} cx="256" cy="256" r="98" />
        </g>
        <g clipPath={`url(#shapes-${slug})`}>
          <path className="hatching" d={hatching} pathLength={1} />
        </g>
        <Lines className="edges" of={edges} />
        <Lines className="again" of={again} />
        <Lines className="first" of={first} />
      </svg>
      {/* The grain is the color of the paper. Over the lines, it breaks them up like graphite. */}
      <svg className="sketch-grain" viewBox="0 0 512 512">
        <pattern id={`grain-${slug}`} width="400" height="400" patternUnits="userSpaceOnUse">
          <image href={file('grain.webp')} width="400" height="400" />
        </pattern>
        <path d={tile} fill={`url(#grain-${slug})`} stroke={`url(#grain-${slug})`} strokeWidth="5" />
      </svg>
    </span>
  );
}
