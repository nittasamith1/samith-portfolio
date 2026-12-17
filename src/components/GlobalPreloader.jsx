import { useState, useEffect } from 'react';
import { profile } from '../data/profile';
import './GlobalPreloader.css';

export default function GlobalPreloader({
  isLoading = true,
  progress = 0,
  onFinish,
}) {
  const [isMounted, setIsMounted] = useState(true);
  const [isExiting, setIsExiting] = useState(false);

  const clampedPercent = isLoading
    ? Math.min(99, Math.max(0, Math.round(progress)))
    : 100;

  useEffect(() => {
    const staticLoader = document.getElementById('initial-html-loader');
    if (staticLoader) {
      staticLoader.style.opacity = '0';
      setTimeout(() => staticLoader.remove(), 180);
    }
  }, []);

  useEffect(() => {
    if (!isLoading) {
      let unmountTimer;
      const exitTimer = setTimeout(() => {
        setIsExiting(true);
        unmountTimer = setTimeout(() => {
          setIsMounted(false);
          if (typeof onFinish === 'function') {
            onFinish();
          }
        }, 320);
      }, 180);

      return () => {
        clearTimeout(exitTimer);
        if (unmountTimer) clearTimeout(unmountTimer);
      };
    }
  }, [isLoading, onFinish]);

  if (!isMounted) return null;

  return (
    <div
      className={`swiss-preloader ${isExiting ? 'is-exiting' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
    >
      <div className="swiss-preloader-inner">
        <div className="swiss-preloader-meta">
          <span>{profile.firstName} {profile.lastName}</span>
          <span>{clampedPercent}%</span>
        </div>

        <div
          className="swiss-preloader-track"
          role="progressbar"
          aria-valuenow={clampedPercent}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="swiss-preloader-fill"
            style={{ width: `${clampedPercent}%` }}
          />
        </div>

        <div className="swiss-preloader-sub">
          <span>AI &amp; Backend Engineering</span>
          <span>{clampedPercent === 100 ? 'Ready' : 'Loading'}</span>
        </div>
      </div>
    </div>
  );
}
