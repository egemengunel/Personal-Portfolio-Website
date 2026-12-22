import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { PiBugBeetle, PiCalendar, PiCaretDoubleUp, PiCaretRight, PiCloud, PiDrop, PiNavigationArrow, PiScan, PiShieldWarning, PiTree } from 'react-icons/pi';

interface TileProps {
  className: string;
  icon: ReactNode;
  label: string;
  value?: string;
  note: string;
  children?: ReactNode;
}

const Tile = ({ className, icon, label, value, note, children }: TileProps) => (
  <div className={`tile ${className}`}>
    {children}
    <p className="tile-label">
      {icon} {label}
    </p>
    {value && <p className="tile-value">{value}</p>}
    <p className="tile-note">{note}</p>
  </div>
);

/** A line that draws itself the first time it is seen. */
export function Curve({ d, width = 3.4, opacity = 1, delay = 0 }: { d: string; width?: number; opacity?: number; delay?: number }) {
  return (
    <motion.path
      d={d}
      fill="none"
      stroke="#fff"
      strokeLinecap="round"
      strokeWidth={width}
      strokeOpacity={opacity}
      initial={useReducedMotion() ? false : { pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.4, delay, ease: 'easeInOut' }}
    />
  );
}

/** Antenna's tiles from Home, the camera and the answer, drawn in code instead of shown as pictures so they stay sharp at any size. */
export function AntennaTiles() {
  return (
    <div className="chapter-media tiles">
      <div className="tile tile-wide">
        <p className="tile-top">
          <span>
            <PiNavigationArrow /> San Francisco <PiCaretRight />
          </span>
          <span>
            51°&ensp;Cloudy <PiCloud />
          </span>
        </p>
        <p className="tile-label">
          <PiTree /> Active species near you
        </p>
        <p className="tile-value">
          746
          <br />
          Active
        </p>
        <div className="tile-bar">
          <span />
        </div>
        <p className="tile-note">13 of them can sting or bite.</p>
      </div>
      <Tile className="tile-b" icon={<PiDrop />} label="Humidity" value="92%" note="Damp air keeps bugs close to cover." />
      <Tile className="tile-c tile-blue" icon={<PiCaretDoubleUp />} label="Peak Window" note="Busiest from 11:50 AM to 3:03 PM.">
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <Curve d="M0 62C22 66 38 60 52 54S72 52 82 56s12 1 18 0" opacity={0.4} />
          <Curve d="M50 55C56 52 62 51 68 52.500" delay={1.1} />
        </svg>
      </Tile>
      <Tile className="tile-d" icon={<PiBugBeetle />} label="Can sting or bite" value="13 of 746" note="species active near you." />
      <Tile className="tile-e tile-blue" icon={<PiCalendar />} label="When you’ll see it" note="Most prominent during autumn.">
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <Curve d="M0 64C18 66 22 46 33 46s12 18 24 14S68 32 78 32s12 14 17 28" />
          <circle cx="95" cy="60" r="3.600" fill="#fff" />
        </svg>
      </Tile>
      <Tile className="tile-f" icon={<PiScan />} label="Framing" value="Fill the frame" note="One bug, not the whole leaf." />
      <Tile className="tile-g" icon={<PiShieldWarning />} label="What to do" value="Stay calm" note="Lone foragers ignore you; avoid the nest." />
    </div>
  );
}
