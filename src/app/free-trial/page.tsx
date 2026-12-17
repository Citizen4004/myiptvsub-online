import Link from "next/link";
import { CheckCircle2, Clock, MessageCircle, ShieldCheck } from "lucide-react";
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
import { BRAND_NAME, waFreeTrialUrl } from "@/lib/site";

const TITLE = `Free IPTV Trial: 24 Hours, No Card Needed | ${BRAND_NAME}`; // 58 chars
const DESC =
  "Start a 24-hour free IPTV trial via WhatsApp with zero credit card required. Test +17K to +33K live channels, VOD movies, and EPG quality on your device.";

export const metadata = buildPageMetadata({
  path: "/free-trial",
  title: TITLE,
  description: DESC,
});

const TRIAL_FAQS = [
  {
    question: "How long does the free IPTV trial last?",
    answer:
      "Every free trial runs for 24 full hours on 1 device, giving you plenty of time to test live US networks, prime-time sports, EPG guide speed, and 4K VOD streams.",
  },
  {
    question: "Do I need a credit card or web form to request a trial?",
    answer:
      "No credit card, billing form, or email signup is required. Simply click any Free Trial button to open WhatsApp with your pre-filled request and receive credentials in minutes.",
  },
  {
    question: "What happens after my 24-hour free IPTV trial ends?",
    answer:
      "The test line expires automatically after 24 hours with zero charges. If you liked the stream quality, pick a Standard or Premium plan on our pricing page whenever you are ready.",
  },
];

export default function FreeTrialPage() {
  return (
    <>
      <JsonLd
        data={graphJsonLd([
          webPageSchema({ path: "/free-trial", title: TITLE, description: DESC }),
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Free IPTV Trial", url: "/free-trial" },
          ]),
          faqSchema(TRIAL_FAQS),
        ])}
      />

      <CorePageHero
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Free Trial", url: "/free-trial" },
        ]}
        eyebrow="Test Before You Subscribe"
        h1="Try Our Free IPTV Trial for 24 Hours on WhatsApp"
        takeaway="My IPTV Sub provides a 24-hour free IPTV trial on 1 screen with zero credit card details and zero automatic billing. Request your test Xtream Codes or M3U credentials directly on WhatsApp and evaluate stream stability during peak evening hours."
        audience="This trial page is written for United States streamers who want to benchmark real channel quality on their own Firestick, Smart TV, or Apple TV before paying."
        primaryCta="trial"
      />

      <section className="py-14 lg:py-16">
        <div className="wrap grid gap-8 lg:grid-cols-12">
          <div className="rounded-[20px] border border-[var(--color-edge)] bg-white p-6 shadow-sm lg:col-span-7 sm:p-8">
            <h2 className="font-display text-2xl font-extrabold text-[var(--color-fg)]">
              What should you test during your 24-hour trial?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
              A 24-hour trial works best when you test real-world viewing conditions—not just a quiet afternoon channel check. Use this four-point checklist after signing into your player app:
            </p>
            <ul className="mt-5 space-y-3 text-sm text-[var(--color-fg)]">
              {[
                "Check US national and local broadcast feeds during evening peak hours (7 PM – 10 PM local time).",
                "Test 60fps sports channels and 4K UHD streams to verify your home Wi-Fi or Ethernet throughput.",
                "Browse the EPG TV guide and VOD movie/series library on your chosen device.",
                "Confirm smooth channel switching inside TiviMate, IPTV Smarters, or UHF.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-blue)]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={waFreeTrialUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-coral-ink)] px-5 py-3 text-sm font-bold text-white hover:bg-[#a6242a]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Request 24h Trial on WhatsApp
              </a>
              <Link
                href="/setup-guide"
                className="inline-flex items-center rounded-xl border border-[var(--color-edge)] bg-[var(--color-canvas)] px-5 py-3 text-sm font-bold text-[var(--color-fg)] hover:border-[var(--color-blue)]"
              >
                Read Device Setup Guides
              </Link>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-5">
            {[
              {
                icon: Clock,
                title: "24 Hours Full Access",
                desc: "Includes live US & international channels, VOD library, and EPG guide on 1 screen.",
              },
              {
                icon: ShieldCheck,
                title: "No Credit Card Required",
                desc: "We never ask for card numbers or run auto-renewing trial traps.",
              },
              {
                icon: MessageCircle,
                title: "Direct WhatsApp Delivery",
                desc: "Credentials arrive in minutes so you can get help immediately if needed.",
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div key={card.title} className="rounded-[20px] border border-[var(--color-edge)] bg-white p-5 shadow-sm">
                  <div className="flex items-start gap-3">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-blue-soft)] text-[var(--color-blue)]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-extrabold text-[var(--color-fg)]">{card.title}</h3>
                      <p className="mt-1 text-sm text-[var(--color-muted)]">{card.desc}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--color-edge)] bg-white py-14">
        <div className="wrap max-w-4xl">
          <h2 className="font-display text-2xl font-extrabold text-[var(--color-fg)]">
            Frequently asked questions about the free trial
          </h2>
          <p className="mt-2 text-sm text-[var(--color-muted)]">
            Ready to upgrade after testing? Compare{" "}
            <Link href="/pricing" className="font-semibold text-[var(--color-blue)] underline underline-offset-2">
              Standard and Premium plans
            </Link>{" "}
            for 1 to 5 devices.
          </p>
          <div className="mt-6">
            <FaqAccordion items={TRIAL_FAQS} />
          </div>
        </div>
      </section>

      <BottomCta />
    </>
  );
}
