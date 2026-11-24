const rays = Array.from({ length: 16 }, (_, index) => {
  const spread = -280 + index * 42;
  return { x: 40 + index * 78, y: 760 + spread * 0.15 };
});

export function HealthspanTechnicalGrid() {
  return (
    <svg className="healthspan-grid" viewBox="0 0 1200 800" aria-hidden="true">
      {rays.map((ray) => (
        <line key={`${ray.x}-${ray.y}`} className="hs-draw hs-ray" x1="1160" y1="220" x2={ray.x} y2={ray.y} />
      ))}
      <line className="hs-draw hs-guide" x1="40" y1="210" x2="1160" y2="210" />
      <line className="hs-draw hs-guide" x1="40" y1="400" x2="1160" y2="400" />
      <line className="hs-draw hs-guide" x1="40" y1="590" x2="1160" y2="590" />
      <line className="hs-draw hs-guide" x1="860" y1="36" x2="860" y2="760" />
      <g className="healthspan-grid-rings">
        <circle className="hs-draw hs-ring" cx="860" cy="390" r="78" />
        <circle className="hs-draw hs-ring" cx="860" cy="390" r="156" />
        <circle className="hs-draw hs-ring" cx="860" cy="390" r="248" />
        <circle className="hs-draw hs-ring" cx="860" cy="390" r="352" />
      </g>
      <path className="hs-mark" d="M858 208h4M860 206v4" />
      <path className="hs-mark" d="M1014 388h4M1016 386v4" />
      <path className="hs-mark" d="M858 588h4M860 586v4" />
      <path className="hs-mark" d="M702 388h4M704 386v4" />
    </svg>
  );
}
