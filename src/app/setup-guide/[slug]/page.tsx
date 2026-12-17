import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { SETUP_GUIDES, getSetupGuide } from "@/data/setupGuides";
import { buildPageMetadata } from "@/lib/seo";
import {
  breadcrumbSchema,
  faqSchema,
  graphJsonLd,
  webPageSchema,
} from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { CorePageHero } from "@/components/CorePageHero";
import { FaqAccordion } from "@/components/FaqAccordion";
import { BottomCta } from "@/components/BottomCta";
import { waInquiryUrl } from "@/lib/site";

export function generateStaticParams() {
  return SETUP_GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getSetupGuide(slug);
  if (!guide) return {};
  return buildPageMetadata({
    path: `/setup-guide/${guide.slug}`,
    title: guide.title,
    description: guide.description,
  });
}

export default async function DeviceSetupGuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getSetupGuide(slug);
  if (!guide) notFound();

  const related = guide.relatedSlugs
    .map((s) => getSetupGuide(s))
    .filter((g): g is NonNullable<typeof g> => Boolean(g));

  return (
    <>
      <JsonLd
        data={graphJsonLd([
          webPageSchema({
            path: `/setup-guide/${guide.slug}`,
            title: guide.title,
            description: guide.description,
          }),
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Setup Guides", url: "/setup-guide" },
            { name: guide.shortName, url: `/setup-guide/${guide.slug}` },
          ]),
          faqSchema(guide.faqs),
        ])}
      />

      <CorePageHero
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Setup Guides", url: "/setup-guide" },
          { name: guide.shortName, url: `/setup-guide/${guide.slug}` },
        ]}
        eyebrow={guide.eyebrow}
        h1={guide.h1}
        takeaway={guide.takeaway}
        audience={guide.audience}
        primaryCta="trial"
      />

      <section className="py-14 lg:py-16">
        <div className="wrap grid gap-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            {/* Requirements */}
            <div className="rounded-[20px] border border-[var(--color-edge)] bg-white p-6 shadow-sm sm:p-8">
              <h2 className="font-display text-2xl font-extrabold text-[var(--color-fg)]">
                What do you need before installing on {guide.shortName}?
              </h2>
              <p className="mt-2 text-sm text-[var(--color-muted)]">
                Confirm these three quick prerequisites before starting the installation.
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[var(--color-fg)]">
                {guide.requirements.map((req) => (
                  <li key={req} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-blue)]" aria-hidden="true" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Steps */}
            <div className="rounded-[20px] border border-[var(--color-edge)] bg-white p-6 shadow-sm sm:p-8">
              <h2 className="font-display text-2xl font-extrabold text-[var(--color-fg)]">
                How do you install and log in step by step?
              </h2>
              <p className="mt-2 text-sm text-[var(--color-muted)]">
                Follow these four steps in order to load live TV, EPG schedules, and VOD on {guide.shortName}.
              </p>
              <ol className="mt-6 space-y-5">
                {guide.steps.map((step, i) => (
                  <li
                    key={step.title}
                    className="rounded-2xl border border-[var(--color-edge)] bg-[var(--color-canvas)] p-5"
                  >
                    <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-blue)]">
                      Step 0{i + 1}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-extrabold text-[var(--color-fg)]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-muted)]">
                      {step.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            {/* Recommended Apps */}
            <div className="rounded-[20px] border border-[var(--color-edge)] bg-white p-6 shadow-sm sm:p-8">
              <h2 className="font-display text-2xl font-extrabold text-[var(--color-fg)]">
                Which IPTV player apps work best on {guide.shortName}?
              </h2>
              <p className="mt-2 text-sm text-[var(--color-muted)]">
                All three options below support our Standard and Premium credentials cleanly.
              </p>
              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                {guide.recommendedApps.map((app) => (
                  <div
                    key={app.name}
                    className="rounded-2xl border border-[var(--color-edge)] bg-[var(--color-canvas)] p-4"
                  >
                    <h3 className="font-display text-base font-extrabold text-[var(--color-fg)]">
                      {app.name}
                    </h3>
                    <p className="mt-1 text-xs font-bold text-[var(--color-blue)]">{app.format}</p>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--color-muted)]">{app.notes}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Troubleshooting */}
            <div className="rounded-[20px] border border-[var(--color-edge)] bg-white p-6 shadow-sm sm:p-8">
              <h2 className="font-display text-2xl font-extrabold text-[var(--color-fg)]">
                How do you fix common setup issues on {guide.shortName}?
              </h2>
              <div className="mt-4 space-y-4">
                {guide.troubleshooting.map((item) => (
                  <div key={item.question} className="border-b border-[var(--color-edge)] pb-4 last:border-0 last:pb-0">
                    <h3 className="font-display text-base font-bold text-[var(--color-fg)]">
                      {item.question}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-muted)]">
                      {item.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-[20px] border border-[var(--color-edge)] bg-white p-6 shadow-sm">
              <h2 className="font-display text-lg font-extrabold text-[var(--color-fg)]">
                Need live help on {guide.shortName}?
              </h2>
              <p className="mt-2 text-sm text-[var(--color-muted)]">
                Our 24/7 WhatsApp technicians walk you through app installation and playlist loading in minutes.
              </p>
              <a
                href={waInquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--color-blue)] px-4 py-3 text-sm font-bold text-white hover:bg-[var(--color-blue-ink)]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Chat on WhatsApp
              </a>
            </div>

            <div className="rounded-[20px] border border-[var(--color-edge)] bg-white p-6 shadow-sm">
              <h2 className="font-display text-lg font-extrabold text-[var(--color-fg)]">
                Next guides &amp; plans
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link href="/pricing" className="font-semibold text-[var(--color-blue)] hover:underline">
                    Standard &amp; Premium Plans (1–5 Devices) &rarr;
                  </Link>
                </li>
                <li>
                  <Link href="/4k-iptv" className="font-semibold text-[var(--color-blue)] hover:underline">
                    IPTV 4K Speed &amp; Codec Guide &rarr;
                  </Link>
                </li>
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link
                      href={`/setup-guide/${r.slug}`}
                      className="font-semibold text-[var(--color-fg)] hover:text-[var(--color-blue)]"
                    >
                      {r.shortName} Setup Guide &rarr;
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-t border-[var(--color-edge)] bg-white py-14">
        <div className="wrap max-w-4xl">
          <h2 className="font-display text-2xl font-extrabold text-[var(--color-fg)]">
            {guide.shortName} setup FAQs
          </h2>
          <div className="mt-6">
            <FaqAccordion items={guide.faqs} />
          </div>
        </div>
      </section>

      <BottomCta />
    </>
  );
}
