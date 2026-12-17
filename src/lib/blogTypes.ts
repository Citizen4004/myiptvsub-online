export type BlogCategorySlug =
  | "streaming-guides"
  | "players-and-apps"
  | "devices-and-hardware"
  | "channels-and-sports"
  | "pricing-and-buying"
  | "technical-and-legal";

export interface BlogSection {
  h2: string;
  directAnswer: string;
  body: string[];
  bullets?: string[];
}

export interface ExternalCitation {
  label: string;
  url: string;
  publisher: string;
}

export interface BlogFaq {
  question: string;
  answer: string;
}

export interface BlogPost {
  slug: string;
  keyword: string;
  category: BlogCategorySlug;
  title: string; // 50-60 chars
  description: string; // 140-160 chars
  h1: string;
  datePublished: string;
  dateModified: string;
  takeaway: string;
  audience: string;
  intro: string[];
  sections: BlogSection[];
  comparisonRows?: [string, string, string][];
  faqs: BlogFaq[];
  citations: ExternalCitation[];
  ctaLabel: string;
  ctaHref: string;
  ctaSecondaryHref: string;
}
