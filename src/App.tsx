import { lazy, Suspense } from 'react';
import { Navigate, Routes, Route } from 'react-router-dom';
import { ErrorBoundary } from './components/ErrorBoundary';
import RootLayout from './layouts/RootLayout';
import Home from './pages/Home';

const CaseStudyPage = lazy(() => import('./pages/caseStudy/CaseStudyPage'));
const NotFound = lazy(() => import('./pages/NotFound'));
const HomeLab = lazy(() => import('./pages/lab/home/HomeLab'));

function App() {
  return (
    <ErrorBoundary>
      <Routes>
        {/* Homepage prototypes. Outside RootLayout, because they replace it. */}
        <Route
          path="lab/home"
          element={
            <Suspense fallback={null}>
              <HomeLab />
            </Suspense>
          }
        />
        {/* Reached from inside each app. There is no list, so the bare path leads to the apps. */}
        <Route path="case-studies" element={<Navigate to="/lab/home" replace />} />
        <Route
          path="case-studies/:slug"
          element={
            <Suspense fallback={null}>
              <CaseStudyPage />
            </Suspense>
          }
        />
        <Route element={<RootLayout />}>
          <Route index element={<Home />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </ErrorBoundary>
  );
}

export default App;
