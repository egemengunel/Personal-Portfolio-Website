import { CV_URL } from '../../../data/identity';
import { EXPERIENCE, type AppSlug } from './apps';

export interface HomeProps {
  onOpen: (slug: AppSlug, icon: HTMLElement) => void;
  /** True while an app is open or still closing. Holds the icons still so it can land on one. */
  paused: boolean;
  /** Bottom to top. The last opened app is last. */
  stack: AppSlug[];
}

export function ContactLinks() {
  return (
    <p className="links">
      <a href={CV_URL} target="_blank" rel="noopener noreferrer">
        Résumé
      </a>
      <a href="mailto:egemengunel@gmail.com">Email</a>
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
      <h2>Where I have worked</h2>
      <ul>
        {EXPERIENCE.map((item) => (
          <li key={item.what}>
            <span className="experience-when">{item.when}</span>
            <div>
              <h3>{item.what}</h3>
              <p>{item.detail}</p>
            </div>
          </li>
        ))}
      </ul>
      <footer>
        <p>Open to iOS, design engineering and product design roles.</p>
        <ContactLinks />
      </footer>
    </section>
  );
}
