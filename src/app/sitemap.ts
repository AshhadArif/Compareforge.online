import { MetadataRoute } from "next";
import { comparisons } from "@/lib/comparisons";
import { guides } from "@/lib/guides";
import { products } from "@/lib/products";
import { getBuiltToolRoutes } from "@/lib/tools";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://compareforge.online";

  const staticPages = [
    { url: baseUrl, changeFrequency: "weekly" as const, priority: 1 },
    { url: `${baseUrl}/compare`, changeFrequency: "weekly" as const, priority: 0.9 },
    { url: `${baseUrl}/compare/phones`, changeFrequency: "weekly" as const, priority: 0.9 },
    { url: `${baseUrl}/compare/phone-size-comparison`, changeFrequency: "weekly" as const, priority: 0.8 },
    { url: `${baseUrl}/compare/laptops`, changeFrequency: "weekly" as const, priority: 0.8 },
    { url: `${baseUrl}/compare/tablets`, changeFrequency: "weekly" as const, priority: 0.8 },
    { url: `${baseUrl}/compare/monitors`, changeFrequency: "weekly" as const, priority: 0.7 },
    { url: `${baseUrl}/compare/cameras`, changeFrequency: "weekly" as const, priority: 0.7 },
    { url: `${baseUrl}/compare/headphones`, changeFrequency: "weekly" as const, priority: 0.7 },
    { url: `${baseUrl}/cpu-comparison`, changeFrequency: "weekly" as const, priority: 0.7 },
    { url: `${baseUrl}/gpu-comparison`, changeFrequency: "weekly" as const, priority: 0.7 },
    { url: `${baseUrl}/tv-comparison`, changeFrequency: "weekly" as const, priority: 0.7 },
    { url: `${baseUrl}/smartwatch-comparison`, changeFrequency: "weekly" as const, priority: 0.7 },
    { url: `${baseUrl}/projector-comparison`, changeFrequency: "weekly" as const, priority: 0.7 },
    { url: `${baseUrl}/printer-comparison`, changeFrequency: "weekly" as const, priority: 0.7 },
    { url: `${baseUrl}/gaming-monitor-comparison`, changeFrequency: "weekly" as const, priority: 0.7 },
    { url: `${baseUrl}/phone-camera-comparison`, changeFrequency: "weekly" as const, priority: 0.7 },
    { url: `${baseUrl}/compare/iphone-vs-samsung`, changeFrequency: "weekly" as const, priority: 0.8 },
    { url: `${baseUrl}/compare/pixel-vs-iphone`, changeFrequency: "weekly" as const, priority: 0.8 },
    { url: `${baseUrl}/best-phones`, changeFrequency: "weekly" as const, priority: 0.8 },
    { url: `${baseUrl}/products`, changeFrequency: "weekly" as const, priority: 0.9 },
    { url: `${baseUrl}/categories`, changeFrequency: "weekly" as const, priority: 0.8 },
    { url: `${baseUrl}/categories/smartphones`, changeFrequency: "weekly" as const, priority: 0.8 },
    { url: `${baseUrl}/categories/foldable-phones`, changeFrequency: "weekly" as const, priority: 0.7 },
    { url: `${baseUrl}/categories/budget-phones`, changeFrequency: "weekly" as const, priority: 0.7 },
    { url: `${baseUrl}/guides`, changeFrequency: "monthly" as const, priority: 0.7 },
    { url: `${baseUrl}/methodology`, changeFrequency: "monthly" as const, priority: 0.6 },
    { url: `${baseUrl}/site-updates`, changeFrequency: "monthly" as const, priority: 0.5 },
    { url: `${baseUrl}/about`, changeFrequency: "monthly" as const, priority: 0.5 },
    { url: `${baseUrl}/contact`, changeFrequency: "monthly" as const, priority: 0.4 },
    { url: `${baseUrl}/privacy-policy`, changeFrequency: "monthly" as const, priority: 0.3 },
    { url: `${baseUrl}/terms`, changeFrequency: "monthly" as const, priority: 0.3 },
    { url: `${baseUrl}/cookie-policy`, changeFrequency: "monthly" as const, priority: 0.3 },
    { url: `${baseUrl}/disclaimer`, changeFrequency: "monthly" as const, priority: 0.3 },
    { url: `${baseUrl}/report-an-error`, changeFrequency: "monthly" as const, priority: 0.3 },
  ];

  // Tools hub + registry-driven tool landings (built tools only; no dynamic states)
  const toolPages = [
    { url: `${baseUrl}/tools`, changeFrequency: "weekly" as const, priority: 0.9 },
    ...getBuiltToolRoutes().map((route) => ({
      url: `${baseUrl}${route}`,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
  ];

  const comparisonPages = comparisons.map((c) => ({
    url: `${baseUrl}/compare/${c.slug}`,
    lastModified: new Date(c.lastUpdated),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const productPages = products.map((p) => ({
    url: `${baseUrl}/products/${p.slug}`,
    lastModified: new Date(p.lastUpdated),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const guidePages = guides.map((g) => ({
    url: `${baseUrl}/guides/${g.slug}`,
    lastModified: new Date(g.lastUpdated),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticPages, ...toolPages, ...comparisonPages, ...productPages, ...guidePages];
}
