import { useEffect, useState, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useTheme } from '../context/useTheme';
import {
  getEssentialAssetsForRoute,
  isAssetPreloaded,
  preloadImages,
} from '../utils/preloadImages';
import './RouteProgressBar.css';

export default function RouteProgressBar() {
  const location = useLocation();
  const { theme } = useTheme();
  const [isActive, setIsActive] = useState(false);
  const [progress, setProgress] = useState(0);
  const isFirstMount = useRef(true);
  const activeNavigationId = useRef(0);

  useEffect(() => {
    // Skip on first mount because the GlobalPreloader handles the initial visit
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }

    const navId = ++activeNavigationId.current;
    const essentialAssets = getEssentialAssetsForRoute(location.pathname, theme);
    const unprecached = essentialAssets.filter((url) => !isAssetPreloaded(url));

    // If all essential assets are already cached, no need to show the bar
    if (unprecached.length === 0) {
      return;
    }

    // Start progress
    setIsActive(true);
    setProgress(30);

    const stepTimer = setTimeout(() => {
      if (activeNavigationId.current === navId) {
        setProgress(70);
      }
    }, 120);

    preloadImages(unprecached, ({ percent }) => {
      if (activeNavigationId.current === navId) {
        setProgress(Math.max(70, Math.min(95, percent)));
      }
    }, 3000).finally(() => {
      if (activeNavigationId.current === navId) {
        clearTimeout(stepTimer);
        setProgress(100);

        setTimeout(() => {
          if (activeNavigationId.current === navId) {
            setIsActive(false);
            setTimeout(() => {
              if (activeNavigationId.current === navId) {
                setProgress(0);
              }
            }, 300);
          }
        }, 200);
      }
    });

    return () => {
      clearTimeout(stepTimer);
    };
  }, [location.pathname, theme]);

  return (
    <div
      className={`route-progress-bar-container ${isActive ? 'active' : ''}`}
      aria-hidden="true"
    >
      <div
        className="route-progress-bar-fill"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
