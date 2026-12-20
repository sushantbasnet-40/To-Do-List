
function Notification({ message, type = "error", onClose }) {
  if (!message) return null;

  return (
    <div className={`notification notification-${type}`} role="alert">
      <span>{message}</span>

      <button type="button" onClick={onClose} aria-label="Close notification">
        &times;
      </button>
    </div>
  );
}

export default Notification;
