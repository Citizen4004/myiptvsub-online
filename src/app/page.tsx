import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Cpu,
  Film,
  Globe,
  Headphones,
  Layers,
  ShieldCheck,
  Sparkles,
  Tv,
  Wifi,
  Zap,
} from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import {
  faqSchema,
  graphJsonLd,
  servicePlansSchema,
  webPageSchema,
} from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { PricingSection } from "@/components/PricingSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { BottomCta } from "@/components/BottomCta";
import { HOME_FAQS } from "@/data/homeFaqs";
import { SETUP_GUIDES } from "@/data/setupGuides";
import {
  BRAND_NAME,
  CONTACT_PHONE,
  waFreeTrialUrl,
  waInquiryUrl,
  withBasePath,
} from "@/lib/site";

const PAGE_TITLE = `IPTV Service for US Households & 4K TV | ${BRAND_NAME}`;
const PAGE_DESC =
  "Reliable IPTV service for US households. Stream +17K to +33K live channels, 4K sports, and up to +120K VOD on 1 to 5 devices. Start a free 24h trial.";

export const metadata = buildPageMetadata({
  path: "/",
  title: PAGE_TITLE,
  description: PAGE_DESC,
});

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={graphJsonLd([
          webPageSchema({
            path: "/",
            title: PAGE_TITLE,
            description: PAGE_DESC,
          }),
          servicePlansSchema(),
          faqSchema(HOME_FAQS),
        ])}
      />

      {/* 1. Split Hero Section */}
      <section className="relative overflow-hidden border-b border-[var(--color-edge)] bg-white py-12 lg:py-16">
        <div className="bg-grid-masked pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="wrap relative grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--color-coral-ink)]">
              <span className="h-2 w-2 rounded-full bg-[var(--color-coral)]" aria-hidden="true" />
              Live TV, Sports &amp; 4K VOD for US Households
            </p>

            <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-[var(--color-fg)] sm:text-5xl">
              Reliable IPTV Service for Every Screen &ndash;{" "}
              <span className="text-[var(--color-blue)]">{BRAND_NAME}</span>
            </h1>

            <div className="mt-5 rounded-2xl border border-[var(--color-edge)] bg-[var(--color-canvas)] p-4">
              <p className="text-sm leading-relaxed text-[var(--color-fg)] sm:text-base">
                <strong className="font-bold text-[var(--color-blue-ink)]">Key takeaway:</strong>{" "}
                My IPTV Sub delivers +17K to +33K worldwide live channels and up to +120K movies and TV shows on 1 to 5 devices starting at $13.99/month with zero contracts or cable boxes.
              </p>
              <p className="mt-2 text-xs font-medium text-[var(--color-muted)] sm:text-sm">
                This service is built for United States cord-cutters who want stable HD/4K live sports, local networks, and instant WhatsApp support.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={waFreeTrialUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-coral-ink)] px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#a6242a]"
              >
                Free 24h Trial
              </a>
              <a
                href="#pricing"
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-blue)] px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[var(--color-blue-ink)]"
              >
                Subscribe Now
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#how-it-works"
                className="inline-flex items-center px-2 py-2 text-sm font-bold text-[var(--color-fg)] underline decoration-[var(--color-edge)] underline-offset-4 hover:text-[var(--color-blue)]"
              >
                How It Works
              </a>
            </div>

            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2.5 text-xs font-semibold text-[var(--color-muted)]">
              {[
                { icon: Zap, text: "Activation under 10 min" },
                { icon: Headphones, text: "24/7 WhatsApp support" },
                { icon: ShieldCheck, text: "No auto-renewal" },
                { icon: Clock, text: "24h free trial" },
                { icon: CheckCircle2, text: "7-day refund window" },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.text} className="inline-flex items-center gap-1.5">
                    <Icon className="h-4 w-4 text-[var(--color-blue)]" aria-hidden="true" />
                    <span>{item.text}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[20px] border border-[var(--color-edge)] bg-[var(--color-navy)] shadow-xl">
              <img
                src={withBasePath("/images/hero-streaming.svg")}
                alt="My IPTV Sub 4K streaming TV screen displaying Live TV, Movies, TV Series, and Sports 60fps tiles"
                width={1280}
                height={760}
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. About the Service */}
      <section className="py-16 lg:py-20">
        <div className="wrap grid items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-coral-ink)]">
              About the service
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[var(--color-fg)] sm:text-4xl">
              How does our IPTV service replace costly cable bundles?
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--color-muted)]">
              Instead of paying $110+ every month for rented set-top boxes and multi-year cable agreements, an Internet Protocol Television service streams live broadcasts and on-demand libraries directly over your existing US home internet.
            </p>
            <p className="mt-3 text-base leading-relaxed text-[var(--color-muted)]">
              With {BRAND_NAME}, you choose either our <strong>Standard</strong> or <strong>Premium</strong> tier, pick 1 to 5 simultaneous devices, and connect inside standard player apps like TiviMate, IPTV Smarters, or UHF. Read our{" "}
              <Link href="/channels" className="font-semibold text-[var(--color-blue)] underline underline-offset-2">
                IPTV channel list breakdown
              </Link>{" "}
              or{" "}
              <Link href="/setup-guide" className="font-semibold text-[var(--color-blue)] underline underline-offset-2">
                device setup guides
              </Link>{" "}
              for full details.
            </p>
          </div>

          <div className="rounded-[20px] border border-[var(--color-edge)] bg-white p-6 shadow-sm lg:col-span-5">
            <h3 className="font-display text-lg font-extrabold text-[var(--color-fg)]">
              At a glance
            </h3>
            <dl className="mt-4 divide-y divide-[var(--color-edge)] text-sm">
              {[
                ["Live Channels", "+17K (Standard) / +33K (Premium)"],
                ["VOD Library", "+100K (Standard) / +120K (Premium)"],
                ["Video Quality", "4K UHD, FHD 60fps & HD"],
                ["Plans & Devices", "Standard & Premium (1–5 screens)"],
                ["Activation Time", "Under 10 minutes via WhatsApp"],
                ["Support Line", CONTACT_PHONE],
              ].map(([label, val]) => (
                <div key={label} className="flex items-center justify-between gap-4 py-3">
                  <dt className="font-medium text-[var(--color-muted)]">{label}</dt>
                  <dd className="text-right font-bold text-[var(--color-fg)]">{val}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* 3. Pricing Section (Single Standard/Premium + 1-5 Devices Switcher) */}
      <div className="border-y border-[var(--color-edge)] bg-[var(--color-surface-2)]/50">
        <PricingSection />
      </div>

      {/* 4. Features 6-card Grid */}
      <section className="py-16 lg:py-20">
        <div className="wrap">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-coral-ink)]">
              Built for reliability
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[var(--color-fg)] sm:text-4xl">
              What is included in every IPTV service subscription?
            </h2>
            <p className="mt-3 text-base text-[var(--color-muted)]">
              Every Standard and Premium subscription includes our core infrastructure, instant guide sync, and direct WhatsApp technician assistance.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Tv,
                title: "Up to +33K Live Channels",
                desc: "Major US networks, local broadcast stations, news, kids, entertainment, and international channels in one searchable playlist.",
              },
              {
                icon: Film,
                title: "Up to +120K Movies & Series",
                desc: "On-demand movies and complete TV box sets refreshed weekly with clear poster artwork and subtitle support.",
              },
              {
                icon: Sparkles,
                title: "4K UHD & 60fps Sports",
                desc: "Smooth high-framerate feeds for football, basketball, MMA, soccer, and live pay-per-view events with Premium routing options.",
              },
              {
                icon: Wifi,
                title: "Anti-Freeze Multi-CDN Servers",
                desc: "Load-balanced West Coast and US edge servers engineered to stay steady during prime-time evening hours.",
              },
              {
                icon: Layers,
                title: "Full EPG TV Guide",
                desc: "Up-to-date XMLTV schedule listings so your Firestick, Smart TV, or Apple TV feels just like a classic cable guide.",
              },
              {
                icon: Headphones,
                title: "24/7 Real WhatsApp Technicians",
                desc: "No ticket queues or broken web forms—message our US support team directly on WhatsApp anytime.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-[20px] border border-[var(--color-edge)] bg-white p-6 shadow-sm"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-blue-soft)] text-[var(--color-blue)]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-xl font-extrabold text-[var(--color-fg)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. How It Works */}
      <section id="how-it-works" className="border-y border-[var(--color-edge)] bg-white py-16 lg:py-20">
        <div className="wrap">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-coral-ink)]">
                How it works
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-[var(--color-fg)] sm:text-4xl">
                How do you start streaming in under 10 minutes?
              </h2>
              <p className="mt-2 max-w-2xl text-base text-[var(--color-muted)]">
                Activation takes three straightforward steps via WhatsApp—no shipping delays and no technician home visit.
              </p>
            </div>
            <a
              href={waFreeTrialUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[var(--color-blue)] px-5 py-3 text-sm font-bold text-white hover:bg-[var(--color-blue-ink)]"
            >
              Get Started on WhatsApp
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Pick Standard, Premium, or Free Trial",
                desc: "Select your plan tier, duration (1 to 12 months), and device count (1 to 5 screens), or click Free 24h Trial to test first.",
              },
              {
                step: "02",
                title: "Receive Credentials on WhatsApp",
                desc: "Your pre-filled WhatsApp message opens directly with our desk. We reply in under 10 minutes with Xtream Codes and M3U details.",
              },
              {
                step: "03",
                title: "Sign In and Watch in 4K",
                desc: "Enter the Server URL, Username, and Password into TiviMate, IPTV Smarters, or UHF and start watching across your home.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-[20px] border border-[var(--color-edge)] bg-[var(--color-canvas)] p-6"
              >
                <span className="font-display text-3xl font-extrabold text-[var(--color-blue)]">
                  {item.step}
                </span>
                <h3 className="mt-3 font-display text-xl font-extrabold text-[var(--color-fg)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Devices Grid */}
      <section className="py-16 lg:py-20">
        <div className="wrap">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-coral-ink)]">
                Supported hardware
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-[var(--color-fg)] sm:text-4xl">
                Which devices work with our IPTV setup guides?
              </h2>
              <p className="mt-2 max-w-2xl text-base text-[var(--color-muted)]">
                Follow our dedicated step-by-step instructions for every TV, streaming stick, phone, laptop, and set-top box.
              </p>
            </div>
            <Link
              href="/setup-guide"
              className="text-sm font-bold text-[var(--color-blue)] hover:underline"
            >
              View all setup guides &rarr;
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SETUP_GUIDES.map((guide) => (
              <Link
                key={guide.slug}
                href={`/setup-guide/${guide.slug}`}
                className="group rounded-[20px] border border-[var(--color-edge)] bg-white p-5 shadow-sm transition-all hover:border-[var(--color-blue)] hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--color-blue-soft)] text-[var(--color-blue)]">
                    <Cpu className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <ArrowRight className="h-4 w-4 text-[var(--color-muted)] transition-transform group-hover:translate-x-1 group-hover:text-[var(--color-blue)]" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-lg font-extrabold text-[var(--color-fg)]">
                  {guide.shortName}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-muted)]">
                  {guide.summary}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. IPTV vs Online TV & Cable Comparison */}
      <section className="border-y border-[var(--color-edge)] bg-white py-16 lg:py-20">
        <div className="wrap">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-coral-ink)]">
                Cost &amp; feature comparison
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-[var(--color-fg)] sm:text-4xl">
                How does My IPTV Sub compare to mainstream online TV?
              </h2>
              <p className="mt-2 max-w-2xl text-base text-[var(--color-muted)]">
                Mainstream US vMVPDs charge $75–$90+ per month for 85–150 channels. See how Standard and Premium IPTV pricing compares over 12 months.
              </p>
            </div>
            <Link
              href="/compare/iptv-vs-online-tv"
              className="text-sm font-bold text-[var(--color-blue)] hover:underline"
            >
              Read full IPTV vs Online TV guide &rarr;
            </Link>
          </div>

          <div className="mt-8 overflow-x-auto rounded-[20px] border border-[var(--color-edge)]">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead className="bg-[var(--color-canvas)] text-xs font-bold uppercase tracking-wider text-[var(--color-muted)]">
                <tr>
                  <th className="px-6 py-4">Feature</th>
                  <th className="px-6 py-4 text-[var(--color-blue)]">My IPTV Sub (Standard / Premium)</th>
                  <th className="px-6 py-4">Typical US Cable / Online TV Bundle</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-edge)] bg-white">
                {[
                  ["1-Year Cost (1 Screen)", "$64.99 – $79.99/year", "$900 – $1,440/year"],
                  ["Live Channel Count", "+17K Standard / +33K Premium", "85 – 160 channels"],
                  ["VOD Movies & Series", "+100K Standard / +120K Premium", "Limited or extra add-on"],
                  ["Multi-Device Scaling", "1 to 5 simultaneous devices", "Often capped or $10–$20/mo add-on"],
                  ["Contracts & Auto-Renewal", "None — pay once in USD", "Recurring billing / annual hikes"],
                  ["Free Trial", "24h free trial on WhatsApp (no card)", "Requires credit card upfront"],
                ].map(([feat, ours, theirs]) => (
                  <tr key={feat}>
                    <th scope="row" className="px-6 py-4 font-bold text-[var(--color-fg)]">{feat}</th>
                    <td className="px-6 py-4 font-semibold text-[var(--color-blue-ink)]">{ours}</td>
                    <td className="px-6 py-4 text-[var(--color-muted)]">{theirs}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 8. Why Switch (2x2) */}
      <section className="py-16 lg:py-20">
        <div className="wrap">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-coral-ink)]">
              Why households switch
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[var(--color-fg)] sm:text-4xl">
              Why do US households choose My IPTV Sub?
            </h2>
            <p className="mt-3 text-base text-[var(--color-muted)]">
              Transparent pricing, instant WhatsApp testing before you pay, and hardware flexibility across every room.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {[
              {
                icon: Globe,
                title: "Nationwide US Optimized Routing",
                desc: "Built for evening prime time and live sports across Pacific, Mountain, Central, and Eastern time zones.",
              },
              {
                icon: ShieldCheck,
                title: "Zero Surprise Card Charges",
                desc: "Because orders are handled directly via WhatsApp with no recurring billing trap, you never wake up to unexpected renewal fees.",
              },
              {
                icon: Layers,
                title: "Two Clear Tiers: Standard & Premium",
                desc: "Start with Standard for everyday HD/4K viewing, or pick Premium for priority 60fps sports routes and 7-day catch-up archive.",
              },
              {
                icon: CheckCircle2,
                title: "Test Free for 24 Hours First",
                desc: "Verify your Wi-Fi speed, EPG layout, and favorite channels during live prime time before spending a dollar.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-4 rounded-[20px] border border-[var(--color-edge)] bg-white p-6 shadow-sm"
                >
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--color-blue-soft)] text-[var(--color-blue)]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-extrabold text-[var(--color-fg)]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. FAQ + From the Blog */}
      <section className="border-t border-[var(--color-edge)] bg-white py-16 lg:py-20">
        <div className="wrap grid items-start gap-10 lg:grid-cols-12">
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-coral-ink)]">
              FAQ &amp; Guides
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[var(--color-fg)]">
              Common questions about our IPTV service
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
              Need an answer tailored to your TV or internet plan? Chat directly with a technician on WhatsApp or explore our in-depth guides below.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/faq"
                className="rounded-xl border border-[var(--color-edge)] bg-[var(--color-canvas)] px-4 py-2 text-xs font-bold text-[var(--color-fg)] hover:border-[var(--color-blue)]"
              >
                Full FAQ Page
              </Link>
              <a
                href={waInquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-[var(--color-blue)] px-4 py-2 text-xs font-bold text-white hover:bg-[var(--color-blue-ink)]"
              >
                Ask on WhatsApp
              </a>
            </div>

            <div className="mt-8 rounded-[20px] border border-[var(--color-edge)] bg-[var(--color-canvas)] p-5">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-base font-extrabold text-[var(--color-fg)]">
                  From the blog
                </h3>
                <Link href="/blog" className="text-xs font-bold text-[var(--color-blue)] hover:underline">
                  All 100+ guides &rarr;
                </Link>
              </div>
              <ul className="mt-4 space-y-3 text-sm">
                {[
                  { slug: "what-is-iptv", title: "What Is IPTV? Architecture, Protocols & How Streaming Works" },
                  { slug: "best-iptv-service-2026", title: "Best IPTV Service 2026: How to Evaluate Stability & 4K Quality" },
                  { slug: "iptv-in-usa", title: "IPTV in USA: Broadband Speeds, US Channels & Streaming Setup" },
                  { slug: "is-iptv-legal-in-us", title: "Is IPTV Legal in the US? Licensing, DMCA & Consumer Facts" },
                ].map((post) => (
                  <li key={post.slug}>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="block font-semibold text-[var(--color-fg)] transition-colors hover:text-[var(--color-blue)]"
                    >
                      {post.title} &rarr;
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <FaqAccordion items={HOME_FAQS} />
          </div>
        </div>
      </section>

      {/* 10. Bottom CTA */}
      <BottomCta />
    </>
  );
}
