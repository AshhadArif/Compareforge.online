import { Smartphone } from "@/data/types";
import { mAhPerDollar } from "@/lib/viz-data";

/**
 * Price vs battery-capacity scatter of every phone in the database, with the
 * current product(s) highlighted. Built at render time from the records, so
 * it updates whenever the database does. Pure SVG.
 */
export default function ValueScatter({
  products,
  highlight,
  height = 300,
}: {
  products: Smartphone[];
  highlight: string[];
  height?: number;
}) {
  const points = products
    .filter((p) => p.pricing?.msrp && p.battery?.capacity)
    .map((p) => ({
      p,
      x: p.pricing.msrp!,
      y: p.battery.capacity!,
      hi: highlight.includes(p.id),
    }));
  if (points.length < 4) return null;

  const W = 560;
  const H = height;
  const padL = 56;
  const padB = 44;
  const padT = 16;
  const padR = 96;

  const xMin = Math.min(...points.map((d) => d.x));
  const xMax = Math.max(...points.map((d) => d.x));
  const yMin = Math.min(...points.map((d) => d.y));
  const yMax = Math.max(...points.map((d) => d.y));
  const sx = (v: number) => padL + ((v - xMin) / (xMax - xMin || 1)) * (W - padL - padR);
  const sy = (v: number) => H - padB - ((v - yMin) / (yMax - yMin || 1)) * (H - padB - padT);

  const hiPoints = points.filter((d) => d.hi);

  const xTicks = [xMin, (xMin + xMax) / 2, xMax];
  const yTicks = [yMin, (yMin + yMax) / 2, yMax];

  return (
    <figure className="my-6" aria-label="Price versus battery capacity across the database">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full"
        role="img"
        aria-label={`Scatter of ${points.length} phones: price on the horizontal axis from $${Math.round(
          xMin
        )} to $${Math.round(xMax)}, battery capacity on the vertical axis from ${Math.round(
          yMin
        )} to ${Math.round(yMax)} milliamp hours. ${hiPoints
          .map((d) => `${d.p.fullName} at $${d.p.pricing.msrp} and ${d.p.battery.capacity} mAh`)
          .join("; ")}`}
      >
        {/* grid */}
        {yTicks.map((t) => (
          <g key={t}>
            <line x1={padL} y1={sy(t)} x2={W - padR} y2={sy(t)} stroke="#f3f4f6" strokeWidth="1" />
            <text x={padL - 8} y={sy(t) + 3} fontSize="9" fill="#9ca3af" textAnchor="end">
              {Math.round(t).toLocaleString("en-US")}
            </text>
          </g>
        ))}
        {xTicks.map((t) => (
          <text key={t} x={sx(t)} y={H - padB + 16} fontSize="9" fill="#9ca3af" textAnchor="middle">
            ${Math.round(t).toLocaleString("en-US")}
          </text>
        ))}
        <text x={padL + (W - padL - padR) / 2} y={H - 8} fontSize="10" fill="#6b7280" textAnchor="middle">
          Launch price (USD)
        </text>
        <text
          x="14"
          y={padT + (H - padB - padT) / 2}
          fontSize="10"
          fill="#6b7280"
          textAnchor="middle"
          transform={`rotate(-90 14 ${padT + (H - padB - padT) / 2})`}
        >
          Battery (mAh)
        </text>

        {/* non-highlighted points */}
        {points
          .filter((d) => !d.hi)
          .map((d) => (
            <circle key={d.p.id} cx={sx(d.x)} cy={sy(d.y)} r="3.5" fill="#c7d2fe" opacity="0.85">
              <title>{`${d.p.fullName} — $${d.p.pricing.msrp}, ${d.p.battery.capacity} mAh`}</title>
            </circle>
          ))}

        {/* highlighted points */}
        {hiPoints.map((d, i) => (
          <g key={d.p.id}>
            <circle cx={sx(d.x)} cy={sy(d.y)} r="7" fill="#1a56db" stroke="#fff" strokeWidth="2">
              <title>{`${d.p.fullName} — $${d.p.pricing.msrp}, ${d.p.battery.capacity} mAh`}</title>
            </circle>
            <text
              x={sx(d.x) + 10}
              y={sy(d.y) - (i % 2 === 0 ? 4 : -10)}
              fontSize="9.5"
              fontWeight="600"
              fill="#1f2937"
            >
              {d.p.model}
            </text>
          </g>
        ))}
      </svg>
      <figcaption className="text-xs text-text-light mt-1">
        Every phone in this database ({points.length} with both a price and a battery figure),
        plotted from the records on this site. Hover a point for the exact pair of values. {hiPoints.length === 1 &&
          `The highlighted model returns ${
            mAhPerDollar(hiPoints[0].p) ? mAhPerDollar(hiPoints[0].p)!.toFixed(1) : "n/a"
          } mAh per dollar of launch price.`}
      </figcaption>
    </figure>
  );
}
