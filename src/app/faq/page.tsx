import Link from "next/link";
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
import { HOME_FAQS } from "@/data/homeFaqs";
import { BRAND_NAME } from "@/lib/site";

const TITLE = `What Is an IPTV Service? Complete FAQ | ${BRAND_NAME}`; // 52 chars
const DESC =
  "Answers to common questions about what an IPTV service is, Standard vs Premium plans, 1 to 5 device pricing, 24h free trials, and US broadband speed needs.";

export const metadata = buildPageMetadata({
  path: "/faq",
  title: TITLE,
  description: DESC,
});

export default function FaqPage() {
  return (
    <>
      <JsonLd
        data={graphJsonLd([
          webPageSchema({ path: "/faq", title: TITLE, description: DESC }),
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "FAQ", url: "/faq" },
          ]),
          faqSchema(HOME_FAQS),
        ])}
      />

      <CorePageHero
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "FAQ", url: "/faq" },
        ]}
        eyebrow="Answers & Support"
        h1="What Is an IPTV Service? Plans, Setup & Support FAQ"
        takeaway="An IPTV service streams live TV, sports, and on-demand titles over your internet connection rather than cable wires. Below you will find concise answers on My IPTV Sub Standard and Premium tiers, multi-device limits, trials, and WhatsApp activation."
        audience="This FAQ is written for United States viewers researching how IPTV works before starting a 24-hour trial or multi-device plan."
        primaryCta="trial"
      />

      <section className="py-14 lg:py-16">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-2xl font-extrabold text-[var(--color-fg)]">
              Helpful starting links
            </h2>
            <p className="mt-2 text-sm text-[var(--color-muted)]">
              Jump directly to pricing, device tutorials, or channel categories.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm">
              <li><Link href="/pricing" className="font-semibold text-[var(--color-blue)] hover:underline">Standard &amp; Premium Plans &rarr;</Link></li>
              <li><Link href="/free-trial" className="font-semibold text-[var(--color-blue)] hover:underline">24-Hour Free Trial Guide &rarr;</Link></li>
              <li><Link href="/setup-guide" className="font-semibold text-[var(--color-blue)] hover:underline">Device Setup Guides &rarr;</Link></li>
              <li><Link href="/channels" className="font-semibold text-[var(--color-blue)] hover:underline">IPTV Channel List &rarr;</Link></li>
            </ul>
          </div>
          <div className="lg:col-span-8">
            <FaqAccordion items={HOME_FAQS} />
          </div>
        </div>
      </section>

      <BottomCta />
    </>
  );
}
