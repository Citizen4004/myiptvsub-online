import type { BlogCategorySlug } from "@/lib/blogTypes";

export interface BlogCategoryInfo {
  slug: BlogCategorySlug;
  name: string;
  title: string; // 50-60 chars
  description: string; // 140-160 chars
  h1: string;
  takeaway: string;
  audience: string;
}

export const BLOG_CATEGORIES: BlogCategoryInfo[] = [
  {
    slug: "streaming-guides",
    name: "Streaming Guides & Fundamentals",
    title: "IPTV Streaming Guides & Tutorials Hub | My IPTV Sub",
    description:
      "Explore foundational IPTV streaming guides explaining how internet TV works, choosing providers, speed needs, and getting started across the United States.",
    h1: "IPTV Streaming Guides and Core Fundamentals",
    takeaway:
      "This hub collects plain-English guides covering how IPTV works, how to evaluate providers in 2026, and what internet bandwidth keeps live channels stable.",
    audience:
      "Written for first-time cord-cutters and US households comparing internet TV options before starting a 24-hour free trial.",
  },
  {
    slug: "players-and-apps",
    name: "IPTV Players & Apps",
    title: "IPTV Players & Apps Reviews & Guides | My IPTV Sub", // 52 chars
    description:
      "Compare top IPTV players and apps including TiviMate, IPTV Smarters, UHF, Plex, Jellyfin, Kodi, and M3U8/EPG tools across TV, desktop, and mobile.",
    h1: "IPTV Players, M3U8 Tools, and EPG App Guides",
    takeaway:
      "Choosing the right IPTV player app determines your EPG speed, channel search, catch-up timeline, and multi-screen viewing layout across Android, Apple, and Windows.",
    audience:
      "Written for viewers matching Xtream Codes or M3U playlists with reliable player software on smart TVs, sticks, and desktops.",
  },
  {
    slug: "devices-and-hardware",
    name: "Devices, Boxes & Hardware",
    title: "IPTV Devices, Boxes & Hardware Guides | My IPTV Sub",
    description:
      "Hardware reviews and compatibility guides for Android TV boxes, Roku, Xbox, Vizio, Sony Bravia, Google TV, iPad, MacBook, and universal IPTV remotes.",
    h1: "IPTV Streaming Devices, TV Boxes, and Hardware Guides",
    takeaway:
      "Modern Android TV, Apple TV, and Google TV devices decode HEVC 4K streams effortlessly, while older smart TVs benefit from dedicated HDMI streaming sticks or boxes.",
    audience:
      "Written for United States shoppers choosing dedicated IPTV boxes or checking compatibility with TVs and consoles they already own.",
  },
  {
    slug: "channels-and-sports",
    name: "Channels, Sports, VOD & DVR",
    title: "IPTV Channels, Sports, VOD & DVR Hub | My IPTV Sub",
    description:
      "Guides to IPTV live sports at 60fps, cloud DVR recording, 7-day catch-up TV, local US stations, movies, VOD series, and international packages.",
    h1: "IPTV Live Sports, Channel Lineups, VOD, and DVR Guides",
    takeaway:
      "Live 60fps sports, server-side catch-up TV, local stations, and organized VOD libraries rely on Xtream Codes API routing and adequate home internet headroom.",
    audience:
      "Written for sports fans, families, and multilingual viewers evaluating channel depth and time-shift recording features.",
  },
  {
    slug: "pricing-and-buying",
    name: "Pricing, Plans & Buying Advice",
    title: "IPTV Pricing, Plans & Buying Advice Hub | My IPTV Sub",
    description:
      "Transparent breakdowns of IPTV costs, monthly vs annual plans, 48h and 24h free trials, lifetime subscription warnings, and provider comparisons.",
    h1: "IPTV Pricing, Subscription Plans, and Smart Buying Advice",
    takeaway:
      "Understanding real market pricing helps you spot reliable monthly or annual plans, avoid risky 'lifetime' promises, and test stream stability before committing.",
    audience:
      "Written for budget-conscious US shoppers comparing 1-month, 6-month, and 12-month subscription structures.",
  },
  {
    slug: "technical-and-legal",
    name: "Architecture, Legal & Troubleshooting",
    title: "IPTV Architecture, Legal & Fixes Hub | My IPTV Sub", // 52 chars
    description:
      "Deep dives into US IPTV legality, American broadband setups, anti-buffering optimization, HLS/CDN architecture, encoders, and error troubleshooting.",
    h1: "IPTV Architecture, US Legal Facts, and Buffer Troubleshooting",
    takeaway:
      "Knowing how CDN edge caching, HLS segments, ISP peering, and US copyright rules work helps you stay safe and eliminate evening buffering.",
    audience:
      "Written for technical readers, US broadband users, and subscribers diagnosing playback errors or verifying legal distinctions.",
  },
];

export function getBlogCategory(slug: string): BlogCategoryInfo | undefined {
  return BLOG_CATEGORIES.find((c) => c.slug === slug);
}
