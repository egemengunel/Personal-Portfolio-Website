import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { ErrorBoundary } from './components/ErrorBoundary';
import RootLayout from './layouts/RootLayout';
import Home from './pages/Home';

const CaseStudiesIndex = lazy(() => import('./pages/CaseStudiesIndex'));
const CaseStudyDetail = lazy(() => import('./pages/CaseStudyDetail'));
const NotFound = lazy(() => import('./pages/NotFound'));
const LayoutLab = lazy(() => import('./pages/LayoutLab'));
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
        <Route element={<RootLayout />}>
          <Route index element={<Home />} />
          <Route path="case-studies" element={<CaseStudiesIndex />} />
          <Route path="case-studies/:slug" element={<CaseStudyDetail />} />
          {/* Throwaway layout comparison — not linked from the nav. */}
          <Route path="lab" element={<LayoutLab />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </ErrorBoundary>
  );
}

export default App;
