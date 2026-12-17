import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Breadcrumbs } from "./Breadcrumbs";
import type { BreadcrumbItem } from "@/lib/schema";
import { waFreeTrialUrl, waInquiryUrl } from "@/lib/site";

export function CorePageHero({
  breadcrumbs,
  eyebrow,
  h1,
  takeaway,
  audience,
  primaryCta = "trial",
}: {
  breadcrumbs: BreadcrumbItem[];
  eyebrow: string;
  h1: string;
  takeaway: string;
  audience: string;
  primaryCta?: "trial" | "pricing" | "contact";
}) {
  return (
    <section className="relative overflow-hidden border-b border-[var(--color-edge)] bg-white py-12 lg:py-16">
      <div className="bg-grid-masked pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="wrap relative">
        <Breadcrumbs items={breadcrumbs} />
        <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--color-coral-ink)]">
          <span className="h-2 w-2 rounded-full bg-[var(--color-coral)]" aria-hidden="true" />
          {eyebrow}
        </p>
        <h1 className="mt-3 max-w-4xl font-display text-3xl font-extrabold tracking-tight text-[var(--color-fg)] sm:text-4xl lg:text-5xl">
          {h1}
        </h1>

        <div className="mt-5 max-w-4xl rounded-2xl border border-[var(--color-edge)] bg-[var(--color-canvas)] p-5">
          <p className="text-sm leading-relaxed text-[var(--color-fg)] sm:text-base">
            <strong className="font-bold text-[var(--color-blue-ink)]">Key takeaway:</strong>{" "}
            {takeaway}
          </p>
          <p className="mt-2 text-xs font-medium text-[var(--color-muted)] sm:text-sm">
            {audience}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {primaryCta === "trial" && (
            <>
              <a
                href={waFreeTrialUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-coral-ink)] px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#a6242a]"
              >
                Free 24h Trial on WhatsApp
              </a>
              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-blue)] px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[var(--color-blue-ink)]"
              >
                View Plans &amp; Pricing
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </>
          )}
          {primaryCta === "pricing" && (
            <>
              <a
                href="#pricing"
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-blue)] px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[var(--color-blue-ink)]"
              >
                Compare Standard &amp; Premium Plans
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={waFreeTrialUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-coral-ink)] px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#a6242a]"
              >
                Start Free 24h Trial
              </a>
            </>
          )}
          {primaryCta === "contact" && (
            <>
              <a
                href={waInquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-blue)] px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[var(--color-blue-ink)]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Chat on WhatsApp Now
              </a>
              <a
                href={waFreeTrialUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-coral-ink)] px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#a6242a]"
              >
                Free 24h Trial
              </a>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
