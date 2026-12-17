export const SITE_URL = "https://myiptvsub.online";
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function withBasePath(path: string): string {
  if (!path) return BASE_PATH || "/";
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${normalized}`;
}
export const BRAND_NAME = "My IPTV Sub";
export const CONTACT_EMAIL = "contact@truwavetv.com";
export const CONTACT_PHONE = "+1 (209) 755-9199";
export const WHATSAPP_DIGITS = "12097559199";
export const TARGET_COUNTRY = "United States";
export const TARGET_REGION = "California";
export const DATE_MODIFIED = "2026-12-16";

export type PlanTier = "Standard" | "Premium";
export type DurationLabel = "1 Month" | "3 Months" | "6 Months" | "12 Months";

export function waSubscribeUrl(
  duration: DurationLabel,
  planName: PlanTier,
  devices: number
): string {
  const devLabel = devices === 1 ? "1 Device" : `${devices} Devices`;
  const msg = `Hello ${BRAND_NAME} 👋\nI would like to subscribe to your ${duration} ${planName} plan (${devLabel}).`;
  return `https://wa.me/${WHATSAPP_DIGITS}?text=${encodeURIComponent(msg)}`;
}

export function waFreeTrialUrl(): string {
  const msg = `Hello ${BRAND_NAME} 👋\nI would like to get a free trial!`;
  return `https://wa.me/${WHATSAPP_DIGITS}?text=${encodeURIComponent(msg)}`;
}

export function waInquiryUrl(): string {
  const msg = `Hello ${BRAND_NAME} 👋\nI would like to know more about your service.`;
  return `https://wa.me/${WHATSAPP_DIGITS}?text=${encodeURIComponent(msg)}`;
}

export function absoluteUrl(path: string): string {
  if (!path || path === "/") return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
