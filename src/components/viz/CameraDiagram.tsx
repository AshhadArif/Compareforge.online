import { Smartphone } from "@/data/types";

/**
 * Schematic rear camera layout: each lens drawn as a circle whose area is
 * proportional to sensor resolution, labelled with aperture and optical
 * zoom. Derived entirely from the product record. Pure SVG.
 */
export default function CameraDiagram({ product }: { product: Smartphone }) {
  const c = product.camera;
  const lenses = [c.main, c.ultrawide, c.telephoto].filter(
    (l): l is NonNullable<typeof l> => Boolean(l?.mp)
  );
  if (lenses.length === 0) return null;

  const labels = [
    { key: c.main ? "Main" : null, lens: c.main },
    { key: c.ultrawide ? "Ultrawide" : null, lens: c.ultrawide },
    { key: c.telephoto ? "Telephoto" : null, lens: c.telephoto },
  ].filter(
    (x): x is { key: string; lens: NonNullable<typeof c.main> } =>
      x.lens !== null && x.lens !== undefined && x.key !== null
  );

  const maxMp = Math.max(...labels.map((x) => x.lens.mp ?? 0));
  const svgW = 620;
  const boxW = svgW / labels.length;
  const cy = 78;

  return (
    <figure className="my-6" aria-label={`${product.fullName} camera system diagram`}>
      <svg
        viewBox={`0 0 ${svgW} 200`}
        className="w-full"
        role="img"
        aria-label={labels
          .map(
            (x) =>
              `${x.key} ${x.lens.mp} megapixels at ${x.lens.aperture}${
                x.lens.opticalZoom ? `, ${x.lens.opticalZoom}x optical zoom` : ""
              }`
          )
          .join(", ")}
      >
        <defs>
          <marker id="cd-arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 z" fill="#9ca3af" />
          </marker>
        </defs>

        {/* camera bump outline */}
        <rect
          x="8"
          y="16"
          width={svgW - 16}
          height="124"
          rx="14"
          fill="#f9fafb"
          stroke="#e5e7eb"
        />
        <text x="18" y="12" fontSize="9" fill="#9ca3af">
          Schematic — lens circle area ∝ megapixels; not a photograph of the device
        </text>

        {labels.map((x, i) => {
          const mp = x.lens.mp ?? 0;
          const r = 14 + 20 * Math.sqrt(mp / (maxMp || 1));
          const cx = boxW * i + boxW / 2;
          const ois = x.lens.ois === true;
          return (
            <g key={x.key}>
              <circle cx={cx} cy={cy} r={r} fill="#e8eefb" stroke="#1a56db" strokeWidth="2" />
              {ois && (
                <circle cx={cx} cy={cy} r={r} fill="none" stroke="#059669" strokeWidth="1.5" strokeDasharray="3 3" />
              )}
              <text x={cx} y={cy + 3} fontSize="10" fontWeight="700" fill="#1a56db" textAnchor="middle">
                {mp}
              </text>
              <text x={cx} y={cy - r - 6} fontSize="11" fontWeight="600" fill="#1f2937" textAnchor="middle">
                {x.key}
              </text>
              <text x={cx} y={cy + r + 16} fontSize="10" fill="#6b7280" textAnchor="middle">
                {x.lens.aperture}
              </text>
              {x.lens.opticalZoom ? (
                <text x={cx} y={cy + r + 30} fontSize="10" fill="#6b7280" textAnchor="middle">
                  {x.lens.opticalZoom}× optical
                  {x.lens.maxZoom ? ` · to ${x.lens.maxZoom}×` : ""}
                </text>
              ) : null}
              <text x={cx} y="132" fontSize="9" fill={ois ? "#059669" : "#9ca3af"} textAnchor="middle">
                {ois ? "OIS stabilised" : "no OIS in record"}
              </text>
            </g>
          );
        })}

        {/* zoom reach bar */}
        {c.telephoto?.opticalZoom && (
          <g>
            <line x1="40" y1="152" x2={svgW - 40} y2="152" stroke="#e5e7eb" strokeWidth="2" markerEnd="url(#cd-arrow)" />
            <text x="40" y="168" fontSize="9" fill="#9ca3af">
              1×
            </text>
            <text x={svgW - 40} y="168" fontSize="9" fill="#9ca3af" textAnchor="end">
              {c.telephoto.maxZoom ?? c.telephoto.opticalZoom}× hybrid reach
            </text>
            <line
              x1="40"
              y1="152"
              x2={40 + ((c.telephoto.opticalZoom - 1) / ((c.telephoto.maxZoom ?? c.telephoto.opticalZoom) - 1 || 1)) * (svgW - 80)}
              y2="152"
              stroke="#1a56db"
              strokeWidth="3"
            />
            <text
              x={40 + ((c.telephoto.opticalZoom - 1) / ((c.telephoto.maxZoom ?? c.telephoto.opticalZoom) - 1 || 1)) * (svgW - 80)}
              y="146"
              fontSize="9"
              fill="#1a56db"
              textAnchor="middle"
            >
              optical {c.telephoto.opticalZoom}×
            </text>
          </g>
        )}

        {c.front?.mp && (
          <text x={svgW / 2} y="188" fontSize="10" fill="#6b7280" textAnchor="middle">
            Front: {c.front.mp} MP {c.front.aperture} {c.front.features?.length ? `· ${c.front.features.join(", ")}` : ""}
          </text>
        )}
      </svg>
      <figcaption className="text-xs text-text-light mt-1">
        Lens circles scale with recorded resolution; the dashed ring marks optical stabilisation.
        Video tops out at {c.video ? `${c.video.maxResolution} ${c.video.maxFps}fps` : "n/a in record"}.
      </figcaption>
    </figure>
  );
}
