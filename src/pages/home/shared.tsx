import { Link } from 'react-router-dom';
import { EXPERIENCE } from '../../data/experience';
import type { AppSlug } from './apps';

const EMAIL = 'mailto:egemengunel@gmail.com';

export interface HomeProps {
  onOpen: (slug: AppSlug) => void;
  /** A finger or the mouse went down on an icon, which is a moment before it opens. */
  onTouch: (slug: AppSlug) => void;
  /** True while an app is open or still closing. Holds the icons still so it can land on one. */
  paused: boolean;
  /** Bottom to top. The last opened app is last. */
  stack: AppSlug[];
}

/**
 * No CV here on purpose. There is one per role and country, and they differ, so
 * each person gets theirs by email instead of finding someone else's.
 */
export function ContactLinks() {
  return (
    <p className="links">
      <a href={EMAIL}>Email</a>
      <a href="https://github.com/egemengunel" target="_blank" rel="noopener noreferrer">
        GitHub
      </a>
      <a href="https://linkedin.com/in/egemengunel" target="_blank" rel="noopener noreferrer">
        LinkedIn
      </a>
    </p>
  );
}

/** Everything that is not one of the four apps, kept to a few lines each. */
export function Experience() {
  return (
    <section className="experience" id="experience">
      <h2>Experience</h2>
      <ul>
        {EXPERIENCE.map((item) => (
          <li key={item.what}>
            <span className="experience-when">{item.when}</span>
            <div>
              <h3>{item.what}</h3>
              <p>
                {item.detail}
                {item.caseStudy && (
                  <>
                    {' '}
                    <Link to={item.caseStudy} state={{ from: 'home' }}>
                      Case study
                    </Link>
                  </>
                )}
              </p>
            </div>
          </li>
        ))}
      </ul>
      <footer>
        <p>
          Open to product engineering, design engineering, iOS and product design roles in Germany and Poland.{' '}
          <a href={EMAIL}>Email me</a> and I’ll send my CV.
        </p>
        <ContactLinks />
      </footer>
    </section>
  );
}
