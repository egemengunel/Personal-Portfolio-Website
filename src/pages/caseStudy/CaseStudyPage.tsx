import { useEffect, useLayoutEffect, useRef, type CSSProperties, type MouseEvent } from 'react';
import { Link, Navigate, useLocation, useNavigate, useParams } from 'react-router-dom';
import { HiArrowLeft } from 'react-icons/hi2';
import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';
import '@fontsource-variable/geist/wght.css';
import '../home/home.css';
import './case.css';
import { getCaseStudy } from '../../data/caseStudiesData';
import { HOME, studyPage } from '../../data/pages';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { APPS } from '../home/apps';
import { Chapters } from './Chapters';
import { StatusBar } from '../../components/StatusBar';

/** For a study that is not one of the apps on the homepage. */
const PLAIN = { bg: '#d5dfec', base: '#d5dfec', ink: '#16202e', soft: '#45546a', button: '#16202e', onButton: '#fff' };

const STUDIED = APPS.filter((app) => app.caseStudy);

/**
 * One case study. There is no page that lists them: each one is reached from inside its
 * app, wears that app's colors, and leads back to it. It still has a link of its own.
 */
export default function CaseStudyPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { state } = useLocation();
  const study = getCaseStudy(slug);
  const app = APPS.find((a) => a.slug === slug);
  const world = app?.world ?? PLAIN;
  // The apps in their own order, round and round. Anything else leads to the first.
  const next = STUDIED[(STUDIED.findIndex((a) => a.slug === slug) + 1) % STUDIED.length];

  useDocumentMeta(study ? studyPage(study) : HOME);

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  // What iOS Safari shows behind its bars.
  useEffect(() => {
    const { style } = document.documentElement;
    style.backgroundColor = world.base;
    return () => {
      style.backgroundColor = '';
    };
  }, [world.base]);

  // A second tap before the first one has gone back would go back twice.
  const leaving = useRef(false);

  // An app whose study is not written yet has its own page to show instead.
  const home = app ? `/${app.slug}` : '/';
  if (!study) return <Navigate to={home} replace />;

  // Coming from the app, the arrow is the same as the browser's own back button.
  const back = (event: MouseEvent) => {
    if (state?.from !== (app?.slug ?? 'home') || event.metaKey || event.ctrlKey) return;
    event.preventDefault();
    if (!leaving.current) navigate(-1);
    leaving.current = true;
  };

  return (
    <div
      className="lh cs"
      data-app={slug}
      data-dark={slug === 'cosmo-papers'}
      style={
        {
          '--world': world.bg,
          '--base': world.base,
          '--on-world': world.ink,
          '--on-world-soft': world.soft,
          '--button': world.button,
          '--on-button': world.onButton,
        } as CSSProperties
      }
    >
      <header className="cs-header">
        <Link to={home} onClick={back} replace>
          <HiArrowLeft />
          {app ? app.name : 'Egemen Günel'}
        </Link>
      </header>

      <StatusBar color={world.base} />

      <main key={study.slug}>
        <Chapters study={study} icon={app?.icon ?? study.icon} />
      </main>

      <Link className="next-app" to={next.caseStudy!} replace style={{ background: next.world.bg, color: next.world.ink }}>
        <span>
          <span className="next-label">Next case study</span>
          <span className="next-name">{next.name}</span>
        </span>
        <img src={next.icon} alt="" />
      </Link>
    </div>
  );
}
