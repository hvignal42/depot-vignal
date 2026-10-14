import { useId } from "react";

// Cloche de notifications Rosa. Le trait suit la couleur du texte (currentColor).
// unread : ajoute la pastille rose, détourée par un vrai vide (fonctionne sur tous les fonds).
export function BellIcon({ size = 24, unread = false, className = "" }) {
  const maskId = useId();
  return (
    <svg
      className={`rosa-bell ${className}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      {unread && (
        <mask id={maskId}>
          <rect width="24" height="24" fill="#fff" />
          <circle cx="18.6" cy="4.9" r="4.3" fill="#000" />
        </mask>
      )}
      <g
        mask={unread ? `url(#${maskId})` : undefined}
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 3.5c-3.3 0-5.6 2.6-5.6 5.9v2.8c0 1.1-.4 2.1-1.2 2.8l-.6.6c-.5.5-.1 1.4.6 1.4h13.6c.7 0 1.1-.9.6-1.4l-.6-.6c-.8-.7-1.2-1.7-1.2-2.8V9.4c0-3.3-2.3-5.9-5.6-5.9z" />
        <path d="M10 19.3c.4.8 1.1 1.2 2 1.2s1.6-.4 2-1.2" />
      </g>
      {unread && <circle cx="18.6" cy="4.9" r="2.8" fill="var(--rosa-accent, #E5487A)" />}
    </svg>
  );
}

// Exemple de bouton accessible
export function NotificationButton({ unread, count = 0, onClick }) {
  return (
    <button
      type="button"
      className="rosa-bell-btn"
      onClick={onClick}
      aria-label={unread ? `Notifications, ${count} non lue${count > 1 ? "s" : ""}` : "Notifications"}
    >
      <BellIcon unread={unread} />
    </button>
  );
}
