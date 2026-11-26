import { THOP_ANCHORS } from "./thopInfographicMotion";

export function ThopInfographic() {
  return (
    <svg className="thop-infographic" aria-hidden="true">
      <g data-thop-effects>
        <path data-scan />
        <path data-orbit />
        <g data-particles>
          {Array.from({ length: 9 }, (_, index) => <circle key={index} />)}
        </g>
      </g>
      {THOP_ANCHORS.map(({ label }) => (
        <g key={label} data-anchor>
          <path pathLength="1" />
          <circle data-pulse />
          <circle data-point r="2.4" />
          <text dy=".32em">{label}</text>
        </g>
      ))}
    </svg>
  );
}
