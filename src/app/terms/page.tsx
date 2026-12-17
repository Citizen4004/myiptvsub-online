import Link from "next/link";
import { buildPageMetadata } from "@/lib/seo";
import { breadcrumbSchema, graphJsonLd, webPageSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { CorePageHero } from "@/components/CorePageHero";
import { BottomCta } from "@/components/BottomCta";
import { BRAND_NAME, CONTACT_PHONE } from "@/lib/site";

const TITLE = `Terms of Service for IPTV Subscriptions | ${BRAND_NAME}`; // 55 chars
const DESC =
  "Review the My IPTV Sub terms of service covering Standard and Premium device limits, one-time USD payments, acceptable household use, and WhatsApp support.";

export const metadata = buildPageMetadata({
  path: "/terms",
  title: TITLE,
  description: DESC,
});

export default function TermsPage() {
  return (
    <>
      <JsonLd
        data={graphJsonLd([
          webPageSchema({ path: "/terms", title: TITLE, description: DESC }),
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Terms of Service", url: "/terms" },
          ]),
        ])}
      />
      <CorePageHero
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Terms of Service", url: "/terms" },
        ]}
        eyebrow="Service Rules"
        h1="Terms of Service for Standard and Premium Subscriptions"
        takeaway="My IPTV Sub subscriptions are one-time USD agreements for personal household streaming across 1 to 5 authorized screens, with zero automatic billing. Misuse such as credential restreaming or exceeding your chosen device limit can suspend access."
        audience="These terms apply to all United States customers using our free trial or paid Standard and Premium plans."
        primaryCta="pricing"
      />
      <section className="py-14">
        <div className="wrap max-w-4xl space-y-6 rounded-[20px] border border-[var(--color-edge)] bg-white p-6 shadow-sm sm:p-10">
          <div>
            <h2 className="font-display text-2xl font-extrabold text-[var(--color-fg)]">
              How do simultaneous device limits work?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
              Each subscription permits simultaneous playback on the exact number of screens selected on our{" "}
              <Link href="/pricing" className="font-semibold text-[var(--color-blue)] underline underline-offset-2">
                Standard &amp; Premium plans
              </Link>{" "}
              (1 to 5 devices). Exceeding active connections may interrupt playback until extra streams close.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-extrabold text-[var(--color-fg)]">
              Are subscriptions recurring or contract-bound?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
              No. All 1, 3, 6, and 12-month terms expire naturally at the end of the period unless you request a renewal via WhatsApp ({CONTACT_PHONE}). See our{" "}
              <Link href="/refund-policy" className="font-semibold text-[var(--color-blue)] underline underline-offset-2">
                7-day refund policy
              </Link>{" "}
              for refund eligibility.
            </p>
          </div>
        </div>
      </section>
      <BottomCta />
    </>
  );
}
