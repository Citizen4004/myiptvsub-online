import Link from "next/link";
import { Globe, Headphones, ShieldCheck, Zap } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { breadcrumbSchema, graphJsonLd, webPageSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { CorePageHero } from "@/components/CorePageHero";
import { BottomCta } from "@/components/BottomCta";
import { BRAND_NAME, CONTACT_EMAIL, CONTACT_PHONE } from "@/lib/site";

const TITLE = `About ${BRAND_NAME}: US IPTV Service Provider | Plans`;
const DESC =
  "Learn about My IPTV Sub—an IPTV service provider built for United States homes with Standard and Premium plans, 24h free trials, and WhatsApp support.";

export const metadata = buildPageMetadata({
  path: "/about",
  title: TITLE,
  description: DESC,
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={graphJsonLd([
          webPageSchema({ path: "/about", title: TITLE, description: DESC }),
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "About Us", url: "/about" },
          ]),
        ])}
      />

      <CorePageHero
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "About", url: "/about" },
        ]}
        eyebrow="Who We Are"
        h1="About My IPTV Sub as a US IPTV Service Provider"
        takeaway="My IPTV Sub is an independent IPTV service provider focused on straightforward USD plans, instant WhatsApp onboarding, and multi-device support for United States homes. We operate without auto-renewal traps or hidden box rental fees."
        audience="This company overview is written for prospective subscribers checking who operates My IPTV Sub and how our technical support works."
        primaryCta="contact"
      />

      <section className="py-14 lg:py-16">
        <div className="wrap grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Globe,
              title: "Nationwide US Focus",
              desc: "Server routing, Pacific-to-Eastern time zone EPG listings, and USD pricing tailored for American households.",
            },
            {
              icon: Zap,
              title: "Fast WhatsApp Activation",
              desc: "Direct human onboarding via WhatsApp (+1 209-755-9199) delivers test lines and plan logins in minutes.",
            },
            {
              icon: ShieldCheck,
              title: "Clear 7-Day Refund Window",
              desc: "Test free for 24 hours first, and rely on our 7-day refund policy if your setup does not match expectations.",
            },
            {
              icon: Headphones,
              title: "One Support Channel",
              desc: `All orders, trials, and device guidance run through WhatsApp, backed by desk email ${CONTACT_EMAIL}.`,
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="rounded-[20px] border border-[var(--color-edge)] bg-white p-6 shadow-sm">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-blue-soft)] text-[var(--color-blue)]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="mt-4 font-display text-lg font-extrabold text-[var(--color-fg)]">{item.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">{item.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="wrap mt-12 rounded-[20px] border border-[var(--color-edge)] bg-white p-6 shadow-sm sm:p-8">
          <h2 className="font-display text-2xl font-extrabold text-[var(--color-fg)]">
            How do we keep setup simple across living room and mobile screens?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
            We publish step-by-step tutorials in our{" "}
            <Link href="/setup-guide" className="font-semibold text-[var(--color-blue)] underline underline-offset-2">
              device setup library
            </Link>{" "}
            and maintain clear{" "}
            <Link href="/pricing" className="font-semibold text-[var(--color-blue)] underline underline-offset-2">
              Standard &amp; Premium plan tables
            </Link>{" "}
            for 1 to 5 devices. For billing or troubleshooting, reach our support line on WhatsApp at {CONTACT_PHONE}.
          </p>
        </div>
      </section>

      <BottomCta />
    </>
  );
}
