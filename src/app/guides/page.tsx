import type { Metadata } from "next";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import AuthorByline from "@/components/AuthorByline";
import TrustNote from "@/components/TrustNote";
import GuideCard from "@/components/GuideCard";
import { guides } from "@/lib/guides";

export const metadata: Metadata = {
  title: "Research Guides",
  description:
    "Learn about smartphone features, specifications, and buying considerations with our research guides.",
  alternates: {
    canonical: "/guides",
  },
  openGraph: {
    title: "Research Guides | CompareForge",
    description:
      "Learn about smartphone features, specifications, and buying considerations with our research guides.",
    url: "https://compareforge.online/guides",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "CompareForge Research Guides",
      },
    ],
  },
};

export default function GuidesPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumbs items={[{ label: "Guides" }]} />

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text">Research Guides</h1>
        <p className="mt-2 text-text-secondary">
          Understand features, specifications, and what matters when choosing a product.
        </p>
        <p className="mt-2 text-sm text-text-secondary max-w-3xl">
          {guides.length} research guides explain technical concepts in plain language, cover what
          specifications actually mean and how to read them, and give practical advice for making
          informed buying decisions. Every guide ends with a direct link to the comparison or tool
          that applies the idea to real products — so you can move from “what does this spec mean?”
          to “which of these two is the better buy” without leaving the site.
        </p>
        <p className="mt-2 text-sm text-text-secondary max-w-3xl">
          All guides are written and reviewed by{" "}
          <a href="/about" className="text-primary hover:underline">
            Fahad
          </a>
          , CompareForge&apos;s founder and editor. Where a guide uses numbers, they come from
          records in our own database with source notes and confidence labels — not manufacturer
          marketing copy. We do not run lab tests; we explain the limits of the information we
          use. The sourcing rules are on the{" "}
          <a href="/methodology" className="text-primary hover:underline">
            Methodology page
          </a>
          .
        </p>
        <div className="mt-4">
          <AuthorByline kind="Guides index" />
        </div>
      </div>

      <h2 className="text-xl font-bold text-text mb-4">All Research Guides</h2>

      <div className="grid sm:grid-cols-2 gap-6">
        {guides.map((guide) => (
          <GuideCard
            key={guide.slug}
            title={guide.title}
            slug={guide.slug}
            description={guide.description}
          />
        ))}
      </div>

      <TrustNote variant="guide" />
    </div>
  );
}
