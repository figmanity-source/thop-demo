const project = (x: number, y: number, z: number): [number, number] => {
  const scale = 58;
  const originX = 790;
  const originY = 300;
  return [
    originX + (x - z) * scale * Math.cos(Math.PI / 6),
    originY - y * scale + (x + z) * scale * 0.5,
  ];
};

const face = (points: Array<[number, number, number]>) =>
  points
    .map((point, index) => {
      const [x, y] = project(...point);
      return `${index === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ") + "Z";

function Prism({
  x0,
  x1,
  y0,
  y1,
  z0,
  z1,
  top,
  side,
  front,
  stroke,
}: {
  x0: number;
  x1: number;
  y0: number;
  y1: number;
  z0: number;
  z1: number;
  top: string;
  side: string;
  front: string;
  stroke: string;
}) {
  return (
    <g className="hs-solid" stroke={stroke} strokeWidth="1.1" strokeLinejoin="round">
      <path fill={side} d={face([[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]])} />
      <path fill={front} d={face([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]])} />
      <path fill={top} d={face([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]])} />
    </g>
  );
}

export function HealthspanFigure() {
  const gap = project(8.4, 0.9, 1.7);
  return (
    <svg className="healthspan-figure" viewBox="0 0 1200 800" aria-hidden="true">
      <Prism x0={0} x1={8.4} y0={0} y1={0.9} z0={0} z1={1.7} top="#e6e5e1" side="#d5d4d0" front="#c8c7c3" stroke="#b9b8b4" />
      <Prism x0={0} x1={5.45} y0={0} y1={2.85} z0={1.7} z1={3.45} top="#d2d1cd" side="#b7b6b2" front="#a9a8a4" stroke="#9a9995" />
      <path className="hs-draw hs-gap-edge" fill="none" d={face([[5.45, 0.9, 0], [8.4, 0.9, 0], [8.4, 0.9, 1.7], [5.45, 0.9, 1.7]])} />
      <path className="hs-mark hs-pivot" d={`M${gap[0] - 3.2} ${gap[1]}h6.4M${gap[0]} ${gap[1] - 3.2}v6.4`} />
    </svg>
  );
}
