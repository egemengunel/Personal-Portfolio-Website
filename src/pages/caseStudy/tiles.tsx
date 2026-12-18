import type { CSSProperties, ReactNode } from 'react';
import {
  PiCaretDoubleUp,
  PiCaretRight,
  PiChartLineUp,
  PiClockCounterClockwise,
  PiCloudSunFill,
  PiDrop,
  PiNavigationArrow,
  PiQuestion,
  PiScan,
  PiShieldWarning,
  PiTree,
} from 'react-icons/pi';
import type { CaseStudyMedia } from '../../types/caseStudy';
import { Curve } from '../lab/home/AntennaTiles';

/*
 * Antenna's tiles, drawn in code. Every measurement is in pixels of the design, where a
 * small tile is 354 wide, times --u. So tiles that share a grid share corners, type and height.
 */

const Label = ({ icon, children }: { icon: ReactNode; children: ReactNode }) => (
  <p className="ct-label">
    {icon} {children}
  </p>
);

const Small = ({ icon, label, value, note }: { icon: ReactNode; label: string; value: string; note: string }) => (
  <>
    <Label icon={icon}>{label}</Label>
    <p className="ct-value">{value}</p>
    <p className="ct-note">{note}</p>
  </>
);

const TICKS = 27;

const TILES: Record<string, { className?: string; body: ReactNode }> = {
  'widget-active-species': {
    className: 'ct-active',
    body: (
      <>
        <p className="ct-place">
          <span>
            <PiNavigationArrow /> Ankara <PiCaretRight />
          </span>
          <span>
            24°&ensp;Partly Cloudy <PiCloudSunFill />
          </span>
        </p>
        <div className="ct-panel">
          <Label icon={<PiTree />}>Active species near you</Label>
          <p className="ct-value">38</p>
          <p className="ct-word">Very active</p>
          <div className="ct-bar" />
          <p className="ct-note">6 of them can sting or bite.</p>
        </div>
      </>
    ),
  },
  'widget-your-finds': {
    className: 'ct-finds',
    body: (
      <>
        <Label icon={<PiClockCounterClockwise />}>Your Finds</Label>
        <p className="ct-count">
          12 <PiCaretRight />
        </p>
        <div className="ct-photos" />
      </>
    ),
  },
  'widget-peak-activity': {
    className: 'ct-peak',
    body: (
      <>
        <svg viewBox="0 0 354 354" aria-hidden="true">
          <path d="M195 108V240" stroke="#fff" strokeOpacity=".35" strokeWidth="4" />
          <Curve d="M195 108C250 108 262 150 290 160S335 166 354 162" width={8} opacity={0.45} delay={1.2} />
          <path d="M218 105C266 104 290 152 354 154" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="8" strokeLinecap="round" strokeDasharray="0.1 16" />
          <Curve d="M0 244C50 234 78 214 95 190S130 108 195 108" width={8} />
          <circle cx="195" cy="108" r="20" fill="#fff" fillOpacity=".3" />
          <circle cx="195" cy="108" r="10" fill="#fff" />
        </svg>
        <Label icon={<PiCaretDoubleUp />}>Peak Activity</Label>
        <p className="ct-note">Most prominent during the day.</p>
      </>
    ),
  },
  'widget-gauge': {
    body: (
      <>
        <Label icon={<PiChartLineUp />}>Averages</Label>
        <PiQuestion className="ct-help" />
        <svg viewBox="0 0 354 354" aria-hidden="true">
          {Array.from({ length: TICKS }, (_, i) => (
            <path
              key={i}
              d={i === 19 ? 'M92 0H122' : 'M96 0H117'}
              transform={`translate(177 204) rotate(${135 + (270 / (TICKS - 1)) * i})`}
              stroke={i === 19 ? '#2f6b00' : '#b4b4b4'}
              strokeWidth={i === 19 ? 6 : 3}
              strokeLinecap="round"
            />
          ))}
          <text x="177" y="198" fontSize="42">Above</text>
          <text x="177" y="232" fontSize="23">average</text>
          <text x="95" y="315" fontSize="23">Low</text>
          <text x="259" y="315" fontSize="23">High</text>
        </svg>
      </>
    ),
  },
  'widget-humidity': { body: <Small icon={<PiDrop />} label="Humidity" value="%54" note="Ideal conditions for mosquito breeding." /> },
  'widget-sting-risk': { body: <Small icon={<PiShieldWarning />} label="Sting Risk" value="Low" note="Give paper wasp nests space, don’t swat." /> },
  'widget-what-to-do': { body: <Small icon={<PiShieldWarning />} label="What to do" value="Nothing" note="To move it, cup it and release outside." /> },
  'widget-framing': { body: <Small icon={<PiScan />} label="Framing" value="Fill the frame" note="One bug, not the whole leaf." /> },
};

const tileFor = (media: CaseStudyMedia) => TILES[media.url.split('/').pop()!.replace('.webp', '')];

export const isTile = (media: CaseStudyMedia) => !!tileFor(media);

export function Tile({ media }: { media: CaseStudyMedia }) {
  const { className = '', body } = tileFor(media);
  return (
    <div className={`ct ${className}`} style={className === 'ct-finds' ? ({ '--photos': `url(${media.url})` } as CSSProperties) : undefined}>
      {body}
    </div>
  );
}

/** Tiles next to each other, on one grid: a wide one is exactly two small ones and the gap. */
export function TileGrid({ items }: { items: CaseStudyMedia[] }) {
  return (
    <div className="ct-band">
      <div className="ct-wrap">
        <div className="ct-grid">
          {items.map((media) => (
            <figure key={media.url} className={tileFor(media).className === 'ct-finds' ? 'ct-two' : undefined}>
              <Tile media={media} />
              {media.caption && <figcaption>{media.caption}</figcaption>}
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}
