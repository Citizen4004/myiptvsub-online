import { buildPageMetadata } from "@/lib/seo";
import { breadcrumbSchema, graphJsonLd, webPageSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { CorePageHero } from "@/components/CorePageHero";
import { SearchClient } from "@/components/SearchClient";
import { BottomCta } from "@/components/BottomCta";
import { BRAND_NAME } from "@/lib/site";

const TITLE = `Search IPTV Guides, Setup Tutorials & FAQ | ${BRAND_NAME}`;
const DESC =
  "Search across 100+ IPTV setup guides, player tutorials, troubleshooting articles, US channel guides, and Standard & Premium pricing FAQs at My IPTV Sub.";

export const metadata = buildPageMetadata({
  path: "/search",
  title: TITLE,
  description: DESC,
});

export default function SearchPage() {
  return (
    <>
      <JsonLd
        data={graphJsonLd([
          webPageSchema({ path: "/search", title: TITLE, description: DESC }),
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Search", url: "/search" },
          ]),
        ])}
      />

      <CorePageHero
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Search", url: "/search" },
        ]}
        eyebrow="Site Search"
        h1="Search All IPTV Setup Guides, Reviews, and Plan Resources"
        takeaway="Filter My IPTV Sub's entire library of core plans, device setup tutorials, category hubs, and 100 technical guides instantly by player, hardware, or topic."
        audience="Built for United States viewers looking for a quick answer, device tutorial, or troubleshooting guide without hunting through menus."
        primaryCta="trial"
      />

      <section className="py-12 lg:py-16">
        <div className="wrap">
          <SearchClient />
        </div>
      </section>

      <BottomCta />
    </>
  );
}
