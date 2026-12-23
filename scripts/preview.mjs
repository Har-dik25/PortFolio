import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { resolve, extname, sep } from "node:path";
import { gzipSync } from "node:zlib";

const root = resolve("out");
const index = await readFile(resolve(root, "index.html"), "utf8");
const canonical = index.match(/<link rel="canonical" href="([^"]+)"/)[1];
const base = new URL(canonical).pathname.replace(/\/$/, "");
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "application/javascript",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".txt": "text/plain",
  ".pdf": "application/pdf",
  ".webm": "video/webm",
  ".vtt": "text/vtt; charset=utf-8",
  ".xml": "application/xml",
};
const port = Number(process.env.PORT || 3000);
const server = createServer(async (req, res) => {
  try {
    const path = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
    if (base && (path === "/" || path === base)) {
      res.writeHead(302, { Location: base + "/" }).end();
      return;
    }
    if (!path.startsWith(base + "/")) throw Error("Outside base path");
    let file = resolve(root, "." + path.slice(base.length));
    if (file !== root && !file.startsWith(root + sep)) throw Error("Outside export");
    if ((await stat(file)).isDirectory()) file = resolve(file, "index.html");
    const body = await readFile(file);
    const extension = extname(file);
    res.setHeader("Content-Type", types[extension] || "application/octet-stream");
    if (extension === ".webm") {
      res.setHeader("Accept-Ranges", "bytes");
      const match = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range || "");
      if (match) {
        const start = +match[1],
          end = match[2] ? Math.min(+match[2], body.length - 1) : body.length - 1;
        if (start > end) {
          res.writeHead(416, { "Content-Range": "bytes */" + body.length }).end();
          return;
        }
        res
          .writeHead(206, {
            "Content-Range": "bytes " + start + "-" + end + "/" + body.length,
            "Content-Length": end - start + 1,
          })
          .end(body.subarray(start, end + 1));
        return;
      }
    }
    if ([".txt", ".html", ".js", ".css", ".svg", ".xml"].includes(extension)) {
      res.setHeader("Vary", "Accept-Encoding");
      if (req.headers["accept-encoding"]?.split(/,\s*/).includes("gzip")) {
        res.setHeader("Content-Encoding", "gzip");
        res.end(gzipSync(body));
        return;
      }
    }
    res.end(body);
  } catch {
    res
      .writeHead(404, { "Content-Type": "text/html; charset=utf-8" })
      .end(await readFile(resolve(root, "404.html")));
  }
});
server.listen(port, "127.0.0.1", () =>
  console.log(`Portfolio preview at http://127.0.0.1:${port}${base}/`),
);
