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
import { BRAND_NAME } from "@/lib/site";

const TITLE = `IPTV vs Online TV: Cost & Tech Compared | ${BRAND_NAME}`; // 55 chars
const DESC =
  "Compare IPTV vs online TV (OTT) streaming services on annual USD cost, +17K to +33K channel depth, 1 to 5 device limits, and broadband network delivery.";

export const metadata = buildPageMetadata({
  path: "/compare/iptv-vs-online-tv",
  title: TITLE,
  description: DESC,
});

const COMPARE_FAQS = [
  {
    question: "What is the main technical difference between IPTV and online TV?",
    answer:
      "Traditional telecom IPTV runs over managed IP networks with QoS prioritization, whereas online TV (OTT) delivers adaptive HLS/DASH streams over the open internet to smart TVs, phones, and streaming sticks.",
  },
  {
    question: "How much can a household save switching from mainstream online TV bundles?",
    answer:
      "Mainstream US live-TV streaming bundles typically cost $75–$90+ per month ($900–$1,080+ annually). A 12-month Standard plan at My IPTV Sub costs $64.99 for 1 device or $94.99 for 2 devices.",
  },
];

export default function ComparePage() {
  return (
    <>
      <JsonLd
        data={graphJsonLd([
          webPageSchema({
            path: "/compare/iptv-vs-online-tv",
            title: TITLE,
            description: DESC,
          }),
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "IPTV vs Online TV", url: "/compare/iptv-vs-online-tv" },
          ]),
          faqSchema(COMPARE_FAQS),
        ])}
      />

      <CorePageHero
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "IPTV vs Online TV", url: "/compare/iptv-vs-online-tv" },
        ]}
        eyebrow="Side-by-Side Comparison"
        h1="IPTV vs Online TV: How Cost, Channels, and Delivery Compare"
        takeaway="Comparing IPTV vs online TV comes down to delivery architecture and annual cost: mainstream US online TV (vMVPD) bundles charge $900+ per year for ~100 channels, while My IPTV Sub delivers +17K to +33K channels and up to +120K VOD titles from $64.99/year."
        audience="This comparison is written for US cord-cutters weighing independent IPTV subscriptions against mainstream cable and live-TV bundles."
        primaryCta="pricing"
      />

      <section className="py-14 lg:py-16">
        <div className="wrap">
          <div className="overflow-x-auto rounded-[20px] border border-[var(--color-edge)] bg-white shadow-sm">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead className="bg-[var(--color-canvas)] text-xs font-bold uppercase tracking-wider text-[var(--color-muted)]">
                <tr>
                  <th className="px-6 py-4">Comparison Point</th>
                  <th className="px-6 py-4 text-[var(--color-blue)]">{BRAND_NAME} (Standard / Premium)</th>
                  <th className="px-6 py-4">Mainstream US Online TV Bundles</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-edge)]">
                {[
                  ["Monthly Entry Price", "$13.99/mo (Standard) / $16.99/mo (Premium)", "$75 – $90+/mo"],
                  ["12-Month 1-Device Cost", "$64.99 (Standard) / $79.99 (Premium)", "$900 – $1,080+/yr"],
                  ["Live Channels", "+17K (Standard) / +33K (Premium)", "85 – 150 mostly domestic"],
                  ["VOD Movies & Series", "+100K (Standard) / +120K (Premium)", "Limited broadcast catch-up"],
                  ["Multi-Device Options", "Flexible 1 to 5 screens", "Often fixed at 2–3 or paid 4K add-on"],
                  ["Player Choice", "TiviMate, IPTV Smarters, UHF, VLC, Kodi", "Locked to provider app only"],
                  ["Auto-Renewal", "Never — pay once in USD", "Recurring monthly charge"],
                ].map(([point, ours, theirs]) => (
                  <tr key={point}>
                    <th scope="row" className="px-6 py-4 font-bold text-[var(--color-fg)]">{point}</th>
                    <td className="px-6 py-4 font-semibold text-[var(--color-blue-ink)]">{ours}</td>
                    <td className="px-6 py-4 text-[var(--color-muted)]">{theirs}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-[20px] border border-[var(--color-edge)] bg-white p-6">
              <h2 className="font-display text-xl font-extrabold text-[var(--color-fg)]">
                When does a dedicated IPTV service make more sense?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                If you watch international programming, want both live TV and an extensive VOD catalog in one app, or prefer choosing your own player (like TiviMate on Android TV or UHF on Apple TV) without $90 monthly bills, a dedicated IPTV plan delivers far more flexibility. Check our{" "}
                <Link href="/pricing" className="font-semibold text-[var(--color-blue)] underline underline-offset-2">
                  Standard &amp; Premium plans
                </Link>
                .
              </p>
            </div>
            <div className="rounded-[20px] border border-[var(--color-edge)] bg-white p-6">
              <h2 className="font-display text-xl font-extrabold text-[var(--color-fg)]">
                What internet speed keeps both running smoothly?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                Both IPTV and mainstream OTT rely on stable broadband—at least 10 Mbps for HD and 25+ Mbps for 4K. Try our{" "}
                <Link href="/free-trial" className="font-semibold text-[var(--color-blue)] underline underline-offset-2">
                  24-hour free trial
                </Link>{" "}
                to test channel speed on your home Wi-Fi before deciding.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--color-edge)] bg-white py-14">
        <div className="wrap max-w-4xl">
          <h2 className="font-display text-2xl font-extrabold text-[var(--color-fg)]">
            IPTV vs online TV questions
          </h2>
          <div className="mt-6">
            <FaqAccordion items={COMPARE_FAQS} />
          </div>
        </div>
      </section>

      <BottomCta />
    </>
  );
}
