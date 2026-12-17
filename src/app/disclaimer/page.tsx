import Link from "next/link";
import { buildPageMetadata } from "@/lib/seo";
import { breadcrumbSchema, graphJsonLd, webPageSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { CorePageHero } from "@/components/CorePageHero";
import { BottomCta } from "@/components/BottomCta";
import { BRAND_NAME } from "@/lib/site";

const TITLE = `Service & Content Disclaimer | ${BRAND_NAME}`; // 44 chars -> let's make 50-60!
const TITLE_FIXED = `Service Disclaimer & Third-Party Apps | ${BRAND_NAME}`; // 53 chars
const DESC =
  "Read the My IPTV Sub service disclaimer covering third-party IPTV player software, internet speed dependencies, and user legal compliance responsibilities.";

export const metadata = buildPageMetadata({
  path: "/disclaimer",
  title: TITLE_FIXED,
  description: DESC,
});

export default function DisclaimerPage() {
  return (
    <>
      <JsonLd
        data={graphJsonLd([
          webPageSchema({ path: "/disclaimer", title: TITLE_FIXED, description: DESC }),
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Disclaimer", url: "/disclaimer" },
          ]),
        ])}
      />
      <CorePageHero
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Disclaimer", url: "/disclaimer" },
        ]}
        eyebrow="Legal Notice"
        h1="Service Disclaimer for Media Players and Network Conditions"
        takeaway="My IPTV Sub is not affiliated with third-party app developers such as TiviMate, IPTV Smarters, VLC, Apple, Amazon, or Samsung, and streaming quality depends on your local ISP speed and home Wi-Fi. Users are responsible for complying with applicable local and federal laws."
        audience="This disclaimer applies to all readers of our setup guides, blog articles, and subscription pages across the United States."
        primaryCta="trial"
      />
      <section className="py-14">
        <div className="wrap max-w-4xl space-y-6 rounded-[20px] border border-[var(--color-edge)] bg-white p-6 shadow-sm sm:p-10">
          <div>
            <h2 className="font-display text-2xl font-extrabold text-[var(--color-fg)]">
              Are third-party IPTV player apps owned by My IPTV Sub?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
              No. Player names referenced in our{" "}
              <Link href="/setup-guide" className="font-semibold text-[var(--color-blue)] underline underline-offset-2">
                setup tutorials
              </Link>{" "}
              (including TiviMate, IPTV Smarters, UHF, IPTVX, Kodi, Jellyfin, and Plex) belong to their respective owners and are documented solely for compatibility guidance.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-extrabold text-[var(--color-fg)]">
              What affects real-world streaming performance?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
              Channel uptime, ISP peering, router placement, and device hardware decoding all affect live playback. Review our{" "}
              <Link href="/4k-iptv" className="font-semibold text-[var(--color-blue)] underline underline-offset-2">
                4K bandwidth guide
              </Link>{" "}
              and{" "}
              <Link href="/terms" className="font-semibold text-[var(--color-blue)] underline underline-offset-2">
                Terms of Service
              </Link>{" "}
              for details.
            </p>
          </div>
        </div>
      </section>
      <BottomCta />
    </>
  );
}
