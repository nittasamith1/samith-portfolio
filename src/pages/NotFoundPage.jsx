import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="section" style={{ textAlign: 'center', padding: '120px 24px' }}>
      <span className="section-tag">404 Error</span>
      <h1 className="section-title" style={{ fontSize: '72px', margin: '20px 0' }}>
        Page <span className="gradient-text">Not Found</span>
      </h1>
      <p className="section-subtitle" style={{ marginBottom: '32px' }}>
        The page you are looking for doesn't exist or has moved.
      </p>
      <Link to="/" className="btn-primary">
        <Home size={18} />
        <span>Return to Homepage</span>
      </Link>
    </div>
  );
}
