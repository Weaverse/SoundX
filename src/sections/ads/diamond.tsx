import { useId } from "react";

const PAINTS = {
  "blue-diamond": {
    color: "#8CACB7",
    transform: [-0.0922, 0.2974, 0.3974, -0.2974, -0.1284, 0.7129],
  },
  "beige-diamond": {
    color: "#CAB5A7",
    transform: [0.2334, 0.0542, 0.4157, -0.0542, 0.325, 0.4212],
  },
};

const QUADRANTS = [
  { path: "M .5 .5 L 0 .5 L .5 0 Z", x: 0.25, y: 0.25 },
  { path: "M .5 .5 L .5 0 L 1 .5 Z", x: 0.75, y: 0.25 },
  { path: "M .5 .5 L 1 .5 L .5 1 Z", x: 0.75, y: 0.75 },
  { path: "M .5 .5 L .5 1 L 0 .5 Z", x: 0.25, y: 0.75 },
] as const;

function toCardSpace([a, b, tx, c, d, ty]: number[]) {
  // Figma's matrix maps the normalized card into gradient space. SVG needs
  // the inverse to place the diamond, drawn in gradient space, on the card.
  let det = a * d - b * c;
  return `matrix(${[
    d / det,
    -c / det,
    -b / det,
    a / det,
    (b * ty - d * tx) / det,
    (c * tx - a * ty) / det,
  ].join(" ")})`;
}

export function AdDiamond({ paint }: { paint: keyof typeof PAINTS }) {
  let id = useId();
  let { color, transform } = PAINTS[paint];

  return (
    <svg
      aria-hidden="true"
      className="soundx-ads__background soundx-ads__media"
      viewBox="0 0 1 1"
      preserveAspectRatio="none"
    >
      <defs>
        {QUADRANTS.map(({ path, x, y }, index) => (
          <linearGradient
            key={path}
            id={`${id}-${index}`}
            gradientUnits="userSpaceOnUse"
            x1={0.5}
            y1={0.5}
            x2={x}
            y2={y}
          >
            <stop offset="0" stopColor={color} />
            <stop offset="1" stopColor="#1F124B" stopOpacity={0} />
          </linearGradient>
        ))}
      </defs>
      <g transform={toCardSpace(transform)}>
        {QUADRANTS.map(({ path }, index) => (
          <path key={path} d={path} fill={`url(#${id}-${index})`} />
        ))}
      </g>
    </svg>
  );
}
