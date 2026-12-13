// Serves the built site (dist/) for portfolio.dhiae.space. No dependencies.
// - /assets/* have hashed names: cached for a year.
// - index.html is never cached, so a new deploy shows up at once.
// - Any page path (/projects, /about...) gets index.html (single-page app).
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "dist");
const PORT = Number(process.env.PORT || 4016);
const HOST = process.env.HOST || "0.0.0.0";

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".woff2": "font/woff2",
};
const COMPRESSIBLE = new Set([".html", ".js", ".css", ".json", ".svg", ".txt", ".xml"]);

function send(req, res, file, status = 200) {
  const ext = path.extname(file);
  const headers = {
    "Content-Type": TYPES[ext] || "application/octet-stream",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Cache-Control": file.includes(`${path.sep}assets${path.sep}`)
      ? "public, max-age=31536000, immutable"
      : ext === ".html"
        ? "no-cache"
        : "public, max-age=86400",
  };
  const gzip = COMPRESSIBLE.has(ext) && /\bgzip\b/.test(req.headers["accept-encoding"] || "");
  if (gzip) {
    headers["Content-Encoding"] = "gzip";
    headers["Vary"] = "Accept-Encoding";
  }
  res.writeHead(status, headers);
  if (req.method === "HEAD") return res.end();
  const stream = fs.createReadStream(file);
  stream.on("error", () => res.end());
  (gzip ? stream.pipe(zlib.createGzip()) : stream).pipe(res);
}

http
  .createServer((req, res) => {
    if (req.method !== "GET" && req.method !== "HEAD") {
      res.writeHead(405).end();
      return;
    }
    let pathname;
    try {
      pathname = decodeURIComponent(new URL(req.url, "http://x").pathname);
    } catch {
      res.writeHead(400).end();
      return;
    }
    const file = path.normalize(path.join(ROOT, pathname));
    if (!file.startsWith(ROOT)) {
      res.writeHead(403).end();
      return;
    }
    fs.stat(file, (err, stat) => {
      if (!err && stat.isFile()) return send(req, res, file);
      // A missing file (has an extension) is a real 404; a page path gets the app.
      if (path.extname(pathname)) {
        const headers = { "Content-Type": "text/plain; charset=utf-8" };
        // Files of the old portfolio (before Dec 2026): a browser still showing
        // its saved copy asks for them, so tell it to drop that copy.
        if (/^\/images\/[^/]+\.png$/.test(pathname) || /^\/assets\/index-(B2DfAtkt\.js|Bf2j4eXp\.css)$/.test(pathname)) {
          headers["Clear-Site-Data"] = '"cache"';
        }
        res.writeHead(404, headers).end("Not found");
        return;
      }
      send(req, res, path.join(ROOT, "index.html"));
    });
  })
  .listen(PORT, HOST, () => console.log(`riha: http://${HOST}:${PORT}`));
