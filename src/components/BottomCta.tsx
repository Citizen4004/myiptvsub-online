import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { waFreeTrialUrl, waInquiryUrl } from "@/lib/site";

export function BottomCta({
  title = "Ready to test our IPTV service on your own screen?",
  subtitle = "Start a 24-hour free trial on WhatsApp with no card required, or pick a Standard or Premium plan for 1 to 5 devices.",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="py-12 lg:py-16">
      <div className="wrap">
        <div className="rounded-[24px] bg-[var(--color-navy)] px-6 py-10 text-white shadow-lg sm:px-10 lg:flex lg:items-center lg:justify-between lg:gap-8 lg:py-12">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-sky)]">
              24/7 United States Streaming Support
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold sm:text-3xl">
              {title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-on-navy-muted)] sm:text-base">
              {subtitle}
            </p>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3 lg:mt-0 lg:shrink-0">
            <a
              href={waFreeTrialUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-coral-ink)] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#a6242a]"
            >
              Free 24h Trial
            </a>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-blue)] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[var(--color-blue-ink)]"
            >
              View Plans &amp; Pricing
            </Link>
            <a
              href={waInquiryUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20"
            >
              <MessageCircle className="h-4 w-4 text-[var(--color-wa)]" aria-hidden="true" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
