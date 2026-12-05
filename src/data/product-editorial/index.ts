/**
 * Hand-written editorial for a product record. Any section present here
 * replaces the generated prose for that section; omitted sections fall back
 * to the record-based generator. Written by the editor, not assembled from
 * field templates, so each top phone reads differently.
 */
export interface ProductEditorialOverride {
  /** One-sentence lede replacing the record summary under the H1. */
  lede?: string;
  overview?: string[];
  display?: string[];
  performance?: string[];
  camera?: string[];
  battery?: string[];
  software?: string[];
  design?: string[];
  storage?: string[];
  limitations?: string[];
  /** Extra prose appended after the standard sections, for notes unique to this model. */
  notes?: string[];
}

import iphone18ProMax from "./iphone-18-pro-max.json";
import galaxyS26Ultra from "./galaxy-s26-ultra.json";
import pixel11ProXl from "./pixel-11-pro-xl.json";
import oneplus15 from "./oneplus-15.json";
import iphone17e from "./iphone-17e.json";
import pixel10a from "./pixel-10a.json";
import galaxyZFold8 from "./galaxy-z-fold-8.json";
import razrFold from "./razr-fold.json";
import xiaomi17ProMax from "./xiaomi-17-pro-max.json";
import iphoneDuo from "./iphone-duo.json";

export const editorialOverrides: Record<string, ProductEditorialOverride> = {
  "apple-iphone-18-pro-max": iphone18ProMax as ProductEditorialOverride,
  "samsung-galaxy-s26-ultra": galaxyS26Ultra as ProductEditorialOverride,
  "google-pixel-11-pro-xl": pixel11ProXl as ProductEditorialOverride,
  "oneplus-15": oneplus15 as ProductEditorialOverride,
  "apple-iphone-17e": iphone17e as ProductEditorialOverride,
  "google-pixel-10a": pixel10a as ProductEditorialOverride,
  "samsung-galaxy-z-fold-8": galaxyZFold8 as ProductEditorialOverride,
  "motorola-razr-fold": razrFold as ProductEditorialOverride,
  "xiaomi-17-pro-max": xiaomi17ProMax as ProductEditorialOverride,
  "apple-iphone-duo": iphoneDuo as ProductEditorialOverride,
};

export function getEditorialOverride(
  slug: string
): ProductEditorialOverride | undefined {
  return editorialOverrides[slug];
}

/**
 * The list of product slugs that carry hand-written editorial. Used by the
 * product page to badge the section.
 */
export const handWrittenSlugs: string[] = Object.keys(editorialOverrides);
