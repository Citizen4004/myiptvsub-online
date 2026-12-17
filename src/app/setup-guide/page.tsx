import Link from "next/link";
import { ArrowRight, Cpu } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { breadcrumbSchema, graphJsonLd, webPageSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { CorePageHero } from "@/components/CorePageHero";
import { BottomCta } from "@/components/BottomCta";
import { SETUP_GUIDES } from "@/data/setupGuides";
import { BRAND_NAME } from "@/lib/site";

const TITLE = `Setting Up IPTV on Any Device (Guides) | ${BRAND_NAME}`; // 55 chars
const DESC =
  "Step-by-step guides for setting up IPTV on Firestick, Samsung & LG Smart TV, Apple TV, Android TV, iPhone, Windows, Mac, and MAG boxes in under 10 minutes.";

export const metadata = buildPageMetadata({
  path: "/setup-guide",
  title: TITLE,
  description: DESC,
});

export default function SetupGuideHubPage() {
  return (
    <>
      <JsonLd
        data={graphJsonLd([
          webPageSchema({ path: "/setup-guide", title: TITLE, description: DESC }),
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Setup Guides", url: "/setup-guide" },
          ]),
        ])}
      />

      <CorePageHero
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Setup Guides", url: "/setup-guide" },
        ]}
        eyebrow="Step-by-Step Tutorials"
        h1="Complete Guide to Setting Up IPTV on Every Screen"
        takeaway="Setting up IPTV takes less than 10 minutes across Firestick, Smart TVs, Apple TV, Android, iPhone, PC, Mac, and MAG boxes. Install a trusted media player app and paste the Xtream Codes or M3U login sent by our WhatsApp team."
        audience="This hub is written for new My IPTV Sub customers and free-trial testers configuring their living room TV, streaming stick, phone, or computer."
        primaryCta="trial"
      />

      <section className="py-14 lg:py-16">
        <div className="wrap grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SETUP_GUIDES.map((guide) => (
            <Link
              key={guide.slug}
              href={`/setup-guide/${guide.slug}`}
              className="group flex flex-col justify-between rounded-[20px] border border-[var(--color-edge)] bg-white p-6 shadow-sm transition-all hover:border-[var(--color-blue)] hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-blue-soft)] text-[var(--color-blue)]">
                    <Cpu className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <ArrowRight className="h-4 w-4 text-[var(--color-muted)] transition-transform group-hover:translate-x-1 group-hover:text-[var(--color-blue)]" aria-hidden="true" />
                </div>
                <h2 className="mt-4 font-display text-xl font-extrabold text-[var(--color-fg)]">
                  {guide.shortName}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                  {guide.summary}
                </p>
              </div>
              <p className="mt-4 text-xs font-bold text-[var(--color-blue)]">
                Open {guide.shortName} guide &rarr;
              </p>
            </Link>
          ))}
        </div>

        <div className="wrap mt-12 rounded-[20px] border border-[var(--color-edge)] bg-white p-6 shadow-sm sm:p-8">
          <h2 className="font-display text-2xl font-extrabold text-[var(--color-fg)]">
            What login format should I use when setting up IPTV?
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
            When possible, choose <strong>Xtream Codes API</strong> (Server URL, Username, and Password) inside apps like TiviMate, IPTV Smarters, or UHF. Xtream Codes loads faster than raw M3U URLs, separates Live TV from VOD automatically, and populates the EPG TV guide without extra links. Need test credentials first? Grab a{" "}
            <Link href="/free-trial" className="font-semibold text-[var(--color-blue)] underline underline-offset-2">
              24-hour free trial
            </Link>{" "}
            or compare{" "}
            <Link href="/pricing" className="font-semibold text-[var(--color-blue)] underline underline-offset-2">
              multi-device plans
            </Link>
            .
          </p>
        </div>
      </section>

      <BottomCta />
    </>
  );
}
