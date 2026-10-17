import { useState, useEffect, useRef } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { useTheme } from './context/useTheme';
import Layout from './components/layout/Layout';
import HomePage from './pages/HomePage';
import ProjectsPage from './pages/ProjectsPage';
import SkillsPage from './pages/SkillsPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import NotFoundPage from './pages/NotFoundPage';
import GlobalPreloader from './components/GlobalPreloader';
import RouteProgressBar from './components/RouteProgressBar';
import {
  getEssentialAssetsForRoute,
  preloadImages,
  preloadSecondaryAssets,
} from './utils/preloadImages';

function PortfolioApp() {
  const { theme } = useTheme();
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [preloaderActive, setPreloaderActive] = useState(true);
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('Preparing your experience...');
  const initialLoadDoneRef = useRef(false);

  useEffect(() => {
    if (initialLoadDoneRef.current) return;
    initialLoadDoneRef.current = true;

    // Identify essential assets for the initial route & theme
    const initialPath = window.location.pathname;
    const essentialAssets = getEssentialAssetsForRoute(initialPath, theme);

    // Initial progress state
    setProgress(15);
    setStatusMessage('Loading core assets...');

    // Preload & decode essential assets
    const preloadPromise = preloadImages(
      essentialAssets,
      ({ percent }) => {
        // Map actual asset progress from 25% to 95%
        const mapped = Math.min(95, Math.max(25, Math.round(20 + percent * 0.75)));
        setProgress(mapped);
      },
      4500
    );

    // Safety timeout: guaranteed fallback so user is never blocked
    const safetyTimeout = setTimeout(() => {
      setProgress(100);
      setStatusMessage('Welcome');
      setIsInitialLoading(false);
    }, 4500);

    preloadPromise
      .then(() => {
        clearTimeout(safetyTimeout);
        setProgress(100);
        setStatusMessage('Welcome');
        setIsInitialLoading(false);

        // Preload secondary assets (opposite theme, avatar) quietly in idle time
        preloadSecondaryAssets(theme);
      })
      .catch(() => {
        clearTimeout(safetyTimeout);
        setProgress(100);
        setIsInitialLoading(false);
      });

    return () => {
      clearTimeout(safetyTimeout);
    };
  }, [theme]);

  return (
    <>
      {preloaderActive && (
        <GlobalPreloader
          isLoading={isInitialLoading}
          progress={progress}
          statusMessage={statusMessage}
          onFinish={() => setPreloaderActive(false)}
        />
      )}

      <BrowserRouter>
        <RouteProgressBar />
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="projects" element={<ProjectsPage />} />
            <Route path="skills" element={<SkillsPage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <PortfolioApp />
    </ThemeProvider>
  );
}
