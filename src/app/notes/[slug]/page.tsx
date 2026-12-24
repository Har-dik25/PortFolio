import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { notes } from "@/content/notes";
import { caseStudies } from "@/content/projects";
import { details } from "@/content/portfolio";
import { studies } from "@/content/studies";
import { pageMeta, siteUrl } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => notes.map(({ slug }) => ({ slug }));
type Props = { params: Promise<{ slug: string }> };
async function getNote({ params }: Props) {
  const { slug } = await params;
  return notes.find((n) => n.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const n = await getNote(props);
  const meta = pageMeta(
    n.title + " — Hardik Choudhary",
    n.intro,
    "/notes/" + n.slug + "/",
    n.project,
  );
  return { ...meta, openGraph: { ...meta.openGraph, type: "article" } };
}
export default async function Article(props: Props) {
  const n = await getNote(props);
  const project = caseStudies.find((p) => p.slug === n.project)!;
  const extra = details[n.project];
  const study = studies[n.project] ?? {
    revision: extra.revision,
    sources: [{ path: extra.file, label: "Project implementation" }],
  };
  const path = "/work/" + n.project + "/";
  return (
    <article className="shell subpage reading" data-category={project.categories[0]}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "TechArticle",
            headline: n.title,
            description: n.intro,
            author: { "@type": "Person", name: "Hardik Choudhary", url: siteUrl("/about/") },
            url: siteUrl("/notes/" + n.slug + "/"),
            image: siteUrl("/social/" + n.project + ".png"),
          }).replace(/</g, "\\u003c"),
        }}
      />
      <Link className="back-link" href="/notes/">
        <ArrowLeft /> Engineering notes
      </Link>
      <header className="page-intro">
        <span className="eyebrow with-line">{n.topic}</span>
        <h1>{n.title}</h1>
        <p>{n.intro}</p>
        <Link className="text-link" href={path + "#demo"}>
          Try the example <ArrowRight />
        </Link>
      </header>
      <div className="prose">
        {n.sections.map((s) => (
          <section key={s.title}>
            <h2>{s.title}</h2>
            {s.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {s.example && <p className="worked-example">{s.example}</p>}
          </section>
        ))}
        <section className="ruled">
          <h3>Project references</h3>
          <ul className="source-list">
            {study.sources.map((s) => (
              <li key={s.path}>
                <a href={project.repository + "/blob/" + study.revision + "/" + s.path}>
                  {s.label} <ArrowUpRight />
                </a>
              </li>
            ))}
          </ul>
          <Link className="text-link" href={path}>
            {project.title} <ArrowRight />
          </Link>
        </section>
      </div>
    </article>
  );
}
