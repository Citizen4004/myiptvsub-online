import Link from "next/link";
import { Film, Globe, Newspaper, Shield, Sparkles, Trophy, Tv } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { breadcrumbSchema, graphJsonLd, webPageSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { CorePageHero } from "@/components/CorePageHero";
import { BottomCta } from "@/components/BottomCta";
import { BRAND_NAME } from "@/lib/site";

const TITLE = `IPTV Channel List: +17K to +33K Live TV | ${BRAND_NAME}`;
const DESC =
  "Explore our IPTV channel list spanning US national networks, 4K live sports, news, international stations, and up to +120K movies & shows on 1 to 5 devices.";

export const metadata = buildPageMetadata({
  path: "/channels",
  title: TITLE,
  description: DESC,
});

const CATEGORIES = [
  {
    icon: Tv,
    name: "US National & Regional Networks",
    count: "3,500+ US Feeds",
    desc: "Regional & national broadcast affiliates, cable entertainment, lifestyle, and network primetime.",
  },
  {
    icon: Trophy,
    name: "Live Sports & 60fps PPV",
    count: "4,200+ Sports Channels",
    desc: "Football, basketball, baseball, hockey, Formula 1, soccer leagues, golf, tennis, and live fight nights.",
  },
  {
    icon: Newspaper,
    name: "24/7 News & Financial Networks",
    count: "1,400+ News Feeds",
    desc: "National US news desks, local broadcast news, business markets, and global news bureaus.",
  },
  {
    icon: Film,
    name: "Movies & Series VOD Library",
    count: "+100K to +120K Titles",
    desc: "New releases, classic cinema, documentaries, and complete multi-season TV series with subtitle tracks.",
  },
  {
    icon: Shield,
    name: "Kids & Family Entertainment",
    count: "900+ Family Channels",
    desc: "Animation, educational programming, and family-friendly movie hubs with PIN/parental group lock support in TiviMate.",
  },
  {
    icon: Globe,
    name: "International & Multilingual Groups",
    count: "24,000+ Global Feeds",
    desc: "Spanish, UK, Canadian, European, South Asian, Middle Eastern, East Asian, and Latin American programming.",
  },
];

export default function ChannelsPage() {
  return (
    <>
      <JsonLd
        data={graphJsonLd([
          webPageSchema({ path: "/channels", title: TITLE, description: DESC }),
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "IPTV Channel List", url: "/channels" },
          ]),
        ])}
      />

      <CorePageHero
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Channels", url: "/channels" },
        ]}
        eyebrow="Live Lineup & VOD"
        h1="What Is Included in Our IPTV Channel List?"
        takeaway="Our IPTV channel list organizes +17K (Standard) to +33K (Premium) worldwide live channels and +100K to +120K VOD titles into clean sports, news, regional, family, and international groups with full EPG TV guide listings."
        audience="This lineup guide is written for US households checking category depth before starting a 24-hour free trial."
        primaryCta="trial"
      />

      <section className="py-14 lg:py-16">
        <div className="wrap grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <div key={cat.name} className="rounded-[20px] border border-[var(--color-edge)] bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-blue-soft)] text-[var(--color-blue)]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full bg-[var(--color-surface-2)] px-3 py-1 text-xs font-bold text-[var(--color-fg)]">
                    {cat.count}
                  </span>
                </div>
                <h2 className="mt-4 font-display text-xl font-extrabold text-[var(--color-fg)]">{cat.name}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">{cat.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="wrap mt-12 rounded-[20px] border border-[var(--color-edge)] bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-start gap-3">
            <Sparkles className="mt-1 h-5 w-5 shrink-0 text-[var(--color-blue)]" aria-hidden="true" />
            <div>
              <h2 className="font-display text-2xl font-extrabold text-[var(--color-fg)]">
                Can I hide unwanted channel countries in my player app?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                Yes. Players like TiviMate and IPTV Smarters let you toggle off international groups you do not watch and pin favorite US or sports folders to the top. If you want our support team to pre-trim your playlist before sending it, ask when you order on WhatsApp or review our{" "}
                <Link href="/pricing" className="font-semibold text-[var(--color-blue)] underline underline-offset-2">
                  Standard and Premium plans
                </Link>{" "}
                and{" "}
                <Link href="/4k-iptv" className="font-semibold text-[var(--color-blue)] underline underline-offset-2">
                  IPTV 4K quality specs
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      <BottomCta />
    </>
  );
}
