import { Smartphone } from "@/data/types";

export interface Distribution {
  count: number;
  min: number;
  max: number;
  median: number;
  p25: number;
  p75: number;
}

function quantile(sorted: number[], q: number): number {
  const pos = (sorted.length - 1) * q;
  const base = Math.floor(pos);
  const rest = pos - base;
  if (sorted[base + 1] !== undefined) {
    return sorted[base] + rest * (sorted[base + 1] - sorted[base]);
  }
  return sorted[base];
}

export function distribution(values: number[]): Distribution | null {
  const clean = values.filter((n) => typeof n === "number" && isFinite(n));
  if (clean.length < 3) return null;
  const sorted = [...clean].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  const median =
    sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];
  return {
    count: sorted.length,
    min: sorted[0],
    max: sorted[sorted.length - 1],
    median,
    p25: quantile(sorted, 0.25),
    p75: quantile(sorted, 0.75),
  };
}

export const VIZ_METRICS = {
  battery: (p: Smartphone) => p.battery?.capacity ?? null,
  weight: (p: Smartphone) => p.design?.weight ?? null,
  price: (p: Smartphone) => p.pricing?.msrp ?? null,
  screen: (p: Smartphone) => p.display?.size ?? null,
  brightness: (p: Smartphone) => p.display?.peakBrightness ?? null,
  wiredCharging: (p: Smartphone) => p.battery?.wiredCharging ?? null,
} as const;

export type VizMetricKey = keyof typeof VIZ_METRICS;

export function metricDistribution(
  products: Smartphone[],
  key: VizMetricKey
): Distribution | null {
  return distribution(products.map(VIZ_METRICS[key]).filter((n): n is number => n !== null));
}

export function metricValue(p: Smartphone, key: VizMetricKey): number | null {
  return VIZ_METRICS[key](p);
}

export const METRIC_LABELS: Record<VizMetricKey, string> = {
  battery: "Battery capacity",
  weight: "Weight",
  price: "Starting price",
  screen: "Screen size",
  brightness: "Peak brightness",
  wiredCharging: "Wired charging",
};

export const METRIC_FORMATTERS: Record<VizMetricKey, (n: number) => string> = {
  battery: (n) => `${Math.round(n).toLocaleString("en-US")} mAh`,
  weight: (n) => `${Math.round(n)} g`,
  price: (n) => `$${Math.round(n).toLocaleString("en-US")}`,
  screen: (n) => `${n.toFixed(1)}"`,
  brightness: (n) => `${Math.round(n).toLocaleString("en-US")} nits`,
  wiredCharging: (n) => `${Math.round(n)}W`,
};

/** Battery capacity in mAh per US dollar, for the value scatter. */
export function mAhPerDollar(p: Smartphone): number | null {
  const cap = p.battery?.capacity;
  const price = p.pricing?.msrp;
  if (!cap || !price) return null;
  return cap / price;
}
