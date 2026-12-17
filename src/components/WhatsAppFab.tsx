import { MessageCircle } from "lucide-react";
import { BRAND_NAME, waInquiryUrl } from "@/lib/site";

export function WhatsAppFab() {
  return (
    <a
      href={waInquiryUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${BRAND_NAME} on WhatsApp`}
      className="fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-wa)] text-[#0d1230] shadow-lg transition-transform hover:scale-105"
    >
      <MessageCircle className="h-7 w-7 stroke-[2.2]" aria-hidden="true" />
    </a>
  );
}
