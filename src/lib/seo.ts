import type { Metadata } from "next";
import { BRAND_NAME, SITE_URL, absoluteUrl } from "./site";

export function buildPageMetadata(opts: {
  path: string;
  title: string;
  description: string;
  type?: "website" | "article";
  publishedTime?: string;
}): Metadata {
  const url = absoluteUrl(opts.path);
  return {
    title: opts.title,
    description: opts.description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: opts.type ?? "website",
      locale: "en_US",
      url,
      siteName: BRAND_NAME,
      title: opts.title,
      description: opts.description,
      images: [
        {
          url: `${SITE_URL}/images/hero-streaming.svg`,
          width: 1280,
          height: 760,
          alt: `${BRAND_NAME} 4K IPTV streaming preview`,
        },
      ],
      ...(opts.publishedTime ? { publishedTime: opts.publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: opts.title,
      description: opts.description,
      images: [`${SITE_URL}/images/hero-streaming.svg`],
    },
  };
}
