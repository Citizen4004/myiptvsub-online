import type { DurationLabel, PlanTier } from "./site";

export interface DurationOption {
  id: "1m" | "3m" | "6m" | "12m";
  label: DurationLabel;
  months: number;
  badge?: "MOST POPULAR" | "BEST VALUE";
}

export const DURATION_OPTIONS: DurationOption[] = [
  { id: "1m", label: "1 Month", months: 1 },
  { id: "3m", label: "3 Months", months: 3 },
  { id: "6m", label: "6 Months", months: 6, badge: "MOST POPULAR" },
  { id: "12m", label: "12 Months", months: 12, badge: "BEST VALUE" },
];

export const DEVICE_COUNTS = [1, 2, 3, 4, 5] as const;

export interface PlanDefinition {
  tier: PlanTier;
  tagline: string;
  description: string;
  features: string[];
  /** Prices keyed by device count (1..5), then duration id */
  prices: Record<number, Record<"1m" | "3m" | "6m" | "12m", number>>;
}

export const PLANS: Record<PlanTier, PlanDefinition> = {
  Standard: {
    tier: "Standard",
    tagline: "+17K Channels, +100K VOD & FHD/HD Playback",
    description:
      "Full access to +17K worldwide channels, +100K movies and TV shows, FHD & HD streams, AntiFreeze servers, EPG TV guide, and 99% uptime across 1 to 5 simultaneous devices.",
    features: [
      "+17K Worldwide Channels",
      "+100K Movies and TV Shows",
      "FHD & HD Channels",
      "Instant Activation!",
      "Free update (TVs and VODs)",
      "AntiFreeze Technology",
      "TV Guide (EPG)",
      "M3U & MAG Format",
      "99% Uptime Servers",
      "Worldwide Access",
    ],
    prices: {
      1: { "1m": 13.99, "3m": 28.99, "6m": 44.99, "12m": 64.99 },
      2: { "1m": 24.99, "3m": 48.99, "6m": 74.99, "12m": 94.99 },
      3: { "1m": 33.99, "3m": 63.99, "6m": 94.99, "12m": 124.99 },
      4: { "1m": 41.99, "3m": 78.99, "6m": 119.99, "12m": 159.99 },
      5: { "1m": 53.99, "3m": 96.99, "6m": 134.99, "12m": 184.99 },
    },
  },
  Premium: {
    tier: "Premium",
    tagline: "+33K Channels, +120K VOD & 4K UHD Quality",
    description:
      "Upgraded lineup featuring +33K worldwide channels, +120K movies and TV shows, 4K, FHD & HD streams, AntiFreeze Technology, EPG TV guide, and priority WhatsApp onboarding across 1 to 5 devices.",
    features: [
      "+33K Worldwide Channels",
      "+120K Movies and TV Shows",
      "4K, FHD & HD Channels",
      "Instant Activation!",
      "Free update (TVs and VODs)",
      "AntiFreeze Technology",
      "TV Guide (EPG)",
      "M3U & MAG Format",
      "99% Uptime Servers",
      "Worldwide Access",
    ],
    prices: {
      1: { "1m": 16.99, "3m": 34.99, "6m": 54.99, "12m": 79.99 },
      2: { "1m": 27.99, "3m": 54.99, "6m": 84.99, "12m": 129.99 },
      3: { "1m": 36.99, "3m": 69.99, "6m": 109.99, "12m": 159.99 },
      4: { "1m": 44.99, "3m": 84.99, "6m": 129.99, "12m": 189.99 },
      5: { "1m": 56.99, "3m": 102.99, "6m": 154.99, "12m": 224.99 },
    },
  },
};

export function monthlyRate(total: number, months: number): string {
  return (total / months).toFixed(2);
}

export function savingsPercent(
  oneMonthPrice: number,
  total: number,
  months: number
): number {
  if (months === 1) return 0;
  const baseline = oneMonthPrice * months;
  return Math.round(((baseline - total) / baseline) * 100);
}
