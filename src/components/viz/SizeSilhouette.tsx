import { Smartphone } from "@/data/types";

interface SilhouetteEntry {
  product: Smartphone;
  color: string;
}

/**
 * Phone outlines drawn to true relative scale from the design dimensions in
 * each record (height x width in mm). Pure SVG. Depth is annotated in the
 * legend rather than drawn, for readability.
 */
export default function SizeSilhouette({ entries }: { entries: SilhouetteEntry[] }) {
  const measurable = entries.filter(
    (e) =>
      e.product.design?.dimensions?.height &&
      e.product.design?.dimensions?.width
  );
  if (measurable.length === 0) return null;

  const maxH = Math.max(...measurable.map((e) => e.product.design.dimensions!.height!));

  // px scale: fit the tallest phone in ~340 px, keep aspect identical for all
  const scale = 340 / maxH;
  const gap = 56;
  const widths = measurable.map((e) => e.product.design.dimensions!.width! * scale);
  const totalW =
    widths.reduce((sum, w) => sum + w, 0) + gap * (measurable.length - 1);
  const svgH = 470;
  const topPad = 26;

  const phones = measurable.map((e, i) => {
    const d = e.product.design.dimensions!;
    const w = widths[i];
    const h = d.height! * scale;
    const x0 = widths
      .slice(0, i)
      .reduce((sum, prevW) => sum + prevW + gap, 0);
    return { e, x0, w, h, i };
  });

  return (
    <figure className="my-6" aria-label="Phones drawn to scale">
      <svg
        viewBox={`0 0 ${Math.max(totalW, 200)} ${svgH}`}
        className="w-full"
        role="img"
        aria-label={phones
          .map(
            ({ e }) =>
              `${e.product.fullName}: ${e.product.design.dimensions!.height} mm tall, ${
                e.product.design.dimensions!.width
              } mm wide, ${e.product.design.dimensions?.depth ?? "?"} mm thick, ${e.product.design.weight} g`
          )
          .join(". ")}
      >
        {phones.map(({ e, x0, w, h }) => {
          const radius = Math.min(w * 0.14, 22);
          const camR = Math.min(w * 0.16, 15);
          return (
            <g key={e.product.id}>
              <rect
                x={x0}
                y={topPad}
                width={w}
                height={h}
                rx={radius}
                fill="none"
                stroke={e.color}
                strokeWidth="3"
              />
              {/* screen inset to suggest display area */}
              <rect
                x={x0 + 4}
                y={topPad + 4}
                width={w - 8}
                height={h - 8}
                rx={radius * 0.8}
                fill={e.color}
                opacity="0.08"
              />
              {/* rear camera cluster hint */}
              <circle cx={x0 + w * 0.22} cy={topPad + camR * 1.5} r={camR * 0.28} fill={e.color} opacity="0.55" />
              <circle cx={x0 + w * 0.22 + camR * 0.7} cy={topPad + camR * 1.5} r={camR * 0.22} fill={e.color} opacity="0.4" />
              {/* measurement line: height */}
              <line
                x1={x0 - 12}
                y1={topPad}
                x2={x0 - 12}
                y2={topPad + h}
                stroke="#9ca3af"
                strokeWidth="1"
              />
              <text
                x={x0 - 16}
                y={topPad + h / 2}
                fontSize="11"
                fill="#6b7280"
                textAnchor="end"
                transform={`rotate(-90 ${x0 - 16} ${topPad + h / 2})`}
              >
                {e.product.design.dimensions!.height} mm
              </text>
              {/* label */}
              <text x={x0 + w / 2} y={topPad + h + 18} fontSize="12" fontWeight="600" fill="#1f2937" textAnchor="middle">
                {e.product.model}
              </text>
              <text x={x0 + w / 2} y={topPad + h + 34} fontSize="10" fill="#6b7280" textAnchor="middle">
                {e.product.design.dimensions!.width} × {e.product.design.dimensions?.depth ?? "?"} mm · {e.product.design.weight} g
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption className="text-xs text-text-light mt-1">
        Outlines drawn to scale from the recorded width and height of each device. Screen areas are
        indicative only; bezel sizes are not in the record.
      </figcaption>
    </figure>
  );
}
