import { CheckCircle2 } from 'lucide-react';
import './Toast.css';

export default function Toast({ message, visible }) {
  if (!visible) return null;

  return (
    <div className={`toast-container ${visible ? 'show' : ''}`} role="status" aria-live="polite">
      <CheckCircle2 size={18} className="toast-icon" />
      <span className="toast-message">{message}</span>
    </div>
  );
}
