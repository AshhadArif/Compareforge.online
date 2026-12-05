import { Smartphone } from "@/data/types";
import SpecBand from "./SpecBand";
import SizeSilhouette from "./SizeSilhouette";
import CameraDiagram from "./CameraDiagram";
import ValueScatter from "./ValueScatter";
import { VizMetricKey } from "@/lib/viz-data";

/**
 * The full visual suite for a product page: spec bands against the database,
 * a size silhouette, the camera schematic and the value scatter. All server
 * rendered from the records — no client JavaScript, no third-party assets.
 */
export default function ProductViz({
  product,
  products,
}: {
  product: Smartphone;
  products: Smartphone[];
}) {
  const metrics: VizMetricKey[] = ["battery", "weight", "screen", "wiredCharging"];

  return (
    <section className="mb-12">
      <h2 className="text-xl font-bold text-text mb-2">At a glance, in this database</h2>
      <p className="text-sm text-text-secondary mb-4">
        These figures are computed from the {products.length} phone records this site publishes —
        not from market estimates. Each band shows the lowest and highest value we track, the
        middle half of phones as the shaded band, the median as a dashed tick, and{" "}
        {product.model} as the solid marker.
      </p>
      <div className="bg-white border border-border rounded-xl p-5">
        <div className="grid md:grid-cols-2 gap-x-8">
          {metrics.map((m) => (
            <SpecBand key={m} product={product} products={products} metric={m} />
          ))}
        </div>
      </div>

      <div className="bg-white border border-border rounded-xl p-5 mt-4">
        <h3 className="font-semibold text-text mb-2">Scale drawing</h3>
        <SizeSilhouette entries={[{ product, color: "#1a56db" }]} />
      </div>

      <div className="bg-white border border-border rounded-xl p-5 mt-4">
        <h3 className="font-semibold text-text mb-2">Camera system, from the record</h3>
        <CameraDiagram product={product} />
      </div>

      <div className="bg-white border border-border rounded-xl p-5 mt-4">
        <h3 className="font-semibold text-text mb-2">Price versus battery, whole database</h3>
        <ValueScatter products={products} highlight={[product.id]} height={280} />
      </div>
    </section>
  );
}
