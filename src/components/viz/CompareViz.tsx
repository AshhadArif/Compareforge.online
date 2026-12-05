import { Smartphone } from "@/data/types";
import SizeSilhouette from "./SizeSilhouette";
import ValueScatter from "./ValueScatter";
import SpecBand from "./SpecBand";
import { VizMetricKey } from "@/lib/viz-data";

/**
 * Visual suite for a one-vs-one comparison page: both phones drawn to scale,
 * mirrored spec bands, and both highlighted on the price/battery scatter.
 */
export default function CompareViz({
  productA,
  productB,
  products,
}: {
  productA: Smartphone;
  productB: Smartphone;
  products: Smartphone[];
}) {
  const metrics: VizMetricKey[] = ["battery", "weight", "screen", "price"];

  return (
    <section className="mb-10">
      <h2 className="text-xl font-bold text-text mb-2">The two records, drawn side by side</h2>
      <p className="text-sm text-text-secondary mb-4">
        Computed at build time from the specification records on this site. Nothing here is
        estimated: every position, outline and dot comes from a published field.
      </p>

      <div className="bg-white border border-border rounded-xl p-5 mb-4">
        <h3 className="font-semibold text-text mb-2">True relative size</h3>
        <SizeSilhouette
          entries={[
            { product: productA, color: "#1a56db" },
            { product: productB, color: "#059669" },
          ]}
        />
      </div>

      <div className="grid md:grid-cols-2 gap-4 mb-4">
        <div className="bg-white border border-border rounded-xl p-5">
          <h3 className="font-semibold text-text mb-3">{productA.model}</h3>
          {metrics.map((m) => (
            <SpecBand key={m} product={productA} products={products} metric={m} accent="#1a56db" />
          ))}
        </div>
        <div className="bg-white border border-border rounded-xl p-5">
          <h3 className="font-semibold text-text mb-3">{productB.model}</h3>
          {metrics.map((m) => (
            <SpecBand key={m} product={productB} products={products} metric={m} accent="#059669" />
          ))}
        </div>
      </div>

      <div className="bg-white border border-border rounded-xl p-5">
        <h3 className="font-semibold text-text mb-2">Both phones on the price / battery map</h3>
        <ValueScatter products={products} highlight={[productA.id, productB.id]} height={280} />
      </div>
    </section>
  );
}
