import Link from "next/link";
import { buildPageMetadata } from "@/lib/seo";
import {
  breadcrumbSchema,
  faqSchema,
  graphJsonLd,
  servicePlansSchema,
  webPageSchema,
} from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { CorePageHero } from "@/components/CorePageHero";
import { PricingSection } from "@/components/PricingSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { BottomCta } from "@/components/BottomCta";
import { BRAND_NAME } from "@/lib/site";

const TITLE = `IPTV Plans: Standard & Premium Pricing | ${BRAND_NAME}`; // 55 chars
const DESC =
  "Compare Standard and Premium IPTV plans in USD across 1 to 12 months and 1 to 5 simultaneous devices. Order via WhatsApp with no contracts or auto-renewal.";

export const metadata = buildPageMetadata({
  path: "/pricing",
  title: TITLE,
  description: DESC,
});

const PRICING_FAQS = [
  {
    question: "How do Standard and Premium IPTV plans differ in pricing?",
    answer:
      "Standard starts at $13.99 for 1 month (1 device) and $64.99 for 12 months, including +17K channels, +100K movies and shows, and FHD/HD playback. Premium starts at $16.99 for 1 month and $79.99 for 12 months, expanding access to +33K channels, +120K VOD titles, and 4K, FHD & HD streams.",
  },
  {
    question: "Can I cover 2 to 5 TVs on one subscription?",
    answer:
      "Yes. Use the Standard/Premium toggle and device selector (1 to 5 Devices) inside the Plans section below to update all 1, 3, 6, and 12-month packages for your household.",
  },
  {
    question: "Do any IPTV plans auto-renew?",
    answer:
      "No. Every package is a one-time USD payment with zero automatic card rebilling. You message WhatsApp only when you choose to renew.",
  },
];

export default function PricingPage() {
  return (
    <>
      <JsonLd
        data={graphJsonLd([
          webPageSchema({ path: "/pricing", title: TITLE, description: DESC }),
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "IPTV Plans & Pricing", url: "/pricing" },
          ]),
          servicePlansSchema(),
          faqSchema(PRICING_FAQS),
        ])}
      />

      <CorePageHero
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Pricing", url: "/pricing" },
        ]}
        eyebrow="Transparent USD Packages"
        h1="Flexible IPTV Plans for 1 to 5 Devices"
        takeaway="My IPTV Sub offers two transparent tiers—Standard (from $13.99/mo) and Premium (from $16.99/mo)—scaling smoothly across 1, 3, 6, and 12 months for 1 to 5 simultaneous devices. Every plan is ordered directly on WhatsApp with zero contracts."
        audience="This pricing guide is written for US individuals, couples, and multi-TV households comparing monthly and annual streaming costs."
        primaryCta="pricing"
      />

      <PricingSection
        heading="Switch Between Standard and Premium IPTV Plans"
        subtitle="Select Standard or Premium and choose 1 to 5 simultaneous devices below to view all 1, 3, 6, and 12-month USD packages."
      />

      <section className="border-t border-[var(--color-edge)] bg-white py-14">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl font-extrabold text-[var(--color-fg)] sm:text-3xl">
              Which IPTV plan should you choose?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
              Choose <strong>Standard</strong> (+17K channels, +100K VOD, FHD/HD) for everyday live US channels and movies at the lowest monthly rate. Choose <strong>Premium</strong> (+33K channels, +120K VOD, 4K/FHD/HD) for Ultra HD resolution and our full channel library. Still undecided? Review our{" "}
              <Link href="/free-trial" className="font-semibold text-[var(--color-blue)] underline underline-offset-2">
                24-hour free trial details
              </Link>{" "}
              or{" "}
              <Link href="/compare/iptv-vs-online-tv" className="font-semibold text-[var(--color-blue)] underline underline-offset-2">
                IPTV vs online TV comparison
              </Link>
              .
            </p>
          </div>
          <div className="lg:col-span-7">
            <FaqAccordion items={PRICING_FAQS} />
          </div>
        </div>
      </section>

      <BottomCta />
    </>
  );
}
