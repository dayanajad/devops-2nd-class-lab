// One authored arrow set, single stroke weight, used everywhere instead of
// "↗" and "→" text glyphs. `out` = opens elsewhere, `right` = flows into.
export function Arrow({ kind = 'out', className = '' }) {
  return (
    <svg className={`arrow arrow--${kind} ${className}`} viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      {kind === 'out' ? (
        <path d="M5 11 L11 5 M6 5 H11 V10" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <path d="M2.5 8 H13 M9 4 L13 8 L9 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      )}
    </svg>
  );
}
