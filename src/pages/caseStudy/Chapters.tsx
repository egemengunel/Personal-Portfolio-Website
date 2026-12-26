import { useState } from 'react';
import { HiPlus } from 'react-icons/hi2';
import { isTile, TileGrid } from './tiles';
import { altOf } from '../../data/imageAlts';
import { Closing, Figure, leadImage, Opening, Summary, type LayoutProps } from './parts';

/**
 * The first screen is the whole story for someone who skims: title, summary, a screen.
 * Under it every decision is a title that opens. The strongest one, which the writing
 * guide puts second, is already open, so nobody has to click to see real work.
 */
export function Chapters({ study, icon }: LayoutProps) {
  const ids = study.sections.map((section) => section.id);
  const [open, setOpen] = useState<string[]>(() => [ids[1] ?? ids[0]]);
  const all = open.length === ids.length;
  const lead = leadImage(study);

  return (
    <>
      <section className="mix-hero">
        <div>
          <Opening study={study} icon={icon} />
          <Summary study={study} />
        </div>
        {lead && <img className="essay-lead" src={lead} alt={altOf(lead)} />}
      </section>

      {/* The opening already shows the first screen. */}
      {study.gallery && (
        <div className="cs-band cs-strip mix-strip" role="group" tabIndex={0} aria-label={`More screens of ${study.title}`}>
          {study.gallery.slice(1).map((media) => (
            <Figure key={media.url} media={media} />
          ))}
        </div>
      )}

      <div className="chapters">
        <div className="mix-all">
          <button onClick={() => setOpen(all ? [] : ids)}>{all ? 'Close all' : 'Open all'}</button>
        </div>
        {study.sections.map((section) => {
          const isOpen = open.includes(section.id);
          const media = section.media ?? [];
          // Small figures belong together. Otherwise the first one sits beside the text.
          const beside = media[0] && !media[0].span ? media[0] : undefined;
          const below = beside ? media.slice(1) : media;
          return (
            <section key={section.id} data-open={isOpen}>
              <h2>
                <button
                  aria-expanded={isOpen}
                  aria-controls={section.id}
                  onClick={() => setOpen(isOpen ? open.filter((id) => id !== section.id) : [...open, section.id])}
                >
                  <span>{section.heading}</span>
                  {/* The pictures behind Antenna's tiles are old. The tiles themselves are drawn in code. */}
                  {media[0] && !isTile(media[0]) && <img src={media[0].poster ?? media[0].compareWith ?? media[0].url} alt="" loading="lazy" />}
                  <HiPlus />
                </button>
              </h2>
              <div className="chapters-fold" id={section.id} {...(isOpen ? {} : { inert: '' })}>
                <div>
                  <div className="mix-body" data-beside={!!beside}>
                    <div className="mix-text">
                      {section.body.map((text) => (
                        <p key={text}>{text}</p>
                      ))}
                    </div>
                    {beside && <Figure media={beside} />}
                  </div>
                  {below.length > 0 && below.every(isTile) && <TileGrid items={below} />}
                  {below.length > 0 && !below.every(isTile) && (
                    <div className="cs-band">
                      {below.map((item) => (
                        <Figure key={item.url} media={item} />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </section>
          );
        })}
      </div>
      <Closing study={study} />
    </>
  );
}
