export default function Toast({ message }) {
  return (
    <div className="toast">
      <span className="toast-mark" aria-hidden="true">✓</span>
      {message}
    </div>
  );
}
