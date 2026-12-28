import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes, useParams } from 'react-router-dom';
import { Clock } from './components/Clock';
import { ErrorBoundary } from './components/ErrorBoundary';
import Home from './pages/home/Home';
import { getApp } from './pages/home/apps';

const CaseStudyPage = lazy(() => import('./pages/caseStudy/CaseStudyPage'));
const NotFound = lazy(() => import('./pages/NotFound'));

/** The homepage, or the homepage with one app open. One route, so opening an app never reloads it. */
function Front() {
  const { app: slug } = useParams();
  const app = getApp(slug);
  return slug && !app ? <NotFound /> : <Home app={app} />;
}

function App() {
  return (
    <ErrorBoundary>
      <Clock />
      <Suspense fallback={null}>
        <Routes>
          <Route path="/:app?" element={<Front />} />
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
