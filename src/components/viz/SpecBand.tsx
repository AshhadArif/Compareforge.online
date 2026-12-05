import { Smartphone } from "@/data/types";
import {
  METRIC_FORMATTERS,
  METRIC_LABELS,
  VizMetricKey,
  distribution,
  metricValue,
} from "@/lib/viz-data";

/**
 * A horizontal band chart: where one product sits in the range of all phones
 * in this database for a given metric. Shows min → max with an interquartile
 * band, the median tick, and the product's marker. Pure SVG, no client JS.
 */
export default function SpecBand({
  product,
  products,
  metric,
  accent = "#1a56db",
}: {
  product: Smartphone;
  products: Smartphone[];
  metric: VizMetricKey;
  accent?: string;
}) {
  const value = metricValue(product, metric);
  const dist = distribution(
    products
      .map((p) => metricValue(p, metric))
      .filter((n): n is number => n !== null)
  );
  if (value === null || !dist) return null;

  const span = dist.max - dist.min || 1;
  const pct = (n: number) => ((n - dist.min) / span) * 100;
  const clamped = Math.max(0, Math.min(100, pct(value)));
  const fmt = METRIC_FORMATTERS[metric];

  return (
    <figure className="mb-5" aria-label={`${METRIC_LABELS[metric]} position in database`}>
      <figcaption className="flex justify-between text-xs text-text-secondary mb-1">
        <span className="font-medium text-text">{METRIC_LABELS[metric]}</span>
        <span className="font-semibold" style={{ color: accent }}>
          {fmt(value)}
        </span>
      </figcaption>
      <svg
        viewBox="0 0 300 34"
        className="w-full h-9"
        role="img"
        aria-label={`${product.fullName} at ${fmt(value)}, database range ${fmt(dist.min)} to ${fmt(
          dist.max
        )}, median ${fmt(dist.median)}, from ${dist.count} phones`}
      >
        {/* track */}
        <rect x="2" y="14" width="296" height="6" rx="3" fill="#e5e7eb" />
        {/* interquartile band */}
        <rect
          x={2 + (pct(dist.p25) / 100) * 296}
          y="14"
          width={((pct(dist.p75) - pct(dist.p25)) / 100) * 296}
          height="6"
          rx="3"
          fill="#c7d2fe"
        />
        {/* median tick */}
        <line
          x1={2 + (pct(dist.median) / 100) * 296}
          y1="10"
          x2={2 + (pct(dist.median) / 100) * 296}
          y2="24"
          stroke="#6b7280"
          strokeWidth="2"
          strokeDasharray="2 2"
        />
        {/* product marker */}
        <circle
          cx={2 + (clamped / 100) * 296}
          cy="17"
          r="6"
          fill={accent}
          stroke="#fff"
          strokeWidth="2"
        />
        <text x="2" y="8" fontSize="8" fill="#9ca3af">
          {fmt(dist.min)}
        </text>
        <text x="298" y="8" fontSize="8" fill="#9ca3af" textAnchor="end">
          {fmt(dist.max)}
        </text>
        <text x="2" y="33" fontSize="7" fill="#9ca3af">
          lowest of {dist.count} tracked
        </text>
        <text x="298" y="33" fontSize="7" fill="#9ca3af" textAnchor="end">
          highest
        </text>
      </svg>
      <p className="sr-only">
        Dashed tick marks the median ({fmt(dist.median)}). The shaded band covers the middle half
        of phones we track. {product.fullName} sits at {fmt(value)}.
      </p>
    </figure>
  );
}
