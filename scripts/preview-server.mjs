import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const PORT = Number(process.env.PORT || 3099);
const OUT_DIR = path.resolve(process.cwd(), "out");

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".json": "application/json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
};

function resolveFile(reqPath) {
  const clean = decodeURIComponent(reqPath.split("?")[0]).replace(/\/+$/, "") || "/";
  const rel = clean === "/" ? "index.html" : clean.slice(1);
  const direct = path.join(OUT_DIR, rel);
  if (fs.existsSync(direct) && fs.statSync(direct).isFile()) return direct;
  const htmlCandidate = path.join(OUT_DIR, `${rel}.html`);
  if (fs.existsSync(htmlCandidate) && fs.statSync(htmlCandidate).isFile()) return htmlCandidate;
  const indexCandidate = path.join(OUT_DIR, rel, "index.html");
  if (fs.existsSync(indexCandidate) && fs.statSync(indexCandidate).isFile()) return indexCandidate;
  return null;
}

const server = http.createServer((req, res) => {
  const filePath = resolveFile(req.url || "/");
  if (!filePath || !filePath.startsWith(OUT_DIR)) {
    const notFound = path.join(OUT_DIR, "404.html");
    res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
    fs.createReadStream(notFound).pipe(res);
    return;
  }
  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, {
    "Content-Type": MIME[ext] || "application/octet-stream",
    "Cache-Control": ext === ".html" ? "no-cache" : "public, max-age=31536000, immutable",
  });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`Static preview server running at http://127.0.0.1:${PORT}`);
});
