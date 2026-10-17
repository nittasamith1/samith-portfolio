import { useState, useEffect } from 'react';
import { profile } from '../data/profile';
import './GlobalPreloader.css';

export default function GlobalPreloader({
  isLoading = true,
  progress = 0,
  statusMessage = 'Preparing your experience...',
  onFinish,
}) {
  const [isMounted, setIsMounted] = useState(true);
  const [isExiting, setIsExiting] = useState(false);
  const [displayPercent, setDisplayPercent] = useState(0);

  // Clean up any initial static HTML fallback loader once React preloader mounts
  useEffect(() => {
    const staticLoader = document.getElementById('initial-html-loader');
    if (staticLoader) {
      staticLoader.style.opacity = '0';
      setTimeout(() => staticLoader.remove(), 200);
    }
  }, []);

  // Smoothly update percentage display
  useEffect(() => {
    setDisplayPercent((prev) => {
      const target = Math.min(100, Math.max(0, Math.round(progress)));
      return target > prev ? target : prev;
    });
  }, [progress]);

  // Handle loading completion lifecycle
  useEffect(() => {
    if (!isLoading) {
      setDisplayPercent(100);

      // Brief pause at 100% so the completion feels intentional and settled
      const exitTimer = setTimeout(() => {
        setIsExiting(true);

        // Remove from DOM after CSS transition completes
        const unmountTimer = setTimeout(() => {
          setIsMounted(false);
          if (typeof onFinish === 'function') {
            onFinish();
          }
        }, 450);

        return () => clearTimeout(unmountTimer);
      }, 250);

      return () => clearTimeout(exitTimer);
    }
  }, [isLoading, onFinish]);

  if (!isMounted) return null;

  return (
    <div
      className={`preloader-overlay ${isExiting ? 'preloader-exiting' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
    >
      <div className="preloader-content">
        {/* Emblem with spinning gradient ring & pulsing ambient glow */}
        <div className="preloader-emblem-wrap">
          <div className="preloader-ambient-glow" aria-hidden="true" />
          <div className="preloader-spinner-ring" aria-hidden="true" />
          <div className="preloader-badge">
            <span className="preloader-initials">{profile.initials || 'SN'}</span>
          </div>
        </div>

        {/* Branded Identity */}
        <h2 className="preloader-title">
          {profile.name} <span className="gradient-text">Nitta</span>
        </h2>
        <p className="preloader-subtitle">{statusMessage}</p>

        {/* Progress Track & Animated Fill */}
        <div
          className="preloader-progress-track"
          role="progressbar"
          aria-valuenow={displayPercent}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="preloader-progress-fill"
            style={{ width: `${displayPercent}%` }}
          />
        </div>

        {/* Meta row with percentage and status */}
        <div className="preloader-meta-row">
          <span className="preloader-status-tag">
            {displayPercent === 100 ? 'Ready' : 'Optimizing Assets'}
          </span>
          <span className="preloader-percent">{displayPercent}%</span>
        </div>
      </div>
    </div>
  );
}
