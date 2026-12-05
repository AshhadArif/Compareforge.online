import { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          // Any URL carrying a query string — shareable tool/comparison result states are
          // also marked noindex client-side, so parameterised variants never compete with
          // the clean canonical URL in the index.
          "/*?",
          "/api/",
          "/admin/",
        ],
      },
      {
        // AdSense/ad crawlers must not inherit the query-string or admin disallows above.
        // Mediapartners-Google uses query parameters to match page content to ads, so an
        // explicit full-access group keeps ad targeting crawlable while the general "*"
        // group still keeps parameterised variants out of the search index.
        userAgent: ["Mediapartners-Google", "AdsBot-Google"],
        allow: "/",
      },
    ],
    sitemap: "https://compareforge.online/sitemap.xml",
  };
}
