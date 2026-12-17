import './Toast.css';

export default function Toast({ message, visible }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`swiss-toast ${visible ? 'is-visible' : ''}`}
    >
      <span className="swiss-toast-dot" aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
}
