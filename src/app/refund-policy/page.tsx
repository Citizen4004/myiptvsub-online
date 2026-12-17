import Link from "next/link";
import { buildPageMetadata } from "@/lib/seo";
import { breadcrumbSchema, graphJsonLd, webPageSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { CorePageHero } from "@/components/CorePageHero";
import { BottomCta } from "@/components/BottomCta";
import { BRAND_NAME, CONTACT_PHONE, waInquiryUrl } from "@/lib/site";

const TITLE = `7-Day IPTV Refund Policy & Eligibility | ${BRAND_NAME}`; // 53 chars
const DESC =
  "Read the My IPTV Sub 7-day refund policy for Standard and Premium plans. Request troubleshooting or a refund directly via WhatsApp within 7 days of activation.";

export const metadata = buildPageMetadata({
  path: "/refund-policy",
  title: TITLE,
  description: DESC,
});

export default function RefundPolicyPage() {
  return (
    <>
      <JsonLd
        data={graphJsonLd([
          webPageSchema({ path: "/refund-policy", title: TITLE, description: DESC }),
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Refund Policy", url: "/refund-policy" },
          ]),
        ])}
      />
      <CorePageHero
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Refund Policy", url: "/refund-policy" },
        ]}
        eyebrow="Customer Guarantee"
        h1="Our 7-Day IPTV Refund Policy and How Claims Work"
        takeaway="Every new Standard or Premium subscription from My IPTV Sub includes a straightforward 7-day refund window if technical issues cannot be resolved on your device. All refund requests are handled directly on WhatsApp."
        audience="This policy is written for new United States subscribers reviewing money-back protections before ordering a multi-month plan."
        primaryCta="contact"
      />
      <section className="py-14">
        <div className="wrap max-w-4xl space-y-6 rounded-[20px] border border-[var(--color-edge)] bg-white p-6 shadow-sm sm:p-10">
          <div>
            <h2 className="font-display text-2xl font-extrabold text-[var(--color-fg)]">
              Who qualifies for a 7-day refund?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
              First-time Standard or Premium subscribers who experience unresolved playback or compatibility errors within 7 calendar days of activation qualify after completing basic device troubleshooting with our WhatsApp technicians.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-extrabold text-[var(--color-fg)]">
              How do I submit a refund request?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
              Message our support desk directly on{" "}
              <a href={waInquiryUrl()} target="_blank" rel="noopener noreferrer" className="font-semibold text-[var(--color-blue)] underline underline-offset-2">
                WhatsApp ({CONTACT_PHONE})
              </a>{" "}
              with your order details. Also consider testing our{" "}
              <Link href="/free-trial" className="font-semibold text-[var(--color-blue)] underline underline-offset-2">
                24-hour free trial
              </Link>{" "}
              or reviewing our{" "}
              <Link href="/setup-guide" className="font-semibold text-[var(--color-blue)] underline underline-offset-2">
                device setup guides
              </Link>{" "}
              first.
            </p>
          </div>
        </div>
      </section>
      <BottomCta />
    </>
  );
}
