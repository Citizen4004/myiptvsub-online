import fs from "node:fs";
import path from "node:path";

const OUT_DIR = path.resolve(process.cwd(), "out");
const SITE_URL = "https://myiptvsub.online";
const LASTMOD = "2026-12-16";

function walkHtml(dir, results = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkHtml(full, results);
    } else if (entry.isFile() && entry.name.endsWith(".html")) {
      results.push(full);
    }
  }
  return results;
}

function htmlToRoute(filePath) {
  const rel = path.relative(OUT_DIR, filePath).replace(/\\/g, "/");
  if (rel === "index.html") return "/";
  if (rel === "404.html" || rel === "_not-found.html") return null;
  if (rel.endsWith("/index.html")) return "/" + rel.slice(0, -"/index.html".length);
  return "/" + rel.slice(0, -".html".length);
}

function extractMeta(html) {
  const titleMatch = html.match(/<title>([^<]*)<\/title>/i);
  const descMatch =
    html.match(/<meta\s+name="description"\s+content="([^"]*)"/i) ||
    html.match(/<meta\s+content="([^"]*)"\s+name="description"/i);
  const decode = (s) =>
    s
      .replace(/&amp;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&quot;/g, '"')
      .replace(/&#x27;/g, "'");
  return {
    title: titleMatch ? decode(titleMatch[1]).replace(/\s*\|\s*My IPTV Sub$/, "") : "",
    description: descMatch ? decode(descMatch[1]) : "",
  };
}

function urlSetXml(items) {
  const entries = items
    .map(
      (item) => `  <url>
    <loc>${SITE_URL}${item.route === "/" ? "/" : item.route}</loc>
    <lastmod>${LASTMOD}</lastmod>
    <changefreq>${item.changefreq}</changefreq>
    <priority>${item.priority}</priority>
  </url>`
    )
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;
}

if (!fs.existsSync(OUT_DIR)) {
  console.error("out/ directory does not exist. Run next build first.");
  process.exit(1);
}

const files = walkHtml(OUT_DIR).sort();
const corePages = [];
const blogPosts = [];
const searchDocs = [];

for (const file of files) {
  const route = htmlToRoute(file);
  if (!route) continue;
  const html = fs.readFileSync(file, "utf8");
  const { title, description } = extractMeta(html);

  const isBlogPost =
    route.startsWith("/blog/") && !route.startsWith("/blog/category/");

  if (route !== "/search") {
    searchDocs.push({
      title: title || route,
      url: route,
      description,
      category: isBlogPost
        ? "Blog Guide"
        : route.startsWith("/setup-guide")
        ? "Setup Guide"
        : route.startsWith("/blog/category/")
        ? "Topic Hub"
        : "Core Page",
    });
  }

  if (isBlogPost) {
    blogPosts.push({ route, changefreq: "monthly", priority: "0.7" });
  } else {
    const priority =
      route === "/"
        ? "1.0"
        : ["/pricing", "/free-trial", "/setup-guide", "/channels", "/4k-iptv"].includes(route)
        ? "0.9"
        : "0.8";
    corePages.push({ route, changefreq: "weekly", priority });
  }
}

const mid = Math.ceil(blogPosts.length / 2);
const blogBatch1 = blogPosts.slice(0, mid);
const blogBatch2 = blogPosts.slice(mid);

fs.writeFileSync(path.join(OUT_DIR, "sitemap-pages.xml"), urlSetXml(corePages));
fs.writeFileSync(path.join(OUT_DIR, "sitemap-blog-1.xml"), urlSetXml(blogBatch1));
fs.writeFileSync(path.join(OUT_DIR, "sitemap-blog-2.xml"), urlSetXml(blogBatch2));

const indexXml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${SITE_URL}/sitemap-pages.xml</loc>
    <lastmod>${LASTMOD}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${SITE_URL}/sitemap-blog-1.xml</loc>
    <lastmod>${LASTMOD}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${SITE_URL}/sitemap-blog-2.xml</loc>
    <lastmod>${LASTMOD}</lastmod>
  </sitemap>
</sitemapindex>
`;

fs.writeFileSync(path.join(OUT_DIR, "sitemap.xml"), indexXml);
fs.writeFileSync(
  path.join(OUT_DIR, "search-index.json"),
  JSON.stringify(searchDocs)
);

console.log(
  `Generated sitemap.xml (index of 3 sitemaps: ${corePages.length} core/hub pages, ${blogBatch1.length} + ${blogBatch2.length} = ${blogPosts.length} blog posts) and search-index.json (${searchDocs.length} entries).`
);
