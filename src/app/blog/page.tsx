import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { breadcrumbSchema, graphJsonLd, webPageSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { CorePageHero } from "@/components/CorePageHero";
import { BottomCta } from "@/components/BottomCta";
import { BLOG_CATEGORIES } from "@/data/blogCategories";
import { ALL_BLOG_POSTS, getPostsByCategory } from "@/data/blog";
import { BRAND_NAME } from "@/lib/site";

const TITLE = `IPTV Reviews, Benchmarks & Buyer Guides | ${BRAND_NAME}`;
const DESC =
  "Read 100 in-depth IPTV reviews, player comparisons, US device setup guides, pricing breakdowns, and troubleshooting tutorials from My IPTV Sub.";

export const metadata = buildPageMetadata({
  path: "/blog",
  title: TITLE,
  description: DESC,
});

export default function BlogIndexPage() {
  return (
    <>
      <JsonLd
        data={graphJsonLd([
          webPageSchema({ path: "/blog", title: TITLE, description: DESC }),
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Blog & IPTV Reviews", url: "/blog" },
          ]),
        ])}
      />

      <CorePageHero
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Blog", url: "/blog" },
        ]}
        eyebrow="100 Research-Backed Guides"
        h1="IPTV Reviews, Streaming Benchmarks, and Technical Guides"
        takeaway={`Browse ${ALL_BLOG_POSTS.length} structured IPTV reviews, hardware benchmarks, player setup walkthroughs, US broadband guides, and honest buying breakdowns organized across 6 topic clusters.`}
        audience="Written for United States cord-cutters, smart TV owners, and sports fans evaluating IPTV technology and plans with verified technical sources."
        primaryCta="trial"
      />

      <section className="py-12 lg:py-16">
        <div className="wrap">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-extrabold text-[var(--color-fg)] sm:text-3xl">
              Explore 6 IPTV topic hubs
            </h2>
            <p className="mt-2 text-sm text-[var(--color-muted)] sm:text-base">
              Every guide lives inside a structured cluster and connects directly to our device setup steps and USD pricing plans.
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {BLOG_CATEGORIES.map((cat) => {
              const count = getPostsByCategory(cat.slug).length;
              return (
                <Link
                  key={cat.slug}
                  href={`/blog/category/${cat.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-[var(--color-edge)] bg-white p-6 transition-colors hover:border-[var(--color-blue)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--color-canvas)] text-[var(--color-blue)]">
                        <BookOpen className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="rounded-full bg-[var(--color-canvas)] px-3 py-1 text-xs font-bold text-[var(--color-blue-ink)]">
                        {count} guides
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-extrabold text-[var(--color-fg)] group-hover:text-[var(--color-blue)]">
                      {cat.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                      {cat.takeaway}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[var(--color-blue)]">
                    Open {cat.name} hub <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--color-edge)] bg-white py-12 lg:py-16">
        <div className="wrap space-y-12">
          {BLOG_CATEGORIES.map((cat) => {
            const posts = getPostsByCategory(cat.slug);
            return (
              <div key={cat.slug} id={cat.slug}>
                <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[var(--color-edge)] pb-3">
                  <h2 className="font-display text-xl font-extrabold text-[var(--color-fg)] sm:text-2xl">
                    {cat.name}
                  </h2>
                  <Link
                    href={`/blog/category/${cat.slug}`}
                    className="text-sm font-bold text-[var(--color-blue)] hover:underline"
                  >
                    View all {posts.length} in {cat.name} &rarr;
                  </Link>
                </div>

                <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {posts.map((post) => (
                    <article
                      key={post.slug}
                      className="flex flex-col justify-between rounded-2xl border border-[var(--color-edge)] bg-[var(--color-canvas)] p-5"
                    >
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--color-coral-ink)]">
                          {post.keyword}
                        </p>
                        <h3 className="mt-1.5 font-display text-base font-extrabold leading-snug text-[var(--color-fg)]">
                          <Link
                            href={`/blog/${post.slug}`}
                            className="hover:text-[var(--color-blue)] hover:underline"
                          >
                            {post.h1}
                          </Link>
                        </h3>
                        <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[var(--color-muted)] sm:text-sm">
                          {post.takeaway}
                        </p>
                      </div>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[var(--color-blue)] hover:underline"
                      >
                        Read full guide <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <BottomCta />
    </>
  );
}
