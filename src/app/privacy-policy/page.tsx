import Link from "next/link";
import { buildPageMetadata } from "@/lib/seo";
import { breadcrumbSchema, graphJsonLd, webPageSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { CorePageHero } from "@/components/CorePageHero";
import { BottomCta } from "@/components/BottomCta";
import { BRAND_NAME, CONTACT_EMAIL, CONTACT_PHONE } from "@/lib/site";

const TITLE = `Privacy Policy & Data Handling | ${BRAND_NAME}`; // 45 chars -> let's make it 50-60!
const TITLE_FIXED = `Privacy Policy: Minimal Data Collection | ${BRAND_NAME}`; // 55 chars
const DESC =
  "Read the My IPTV Sub privacy policy explaining minimal data handling, zero on-site payment card storage, and direct WhatsApp customer communication.";

export const metadata = buildPageMetadata({
  path: "/privacy-policy",
  title: TITLE_FIXED,
  description: DESC,
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd
        data={graphJsonLd([
          webPageSchema({ path: "/privacy-policy", title: TITLE_FIXED, description: DESC }),
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Privacy Policy", url: "/privacy-policy" },
          ]),
        ])}
      />
      <CorePageHero
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Privacy Policy", url: "/privacy-policy" },
        ]}
        eyebrow="Privacy & Transparency"
        h1="Our Privacy Policy and Minimal Data Practices"
        takeaway="My IPTV Sub collects no on-site checkout forms or stored credit card numbers because every trial and subscription starts directly on WhatsApp. We retain only the minimum account identifiers needed to issue and support your streaming login."
        audience="This privacy notice is written for United States visitors browsing myiptvsub.online or contacting our WhatsApp desk."
        primaryCta="contact"
      />
      <section className="py-14">
        <div className="wrap max-w-4xl space-y-6 rounded-[20px] border border-[var(--color-edge)] bg-white p-6 shadow-sm sm:p-10">
          <div>
            <h2 className="font-display text-2xl font-extrabold text-[var(--color-fg)]">
              What information is collected when you visit this site?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
              This website does not present web lead forms, newsletter popups, or on-site card checkout fields. Basic server access logs may record standard browser metadata for uptime and security.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-extrabold text-[var(--color-fg)]">
              How is WhatsApp support information used?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
              When you message WhatsApp ({CONTACT_PHONE}), your message is used solely to deliver trial or subscription credentials and troubleshoot setup questions. Registered desk address: {CONTACT_EMAIL}. Review our{" "}
              <Link href="/terms" className="font-semibold text-[var(--color-blue)] underline underline-offset-2">
                Terms of Service
              </Link>{" "}
              or{" "}
              <Link href="/contact" className="font-semibold text-[var(--color-blue)] underline underline-offset-2">
                Contact page
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
      <BottomCta />
    </>
  );
}
