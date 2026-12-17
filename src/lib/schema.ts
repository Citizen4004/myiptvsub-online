import {
  BRAND_NAME,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  DATE_MODIFIED,
  SITE_URL,
  TARGET_COUNTRY,
  TARGET_REGION,
  absoluteUrl,
} from "./site";
import { DEVICE_COUNTS, DURATION_OPTIONS, PLANS } from "./pricing";

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

const CRAWLER_AREA_SERVED = [
  {
    "@type": "Country",
    name: TARGET_COUNTRY,
  },
  {
    "@type": "State",
    name: TARGET_REGION,
    containedInPlace: {
      "@type": "Country",
      name: TARGET_COUNTRY,
    },
  },
];

export function organizationSchema() {
  return {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: BRAND_NAME,
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/icon.svg`,
    },
    email: CONTACT_EMAIL,
    telephone: CONTACT_PHONE,
    areaServed: CRAWLER_AREA_SERVED,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      telephone: CONTACT_PHONE,
      email: CONTACT_EMAIL,
      areaServed: CRAWLER_AREA_SERVED,
      availableLanguage: ["English"],
    },
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: BRAND_NAME,
    publisher: { "@id": `${SITE_URL}/#organization` },
    inLanguage: "en-US",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/search?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function webPageSchema(opts: {
  path: string;
  title: string;
  description: string;
  dateModified?: string;
}) {
  const url = absoluteUrl(opts.path);
  return {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: opts.title,
    description: opts.description,
    inLanguage: "en-US",
    dateModified: opts.dateModified ?? DATE_MODIFIED,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    publisher: { "@id": `${SITE_URL}/#organization` },
    about: { "@id": `${SITE_URL}/#organization` },
  };
}

export function breadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.url),
    })),
  };
}

export function faqSchema(items: FaqItem[]) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function servicePlansSchema() {
  const offers: Record<string, unknown>[] = [];
  (["Standard", "Premium"] as const).forEach((tier) => {
    const plan = PLANS[tier];
    DEVICE_COUNTS.forEach((devCount) => {
      const devLabel = devCount === 1 ? "1 Device" : `${devCount} Devices`;
      DURATION_OPTIONS.forEach((dur) => {
        offers.push({
          "@type": "Offer",
          name: `${BRAND_NAME} ${tier} Plan — ${dur.label} (${devLabel})`,
          description: `${plan.description} Features: ${plan.features.join(", ")}.`,
          priceCurrency: "USD",
          price: plan.prices[devCount][dur.id].toFixed(2),
          availability: "https://schema.org/InStock",
          url: `${SITE_URL}/pricing`,
          eligibleRegion: CRAWLER_AREA_SERVED,
        });
      });
    });
  });

  return {
    "@type": "Service",
    "@id": `${SITE_URL}/#service`,
    name: `${BRAND_NAME} IPTV Streaming Service`,
    serviceType: "Internet Protocol Television (IPTV) Subscription",
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: CRAWLER_AREA_SERVED,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Standard and Premium IPTV Plans (1 to 5 Devices)",
      itemListElement: offers,
    },
  };
}

export function blogPostingSchema(opts: {
  slug: string;
  title: string;
  description: string;
  datePublished: string;
  dateModified?: string;
  keywords: string[];
  categoryName: string;
}) {
  const url = absoluteUrl(`/blog/${opts.slug}`);
  return {
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    headline: opts.title,
    description: opts.description,
    image: `${SITE_URL}/images/hero-streaming.svg`,
    datePublished: opts.datePublished,
    dateModified: opts.dateModified ?? opts.datePublished,
    author: { "@id": `${SITE_URL}/#organization` },
    publisher: { "@id": `${SITE_URL}/#organization` },
    articleSection: opts.categoryName,
    keywords: opts.keywords.join(", "),
    inLanguage: "en-US",
  };
}

export function graphJsonLd(nodes: Record<string, unknown>[]) {
  return {
    "@context": "https://schema.org",
    "@graph": nodes,
  };
}
