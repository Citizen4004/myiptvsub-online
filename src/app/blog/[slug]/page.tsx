import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, ExternalLink } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import {
  blogPostingSchema,
  breadcrumbSchema,
  faqSchema,
  graphJsonLd,
} from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { BottomCta } from "@/components/BottomCta";
import { ALL_BLOG_POSTS, getBlogPost, getRelatedPosts } from "@/data/blog";
import { getBlogCategory } from "@/data/blogCategories";
import { BRAND_NAME, waFreeTrialUrl, waInquiryUrl } from "@/lib/site";

export function generateStaticParams() {
  return ALL_BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  return buildPageMetadata({
    path: `/blog/${post.slug}`,
    title: post.title,
    description: post.description,
    type: "article",
    publishedTime: post.datePublished,
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const category = getBlogCategory(post.category);
  const categoryName = category?.name ?? "Streaming Guides";
  const related = getRelatedPosts(post, 4);

  return (
    <>
      <JsonLd
        data={graphJsonLd([
          blogPostingSchema({
            slug: post.slug,
            title: post.title,
            description: post.description,
            datePublished: post.datePublished,
            dateModified: post.dateModified,
            keywords: [post.keyword, categoryName, BRAND_NAME],
            categoryName,
          }),
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Blog", url: "/blog" },
            { name: categoryName, url: `/blog/category/${post.category}` },
            { name: post.h1, url: `/blog/${post.slug}` },
          ]),
          faqSchema(post.faqs),
        ])}
      />

      <article>
        <header className="relative overflow-hidden border-b border-[var(--color-edge)] bg-white py-12 lg:py-14">
          <div className="bg-grid-masked pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="wrap relative max-w-4xl">
            <Breadcrumbs
              items={[
                { name: "Home", url: "/" },
                { name: "Blog", url: "/blog" },
                { name: categoryName, url: `/blog/category/${post.category}` },
                { name: post.keyword, url: `/blog/${post.slug}` },
              ]}
            />

            <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-wider text-[var(--color-coral-ink)]">
              <Link
                href={`/blog/category/${post.category}`}
                className="rounded-full bg-[var(--color-canvas)] px-3 py-1 text-[var(--color-blue-ink)] hover:underline"
              >
                {categoryName}
              </Link>
              <span>Published by {BRAND_NAME}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={post.dateModified}>Updated {post.dateModified}</time>
            </div>

            <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[var(--color-fg)] sm:text-4xl lg:text-5xl">
              {post.h1}
            </h1>

            <div className="mt-6 rounded-2xl border border-[var(--color-edge)] bg-[var(--color-canvas)] p-5">
              <p className="text-sm leading-relaxed text-[var(--color-fg)] sm:text-base">
                <strong className="font-bold text-[var(--color-blue-ink)]">Key takeaway:</strong>{" "}
                {post.takeaway}
              </p>
              <p className="mt-2 text-xs font-medium text-[var(--color-muted)] sm:text-sm">
                {post.audience}
              </p>
            </div>
          </div>
        </header>

        <div className="py-12 lg:py-14">
          <div className="wrap grid gap-10 lg:grid-cols-12">
            <div className="min-w-0 space-y-10 lg:col-span-8">
              <div className="space-y-4 text-base leading-relaxed text-[var(--color-fg)]">
                {post.intro.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>

              {post.sections.map((section, idx) => (
                <section key={idx} className="space-y-4">
                  <h2 className="font-display text-2xl font-extrabold text-[var(--color-fg)]">
                    {section.h2}
                  </h2>

                  <div className="rounded-xl border-l-4 border-[var(--color-blue)] bg-white p-4 shadow-xs">
                    <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-blue-ink)]">
                      Direct answer
                    </p>
                    <p className="mt-1 text-sm font-medium leading-relaxed text-[var(--color-fg)] sm:text-base">
                      {section.directAnswer}
                    </p>
                  </div>

                  {section.body.map((paragraph, pIdx) => (
                    <p key={pIdx} className="text-base leading-relaxed text-[var(--color-muted)]">
                      {paragraph}
                    </p>
                  ))}

                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="space-y-2 rounded-2xl border border-[var(--color-edge)] bg-white p-5">
                      {section.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2.5 text-sm text-[var(--color-fg)]">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-blue)]"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              {post.comparisonRows && post.comparisonRows.length > 0 && (
                <section className="space-y-4">
                  <h2 className="font-display text-2xl font-extrabold text-[var(--color-fg)]">
                    Side-by-Side Technical Summary
                  </h2>
                  <div className="overflow-x-auto rounded-2xl border border-[var(--color-edge)] bg-white">
                    <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                      <thead className="border-b border-[var(--color-edge)] bg-[var(--color-canvas)]">
                        <tr>
                          <th scope="col" className="px-4 py-3 font-extrabold text-[var(--color-fg)]">
                            Criteria
                          </th>
                          <th scope="col" className="px-4 py-3 font-extrabold text-[var(--color-blue-ink)]">
                            Recommended Approach
                          </th>
                          <th scope="col" className="px-4 py-3 font-extrabold text-[var(--color-muted)]">
                            Alternative / Notes
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--color-edge)]">
                        {post.comparisonRows.map((row, rIdx) => (
                          <tr key={rIdx}>
                            <th scope="row" className="px-4 py-3 font-bold text-[var(--color-fg)]">
                              {row[0]}
                            </th>
                            <td className="px-4 py-3 text-[var(--color-fg)]">{row[1]}</td>
                            <td className="px-4 py-3 text-[var(--color-muted)]">{row[2]}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              )}

              <section className="space-y-4">
                <h2 className="font-display text-2xl font-extrabold text-[var(--color-fg)]">
                  Frequently Asked Questions
                </h2>
                <FaqAccordion items={post.faqs} />
              </section>

              <section className="rounded-2xl border border-[var(--color-edge)] bg-white p-6">
                <h2 className="font-display text-lg font-extrabold text-[var(--color-fg)]">
                  Verified Technical References &amp; Sources
                </h2>
                <p className="mt-1 text-xs text-[var(--color-muted)]">
                  Published standards, official software documentation, and public US media research consulted for this guide:
                </p>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {post.citations.map((cite, cIdx) => (
                    <li key={cIdx} className="flex items-start justify-between gap-3">
                      <a
                        href={cite.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-semibold text-[var(--color-blue)] hover:underline"
                      >
                        <span>{cite.label}</span>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </a>
                      <span className="shrink-0 text-xs text-[var(--color-muted)]">
                        {cite.publisher}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <aside className="min-w-0 space-y-6 lg:col-span-4">
              <div className="rounded-2xl border border-[var(--color-edge)] bg-white p-6 shadow-xs">
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-coral-ink)]">
                  Test On Your Own Screen
                </p>
                <h2 className="mt-2 font-display text-xl font-extrabold text-[var(--color-fg)]">
                  {post.ctaLabel}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                  Verify 4K sports stability, EPG accuracy, and US routing with a free 24-hour WhatsApp test line before choosing a 1 to 5 device plan.
                </p>
                <div className="mt-5 flex flex-col gap-3">
                  <Link
                    href={post.ctaHref}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--color-blue)] px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-[var(--color-blue-ink)]"
                  >
                    {post.ctaLabel}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={waFreeTrialUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-xl bg-[var(--color-coral-ink)] px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-[#a6242a]"
                  >
                    Free 24h Trial on WhatsApp
                  </a>
                  <Link
                    href={post.ctaSecondaryHref}
                    className="inline-flex items-center justify-center rounded-xl border border-[var(--color-edge)] bg-[var(--color-canvas)] px-4 py-2.5 text-xs font-bold text-[var(--color-fg)] transition-colors hover:border-[var(--color-blue)]"
                  >
                    Inspect Plan &amp; Device Setup Details
                  </Link>
                  <a
                    href={waInquiryUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-center text-xs font-semibold text-[var(--color-blue)] hover:underline"
                  >
                    Ask a question on WhatsApp &rarr;
                  </a>
                </div>
              </div>

              <div className="rounded-2xl border border-[var(--color-edge)] bg-white p-6">
                <h2 className="font-display text-base font-extrabold text-[var(--color-fg)]">
                  More in {categoryName}
                </h2>
                <ul className="mt-4 space-y-3">
                  {related.map((item) => (
                    <li key={item.slug} className="border-b border-[var(--color-edge)] pb-3 last:border-0 last:pb-0">
                      <Link
                        href={`/blog/${item.slug}`}
                        className="text-sm font-bold text-[var(--color-fg)] hover:text-[var(--color-blue)] hover:underline"
                      >
                        {item.h1}
                      </Link>
                      <p className="mt-1 text-xs text-[var(--color-muted)]">{item.keyword}</p>
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/blog/category/${post.category}`}
                  className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[var(--color-blue)] hover:underline"
                >
                  Browse full {categoryName} hub <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </article>

      <BottomCta />
    </>
  );
}
