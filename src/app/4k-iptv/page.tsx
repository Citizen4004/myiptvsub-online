import Link from "next/link";
import { Cpu, Film, Sparkles, Wifi } from "lucide-react";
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

const TITLE = `IPTV 4K Streaming: UHD & 60fps Quality | ${BRAND_NAME}`; // 55 chars
const DESC =
  "Watch IPTV 4K live sports, movies, and series in Ultra HD and 60fps. Learn bandwidth requirements, HEVC codec setup, and Standard vs Premium 4K routing.";

export const metadata = buildPageMetadata({
  path: "/4k-iptv",
  title: TITLE,
  description: DESC,
});

const FAQS_4K = [
  {
    question: "How fast does my internet need to be for IPTV 4K?",
    answer:
      "We recommend at least 25 Mbps sustained download speed per active 4K UHD stream, and 50–100+ Mbps if multiple screens in your US household stream simultaneously.",
  },
  {
    question: "Which devices handle 4K HEVC IPTV streams smoothly?",
    answer:
      "Apple TV 4K, Amazon Firestick 4K / 4K Max, NVIDIA Shield TV Pro, Google TV Streamer, and 2020+ Samsung/LG 4K TVs decode HEVC (H.265) 4K feeds in hardware without stutter.",
  },
  {
    question: "Does Premium include 4K channels compared to Standard?",
    answer:
      "Yes. Standard delivers +17K channels and +100K VOD in crisp FHD and HD quality, while Premium unlocks 4K Ultra HD channels alongside +33K worldwide stations and +120K movies and shows.",
  },
];

export default function FourKIptvPage() {
  return (
    <>
      <JsonLd
        data={graphJsonLd([
          webPageSchema({ path: "/4k-iptv", title: TITLE, description: DESC }),
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "IPTV 4K", url: "/4k-iptv" },
          ]),
          faqSchema(FAQS_4K),
        ])}
      />

      <CorePageHero
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "IPTV 4K", url: "/4k-iptv" },
        ]}
        eyebrow="Ultra HD & 60fps Streaming"
        h1="IPTV 4K Streaming Built for Modern Ultra HD TVs"
        takeaway="True IPTV 4K playback combines HEVC (H.265) compression, 60fps live sports encoding, and at least 25 Mbps sustained broadband bandwidth. Our Premium tier delivers 4K, FHD & HD channels alongside +33K stations and +120K movies and TV shows."
        audience="This page is written for home-theater owners and live sports fans across the United States seeking sharp 4K picture quality without buffering."
        primaryCta="trial"
      />

      <section className="py-14 lg:py-16">
        <div className="wrap grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Sparkles,
              title: "3840×2160 UHD Resolution",
              desc: "Four times the pixel detail of 1080p Full HD on large 55-inch to 85-inch living room screens.",
            },
            {
              icon: Film,
              title: "60fps Live Sports Motion",
              desc: "High frame rates eliminate motion blur during fast-paced NFL, NBA, soccer, and UFC broadcasts.",
            },
            {
              icon: Cpu,
              title: "HEVC & H.264 Adaptive Delivery",
              desc: "Modern HEVC encoding delivers crisp 4K detail at manageable bitrates when paired with hardware decoding.",
            },
            {
              icon: Wifi,
              title: "25+ Mbps Sustained Target",
              desc: "Use Ethernet or 5 GHz Wi-Fi for steady throughput during multi-device evening viewing.",
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div key={card.title} className="rounded-[20px] border border-[var(--color-edge)] bg-white p-6 shadow-sm">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-blue-soft)] text-[var(--color-blue)]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="mt-4 font-display text-lg font-extrabold text-[var(--color-fg)]">{card.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">{card.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="wrap mt-12 rounded-[20px] border border-[var(--color-edge)] bg-white p-6 shadow-sm sm:p-8">
          <h2 className="font-display text-2xl font-extrabold text-[var(--color-fg)]">
            What broadband speeds do different IPTV resolutions require?
          </h2>
          <p className="mt-2 text-sm text-[var(--color-muted)]">
            Live TV streams cannot buffer minutes ahead like Netflix or YouTube, so keeping headroom above your resolution tier prevents stutter. Compare{" "}
            <Link href="/pricing" className="font-semibold text-[var(--color-blue)] underline underline-offset-2">
              Standard vs Premium plans
            </Link>{" "}
            or review our{" "}
            <Link href="/setup-guide/iptv-apple-tv" className="font-semibold text-[var(--color-blue)] underline underline-offset-2">
              Apple TV 4K setup guide
            </Link>
            .
          </p>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[540px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--color-edge)] text-xs font-bold uppercase tracking-wider text-[var(--color-muted)]">
                  <th className="py-3 pr-4">Stream Tier</th>
                  <th className="px-4 py-3">Resolution &amp; Frame Rate</th>
                  <th className="px-4 py-3">Recommended Speed (1 Screen)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-edge)]">
                <tr>
                  <th scope="row" className="py-3.5 pr-4 font-bold text-[var(--color-fg)]">Standard Definition (SD)</th>
                  <td className="px-4 py-3.5">480p / 30fps</td>
                  <td className="px-4 py-3.5 font-semibold text-[var(--color-blue-ink)]">4 – 6 Mbps</td>
                </tr>
                <tr>
                  <th scope="row" className="py-3.5 pr-4 font-bold text-[var(--color-fg)]">Full HD (FHD)</th>
                  <td className="px-4 py-3.5">1080p / 60fps</td>
                  <td className="px-4 py-3.5 font-semibold text-[var(--color-blue-ink)]">10 – 15 Mbps</td>
                </tr>
                <tr>
                  <th scope="row" className="py-3.5 pr-4 font-bold text-[var(--color-fg)]">Ultra HD (4K)</th>
                  <td className="px-4 py-3.5">2160p / 60fps (HEVC)</td>
                  <td className="px-4 py-3.5 font-semibold text-[var(--color-blue-ink)]">25 – 35+ Mbps</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--color-edge)] bg-white py-14">
        <div className="wrap max-w-4xl">
          <h2 className="font-display text-2xl font-extrabold text-[var(--color-fg)]">
            IPTV 4K frequently asked questions
          </h2>
          <div className="mt-6">
            <FaqAccordion items={FAQS_4K} />
          </div>
        </div>
      </section>

      <BottomCta />
    </>
  );
}
