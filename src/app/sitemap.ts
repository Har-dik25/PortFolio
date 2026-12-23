import type { MetadataRoute } from "next";
import { caseStudies } from "@/content/projects";
import { tracks } from "@/content/portfolio";
import { notes } from "@/content/notes";
import { siteUrl } from "@/lib/site";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    "/work/",
    "/about/",
    "/resume/",
    "/notes/",
    "/playground/",
    "/dashboard/",
    "/hire/",
    "/compare/",
    "/interview/",
    ...tracks.map((t) => "/focus/" + t.slug + "/"),
    ...notes.map((n) => "/notes/" + n.slug + "/"),
    ...caseStudies.map((p) => `/work/${p.slug}/`),
  ].map((path) => ({ url: siteUrl(path) }));
}
