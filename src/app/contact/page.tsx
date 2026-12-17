import Link from "next/link";
import { Clock, MessageCircle, ShieldCheck } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { breadcrumbSchema, graphJsonLd, webPageSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { CorePageHero } from "@/components/CorePageHero";
import { BottomCta } from "@/components/BottomCta";
import {
  BRAND_NAME,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  waFreeTrialUrl,
  waInquiryUrl,
} from "@/lib/site";

const TITLE = `Reliable IPTV Service Support on WhatsApp | ${BRAND_NAME}`; // 57 chars
const DESC =
  "Contact My IPTV Sub 24/7 via WhatsApp (+1 209-755-9199) for instant plan activation, 24h free trials, and US device setup support without forms.";

export const metadata = buildPageMetadata({
  path: "/contact",
  title: TITLE,
  description: DESC,
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={graphJsonLd([
          webPageSchema({ path: "/contact", title: TITLE, description: DESC }),
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Contact", url: "/contact" },
          ]),
        ])}
      />

      <CorePageHero
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Contact", url: "/contact" },
        ]}
        eyebrow="24/7 WhatsApp Support"
        h1="Contact Our Reliable IPTV Service Team Directly on WhatsApp"
        takeaway="WhatsApp (+1 209-755-9199) is the sole contact and ordering channel for My IPTV Sub, connecting you directly with real support staff without web forms or ticket delays. Message us anytime for Standard/Premium plans, 24-hour trials, or device help."
        audience="This support page is written for United States visitors who want fast live answers before subscribing or while configuring an IPTV player."
        primaryCta="contact"
      />

      <section className="py-14 lg:py-16">
        <div className="wrap grid gap-6 md:grid-cols-3">
          <div className="rounded-[20px] border-2 border-[var(--color-blue)] bg-white p-6 shadow-sm">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-blue-soft)] text-[var(--color-blue)]">
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="mt-4 font-display text-xl font-extrabold text-[var(--color-fg)]">
              24/7 WhatsApp Desk (Sole Channel)
            </h2>
            <p className="mt-2 text-sm text-[var(--color-muted)]">
              WhatsApp Number: <strong className="text-[var(--color-fg)]">{CONTACT_PHONE}</strong>
            </p>
            <p className="mt-1 text-xs text-[var(--color-muted)]">
              Registered Desk Address: {CONTACT_EMAIL}
            </p>
            <a
              href={waInquiryUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--color-blue)] px-4 py-3 text-sm font-bold text-white hover:bg-[var(--color-blue-ink)]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Message Us on WhatsApp
            </a>
          </div>

          <div className="rounded-[20px] border border-[var(--color-edge)] bg-white p-6 shadow-sm">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-coral-soft)] text-[var(--color-coral-ink)]">
              <Clock className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="mt-4 font-display text-xl font-extrabold text-[var(--color-fg)]">
              Request a 24h Free Trial
            </h2>
            <p className="mt-2 text-sm text-[var(--color-muted)]">
              Test channels, EPG guide speed, and 4K quality on your own screen before choosing a Standard or Premium plan.
            </p>
            <a
              href={waFreeTrialUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--color-coral-ink)] px-4 py-3 text-sm font-bold text-white hover:bg-[#a6242a]"
            >
              Start Free Trial on WhatsApp
            </a>
          </div>

          <div className="rounded-[20px] border border-[var(--color-edge)] bg-white p-6 shadow-sm">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-blue-soft)] text-[var(--color-blue)]">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="mt-4 font-display text-xl font-extrabold text-[var(--color-fg)]">
              Self-Service Resources
            </h2>
            <p className="mt-2 text-sm text-[var(--color-muted)]">
              Browse pricing or step-by-step installation tutorials before messaging our team:
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="/pricing" className="font-semibold text-[var(--color-blue)] hover:underline">Standard &amp; Premium Plans &rarr;</Link></li>
              <li><Link href="/setup-guide" className="font-semibold text-[var(--color-blue)] hover:underline">Device Setup Guides &rarr;</Link></li>
              <li><Link href="/faq" className="font-semibold text-[var(--color-blue)] hover:underline">Frequently Asked Questions &rarr;</Link></li>
            </ul>
          </div>
        </div>
      </section>

      <BottomCta />
    </>
  );
}
