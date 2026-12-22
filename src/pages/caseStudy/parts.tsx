import { useState, type CSSProperties } from 'react';
import { HiChevronUpDown } from 'react-icons/hi2';
import { isTile, Tile } from './tiles';
import type { CaseStudy, CaseStudyMedia } from '../../types/caseStudy';

export interface LayoutProps {
  study: CaseStudy;
  icon?: string;
}

/** Two versions of one screen in the same place. Drag across to go from one to the other. */
function Wipe({ media }: { media: CaseStudyMedia }) {
  const [cut, setCut] = useState(50);
  const [before, after] = media.compareLabels ?? ['Before', 'After'];
  return (
    <div className="wipe" style={{ '--cut': `${cut}%` } as CSSProperties}>
      <div className="wipe-labels">
        <span data-on={cut > 50}>{before}</span>
        <span data-on={cut <= 50}>{after}</span>
      </div>
      <div className="wipe-frame">
        <img className="wipe-after" src={media.compareWith} alt={after} loading="lazy" draggable={false} />
        <img className="wipe-before" src={media.url} alt={before} loading="lazy" draggable={false} />
        <span className="wipe-line">
          <HiChevronUpDown />
        </span>
        <input
          type="range"
          min={0}
          max={100}
          step={0.5}
          value={cut}
          aria-label={`Compare ${before} with ${after}`}
          onChange={(e) => setCut(Number(e.target.value))}
        />
      </div>
    </div>
  );
}

/** One figure from the data, whatever kind it is. */
export function Figure({ media }: { media: CaseStudyMedia }) {
  const [a, b] = media.compareLabels ?? [];
  return (
    <figure className="fig" data-span={media.span} data-pair={!!media.compareWith}>
      {isTile(media) ? (
        <div className="ct-wrap ct-alone">
          <Tile media={media} />
        </div>
      ) : media.type === 'video' && media.frame ? (
        <div className="fig-phone">
          <video src={media.url} poster={media.poster} muted loop playsInline autoPlay />
          <img src={media.frame} alt="" />
        </div>
      ) : media.type === 'video' ? (
        <video src={media.url} poster={media.poster} muted loop playsInline autoPlay />
      ) : media.compareWith && media.compareLayout !== 'rows' ? (
        <Wipe media={media} />
      ) : media.compareWith ? (
        <div className="fig-rows">
          {[
            [media.url, a],
            [media.compareWith, b],
          ].map(([url, label]) => (
            <div key={url}>
              <img src={url} alt={label ?? ''} loading="lazy" />
              <span>{label}</span>
            </div>
          ))}
        </div>
      ) : (
        <img src={media.url} alt="" loading="lazy" />
      )}
      {media.caption && <figcaption>{media.caption}</figcaption>}
    </figure>
  );
}

/** Name, the one line that says what it is about, and the facts. */
export function Opening({ study, icon }: LayoutProps) {
  return (
    <div className="cs-opening">
      <p className="stage-name">
        {icon && <img src={icon} alt="" />}
        {study.title}
      </p>
      <h1>{study.tagline}</h1>
      <p className="cs-role">{study.role}</p>
      {study.links && (
        <p className="cs-links">
          {study.links.map((link) => (
            <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">
              {link.label}
            </a>
          ))}
        </p>
      )}
    </div>
  );
}

export function Summary({ study }: { study: CaseStudy }) {
  if (!study.summary) return null;
  const { problem, approach, outcome } = study.summary;
  return (
    <section className="cs-summary">
      {[
        ['Problem', problem],
        ['Approach', approach],
        ['Outcome', outcome],
      ].map(([label, text]) => (
        <div key={label}>
          <h2>{label}</h2>
          <p>{text}</p>
        </div>
      ))}
      {study.metrics?.map((metric) => (
        <div key={metric.label} className="cs-metric">
          <h2>{metric.value}</h2>
          <p>{metric.label}</p>
        </div>
      ))}
    </section>
  );
}

/** The design system and the stack close every study. */
export function Closing({ study }: { study: CaseStudy }) {
  const system = study.designSystem;
  return (
    <section className="cs-closing">
      {system && (
        <>
          <h2>{system.heading ?? 'Design system'}</h2>
          {system.note && <p className="cs-note">{system.note}</p>}
          {system.palette && (
            <ul className="cs-palette">
              {system.palette.map(({ name, value }) => (
                <li key={name}>
                  <span style={{ background: value }} />
                  {name}
                  <small>{value}</small>
                </li>
              ))}
            </ul>
          )}
          {system.typeScale && (
            <ul className="cs-type">
              {system.typeScale.map((type) => (
                <li key={type.label}>
                  <span style={{ fontSize: type.size, fontWeight: type.weight, letterSpacing: type.tracking }}>{type.sample}</span>
                  <small>
                    {type.label}
                    {type.maps && `, ${type.maps}`}
                  </small>
                </li>
              ))}
            </ul>
          )}
          {system.media && (
            <div className="cs-band">
              {system.media.map((media) => (
                <Figure key={media.url} media={media} />
              ))}
            </div>
          )}
        </>
      )}
      <p className="cs-stack">Built with {study.stack.join(', ')}</p>
    </section>
  );
}

/** The newest screen in the study, for the opening. */
export function leadImage(study: CaseStudy) {
  const first = study.gallery?.[0] ?? study.sections.flatMap((s) => s.media ?? [])[0];
  return first && (first.compareWith ?? first.url);
}
