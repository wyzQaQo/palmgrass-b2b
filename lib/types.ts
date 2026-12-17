export type Locale = 'en' | 'ru' | 'es' | 'it';

export type LocalizedString = Record<Locale, string>;

export interface PackagingSpec {
  lengthCm: number;
  widthCm: number;
  heightCm: number;
  weightKg: number;
  piecesPerCarton: number;
}

export interface Certification {
  id: string;
  title: LocalizedString;
  description: LocalizedString;
}

export interface Category {
  id: string;
  slug: string;
  name: LocalizedString;
  description: LocalizedString;
  image: string;
  brand?: string;
}

export interface ProductSpec {
  label: LocalizedString;
  value: LocalizedString;
}

/**
 * Per-locale copy: a locale is only rendered when it has its own text, never
 * backfilled with English, so copy can ship one locale at a time.
 */
export type LocaleText = Partial<LocalizedString>;

/** Scenario an answer engine can quote on its own (GEO use-case block). */
export interface ProductUseCase {
  scenario: LocaleText;
  detail: LocaleText;
}

/** One row of the head-to-head table against the incumbent material. */
export interface ProductComparisonRow {
  dimension: LocaleText;
  ours: LocaleText;
  alternative: LocaleText;
}

export interface ProductComparison {
  ours_label: LocaleText;
  alternative_label: LocaleText;
  rows: ProductComparisonRow[];
}

/** One long-form H2 section of per-locale SEO copy on the product page. */
export interface ProductSeoBlock {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

/** Page-level SEO overrides for a single locale. */
export interface ProductSeoOverride {
  /** <title> override (still clamped by buildMetadata). */
  title?: string;
  /** H1 override. */
  h1?: string;
  /** Meta description override. */
  metaDescription?: string;
  /** Extra H2 sections rendered after the comparison block. */
  blocks?: ProductSeoBlock[];
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: LocalizedString;
  description: LocalizedString;
  shortDescription: LocalizedString;
  /** 可选 SEO 关键词 */
  seoKeywords?: LocalizedString;
  categoryId: string;
  brand: string;
  priceMin: number;
  priceMax: number;
  images: string[];
  /** Localized alt text describing the product photo (SEO + accessibility). */
  imageAlt?: LocalizedString;
  /**
   * 'white' marks photos shot on a pure white background so the UI can blend
   * them into the themed surface instead of showing a stark white box.
   */
  imageBackdrop?: 'white';
  specs: ProductSpec[];
  packaging: PackagingSpec;
  installationGuide: LocalizedString;
  certifications: Certification[];
  /** GEO: self-contained 40-60 word answer rendered under the H1 (falls back to description when the locale has no copy). */
  answer_lead?: LocaleText;
  /** GEO: scenarios the product is specified for. */
  use_cases?: ProductUseCase[];
  /** GEO: comparison against the incumbent material (natural thatch). */
  comparison?: ProductComparison;
  /** Long-form SEO copy per locale; a locale without an entry keeps the default template. */
  seo?: Partial<Record<Locale, ProductSeoOverride>>;
  featured?: boolean;
  tags?: string[];
}

export interface FaqItem {
  id: string;
  question: LocalizedString;
  answer: LocalizedString;
  category?: 'general' | 'product' | 'installation';
}

export interface Project {
  id: string;
  slug: string;
  title: LocalizedString;
  region: LocalizedString;
  summary: LocalizedString;
  image: string;
  featured?: boolean;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: LocalizedString;
  excerpt: LocalizedString;
  /** 每语言 SEO 关键词，用于 meta keywords */
  keywords?: LocalizedString;
  coverImage: string;
  publishedAt: string;
  updatedAt?: string;
  author: string;
  contentFile: string;
}

export interface HeroSlide {
  id: string;
  image: string;
  title: LocalizedString;
  subtitle: LocalizedString;
  cta: LocalizedString;
}

export interface StatItem {
  id: string;
  value: string;
  label: LocalizedString;
}

export interface AboutTimelineEntry {
  year: string;
  text: LocalizedString;
}

export interface AboutCertificateEntry {
  id: string;
  title: LocalizedString;
  description: LocalizedString;
}

export interface AboutGalleryEntry {
  src: string;
  caption: LocalizedString;
}

export interface AboutContent {
  introImage: string;
  timeline: AboutTimelineEntry[];
  certificates: AboutCertificateEntry[];
  gallery: AboutGalleryEntry[];
  factoryPhotos: AboutGalleryEntry[];
}
