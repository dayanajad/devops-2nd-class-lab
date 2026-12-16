// The glowing cat in the middle of the lid. Like a laptop logo that lights up
// when the machine is on, it glows only while the API on EC2 answers.
export function CatMark({ className, title }) {
  return (
    <svg className={className} viewBox="0 0 120 110" role={title ? 'img' : undefined} aria-hidden={title ? undefined : true}>
      {title && <title>{title}</title>}
      <path
        d="M14 46 C12 30 14 14 20 4 C30 8 40 16 46 24 C55 21 65 21 74 24 C80 16 90 8 100 4 C106 14 108 30 106 46 C114 58 114 76 104 88 C92 103 76 108 60 108 C44 108 28 103 16 88 C6 76 6 58 14 46 Z"
        fill="currentColor"
      />
      <g className="cat-face">
        <ellipse cx="42" cy="62" rx="6" ry="8" />
        <ellipse cx="78" cy="62" rx="6" ry="8" />
        <path d="M55 76 L65 76 L60 82 Z" />
        <path d="M60 82 C58 88 52 90 48 87 M60 82 C62 88 68 90 72 87" fill="none" strokeWidth="2.5" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function CatEmblem({ state }) {
  const label =
    state === 'up' ? 'Cat emblem, glowing: the server is up' : state === 'down' ? 'Cat emblem, dark: the server is asleep' : 'Cat emblem, checking the server';
  return (
    <div className="emblem" data-state={state}>
      <CatMark className="emblem-cat" title={label} />
      {state === 'down' && (
        <span className="emblem-zzz" aria-hidden="true">
          z<span>z</span>
          <span>z</span>
        </span>
      )}
    </div>
  );
}
