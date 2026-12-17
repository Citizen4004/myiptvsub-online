import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { breadcrumbSchema, graphJsonLd, webPageSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { CorePageHero } from "@/components/CorePageHero";
import { BottomCta } from "@/components/BottomCta";
import { BLOG_CATEGORIES, getBlogCategory } from "@/data/blogCategories";
import { getPostsByCategory } from "@/data/blog";
import type { BlogCategorySlug } from "@/lib/blogTypes";

export function generateStaticParams() {
  return BLOG_CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cat = getBlogCategory(slug);
  if (!cat) return {};
  return buildPageMetadata({
    path: `/blog/category/${cat.slug}`,
    title: cat.title,
    description: cat.description,
  });
}

export default async function BlogCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cat = getBlogCategory(slug);
  if (!cat) notFound();

  const posts = getPostsByCategory(cat.slug as BlogCategorySlug);
  const otherCategories = BLOG_CATEGORIES.filter((c) => c.slug !== cat.slug);

  return (
    <>
      <JsonLd
        data={graphJsonLd([
          webPageSchema({
            path: `/blog/category/${cat.slug}`,
            title: cat.title,
            description: cat.description,
          }),
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Blog", url: "/blog" },
            { name: cat.name, url: `/blog/category/${cat.slug}` },
          ]),
        ])}
      />

      <CorePageHero
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Blog", url: "/blog" },
          { name: cat.name, url: `/blog/category/${cat.slug}` },
        ]}
        eyebrow={`Topic Hub · ${posts.length} Guides`}
        h1={cat.h1}
        takeaway={cat.takeaway}
        audience={cat.audience}
        primaryCta="trial"
      />

      <section className="py-12 lg:py-16">
        <div className="wrap">
          <h2 className="font-display text-2xl font-extrabold text-[var(--color-fg)]">
            All {posts.length} guides in {cat.name}
          </h2>
          <p className="mt-2 text-sm text-[var(--color-muted)]">
            Select any article below for direct answers, hardware benchmarks, and verified source links, or inspect{" "}
            <Link href="/pricing" className="font-semibold text-[var(--color-blue)] hover:underline">
              Standard &amp; Premium USD pricing
            </Link>
            .
          </p>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <article
                key={post.slug}
                className="flex flex-col justify-between rounded-2xl border border-[var(--color-edge)] bg-white p-6 shadow-xs"
              >
                <div>
                  <span className="inline-block rounded-full bg-[var(--color-canvas)] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-[var(--color-coral-ink)]">
                    {post.keyword}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-extrabold leading-snug text-[var(--color-fg)]">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="hover:text-[var(--color-blue)] hover:underline"
                    >
                      {post.h1}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                    {post.takeaway}
                  </p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-[var(--color-edge)] pt-4">
                  <span className="text-xs text-[var(--color-muted)]">Updated {post.dateModified}</span>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[var(--color-blue)] hover:underline"
                  >
                    Read guide <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--color-edge)] bg-white py-12">
        <div className="wrap">
          <h2 className="font-display text-xl font-extrabold text-[var(--color-fg)]">
            Browse other IPTV knowledge hubs
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {otherCategories.map((other) => (
              <Link
                key={other.slug}
                href={`/blog/category/${other.slug}`}
                className="rounded-xl border border-[var(--color-edge)] bg-[var(--color-canvas)] p-4 text-sm font-bold text-[var(--color-fg)] transition-colors hover:border-[var(--color-blue)] hover:text-[var(--color-blue)]"
              >
                {other.name} &rarr;
              </Link>
            ))}
          </div>
        </div>
      </section>

      <BottomCta />
    </>
  );
}
