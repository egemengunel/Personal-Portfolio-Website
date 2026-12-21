import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes, useParams, useSearchParams } from 'react-router-dom';
import { ErrorBoundary } from './components/ErrorBoundary';
import HomeLab from './pages/lab/home/HomeLab';
import { getApp } from './pages/lab/home/apps';

const CaseStudyPage = lazy(() => import('./pages/caseStudy/CaseStudyPage'));
const NotFound = lazy(() => import('./pages/NotFound'));

/** The homepage, or the homepage with one app open. One route, so opening an app never reloads it. */
function Front() {
  const { app: slug } = useParams();
  const app = getApp(slug);
  return slug && !app ? <NotFound /> : <HomeLab app={app} />;
}

/** Where the new site lived while it was being built. Links to it still work. */
function OldLab() {
  const [params] = useSearchParams();
  return <Navigate to={`/${getApp(params.get('app'))?.slug ?? ''}`} replace />;
}

function App() {
  return (
    <ErrorBoundary>
      <Suspense fallback={null}>
        <Routes>
          <Route path="/:app?" element={<Front />} />
          <Route path="lab/home" element={<OldLab />} />
          {/* Reached from inside each app. There is no list, so the bare path leads to the apps. */}
          <Route path="case-studies" element={<Navigate to="/" replace />} />
          <Route path="case-studies/:slug" element={<CaseStudyPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </ErrorBoundary>
  );
}

export default App;
