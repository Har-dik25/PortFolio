import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { caseStudies } from "../src/content/projects.ts";

import { notes } from "../src/content/notes.ts";
const root = resolve("out");
const html = (file) => readFileSync(file, "utf8");
const canonical = html(join(root, "index.html")).match(/<link rel="canonical" href="([^"]+)"/)?.[1];
assert(canonical, "Missing home canonical");
const site = new URL(canonical);
const base = site.pathname.replace(/\/$/, "");
function files(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? files(join(dir, entry.name)) : [join(dir, entry.name)],
  );
}
for (const route of [
  "",
  "about/",
  "resume/",
  "work/",
  "notes/",
  "playground/",
  "dashboard/",
  "hire/",
  "interview/",
  "compare/",
  "focus/ai/",
  "focus/analytics/",
  "focus/engineering/",
  ...notes.map((n) => "notes/" + n.slug + "/"),
  ...caseStudies.map((p) => "work/" + p.slug + "/"),
]) {
  assert(existsSync(join(root, route, "index.html")), route);
  const segment =
    route.split("/").length === 3 ? route.split("/")[0] + ".$d$slug." : route.replace("/", ".");
  const payload = join(root, route, "__next." + segment + "__PAGE__.txt");
  assert(existsSync(payload), `Missing route payload ${payload}`);
}
for (const file of files(root)) {
  const rel = relative(root, file).replaceAll("\\", "/");
  assert(!/(^|\/)(?:upload|db|\.env[^/]*|[^/]+\.db)(?:\/|$)/.test(rel), rel);
  if (!rel.endsWith(".html")) continue;
  const markup = html(file).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  const page = new URL(base + "/" + rel.replace(/index\.html$/, ""), site.origin);
  for (const match of markup.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const url = new URL(match[1].replaceAll("&amp;", "&"), page);
    if (url.origin !== site.origin) continue;
    assert(url.pathname.startsWith(base + "/"), `Wrong base path in ${rel}: ${url.pathname}`);
    let target = join(root, decodeURIComponent(url.pathname.slice(base.length)));
    if (url.pathname.endsWith("/")) target = join(target, "index.html");
    assert(existsSync(target), `Missing ${target} from ${rel}`);
    if (url.hash && target.endsWith(".html"))
      assert(
        html(target).includes('id="' + decodeURIComponent(url.hash.slice(1)) + '"'),
        `Missing ${url.hash} from ${rel}`,
      );
  }
}
for (const file of ["sitemap.xml", "robots.txt", "404.html"])
  assert(existsSync(join(root, file)), file);
console.log(
  `Static routes, local assets, anchors and export contents verified for ${site.pathname}.`,
);
