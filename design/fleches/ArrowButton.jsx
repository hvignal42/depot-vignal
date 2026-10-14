// Boutons précédent / suivant Rosa. Piste retenue : B (chevron, trait fin), réglée par défaut.
// direction : "left" | "right"
// shape     : "fleche" (pistes A, C, D) | "chevron" (piste B)
// variant   : "trait" (A, B) | "rose" (C) | "plein" (D)
const PATHS = {
  fleche: {
    left:  ["M19 12H5", "M11 6l-6 6 6 6"],
    right: ["M5 12h14", "M13 6l6 6-6 6"],
  },
  chevron: {
    left:  ["M14.5 6l-6 6 6 6"],
    right: ["M9.5 6l6 6-6 6"],
  },
};

export function ArrowIcon({ direction = "left", shape = "chevron", size = 20 }) {
  return (
    <svg
      className="rosa-arrow-icon"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PATHS[shape][direction].map((d) => <path key={d} d={d} />)}
    </svg>
  );
}

export function ArrowButton({
  direction = "left",
  shape = "chevron",
  variant = "trait",
  disabled = false,
  onClick,
  label,
}) {
  return (
    <button
      type="button"
      className={`rosa-arrow rosa-arrow--${variant} rosa-arrow--${direction}`}
      onClick={onClick}
      disabled={disabled}
      aria-label={label ?? (direction === "left" ? "Précédent" : "Suivant")}
    >
      <ArrowIcon direction={direction} shape={shape} />
    </button>
  );
}

// Exemple : la paire précédent / suivant
export function Pager({ canPrev, canNext, onPrev, onNext, ...style }) {
  return (
    <div className="rosa-pager">
      <ArrowButton direction="left" disabled={!canPrev} onClick={onPrev} {...style} />
      <ArrowButton direction="right" disabled={!canNext} onClick={onNext} {...style} />
    </div>
  );
}
