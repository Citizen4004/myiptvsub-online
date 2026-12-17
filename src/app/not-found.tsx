import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { BRAND_NAME, waFreeTrialUrl, waInquiryUrl } from "@/lib/site";

export const metadata = buildPageMetadata({
  path: "/404",
  title: `Page Not Found (404) – ${BRAND_NAME}`,
  description:
    "The page you requested could not be found. Browse our IPTV service plans, setup guides, or request help on WhatsApp.",
});

export default function NotFound() {
  return (
    <section className="bg-white py-20">
      <div className="wrap max-w-3xl text-center">
        <p className="inline-flex items-center gap-2 rounded-full bg-[var(--color-coral-soft)] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[var(--color-coral-ink)]">
          404 &bull; Page Not Found
        </p>
        <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-[var(--color-fg)] sm:text-5xl">
          We couldn&apos;t find that IPTV guide or page
        </h1>
        <p className="mt-4 rounded-2xl border border-[var(--color-edge)] bg-[var(--color-canvas)] p-5 text-left text-sm leading-relaxed text-[var(--color-fg)]">
          <strong>Key takeaway:</strong> The URL you opened may have moved or contains a typo, but all My IPTV Sub plans, device setup guides, and blog resources remain live. This page helps United States visitors jump directly back to active streaming guides or WhatsApp support.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="rounded-xl bg-[var(--color-blue)] px-5 py-3 text-sm font-bold text-white hover:bg-[var(--color-blue-ink)]"
          >
            Back to IPTV Service Home
          </Link>
          <Link
            href="/pricing"
            className="rounded-xl border border-[var(--color-edge)] bg-white px-5 py-3 text-sm font-bold text-[var(--color-fg)] hover:bg-[var(--color-surface-2)]"
          >
            View Standard &amp; Premium Plans
          </Link>
          <a
            href={waFreeTrialUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-[var(--color-coral-ink)] px-5 py-3 text-sm font-bold text-white hover:bg-[#a6242a]"
          >
            Start Free 24h Trial
          </a>
          <a
            href={waInquiryUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--color-edge)] bg-white px-5 py-3 text-sm font-bold text-[var(--color-fg)] hover:bg-[var(--color-surface-2)]"
          >
            <MessageCircle className="h-4 w-4 text-[var(--color-blue)]" aria-hidden="true" />
            Ask Support on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
