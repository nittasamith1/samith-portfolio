import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import './RouteProgressBar.css';

export default function RouteProgressBar() {
  const location = useLocation();
  const [scrollPercent, setScrollPercent] = useState(0);

  useEffect(() => {
    const updateScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollPercent(0);
        return;
      }
      setScrollPercent(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, [location.pathname]);

  return (
    <div className="swiss-scroll-bar-track" aria-hidden="true">
      <div
        className="swiss-scroll-bar-fill"
        style={{ width: `${scrollPercent}%` }}
      />
    </div>
  );
}
