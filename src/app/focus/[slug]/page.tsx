import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { FocusLinks } from "@/components/focus-links";
import { Share } from "@/components/share";
import { ProjectMedia } from "@/components/project-media";
import { tracks, details } from "@/content/portfolio";
import { caseStudies } from "@/content/projects";
import { studies } from "@/content/studies";
import { notes } from "@/content/notes";
import { experience, resumes, profile, credentials } from "@/content/profile";
import { pageMeta } from "@/lib/site";
export const dynamicParams = false;
export const generateStaticParams = () => tracks.map(({ slug }) => ({ slug }));
type Args = { params: Promise<{ slug: string }> };
async function get({ params }: Args) {
  const { slug } = await params;
  return tracks.find((t) => t.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Args) {
  const t = await get(props);
  return pageMeta(t.title + " — Hardik Choudhary", t.summary, "/focus/" + t.slug + "/", t.slug);
}
export default async function Focus(props: Args) {
  const t = await get(props),
    job = experience[t.job],
    cv = t.cv === null ? null : resumes[t.cv];
  return (
    <div className="shell subpage focus-page">
      <FocusLinks current={t.slug} />
      <header className="page-intro">
        <span className="eyebrow with-line">Hardik Choudhary · Selected work</span>
        <h1>{t.title}</h1>
        <p>{t.summary}</p>
        <div className="project-actions">
          {cv ? (
            <a className="primary-action" href={cv.href}>
              {cv.title} résumé ↓
            </a>
          ) : (
            <Link className="primary-action" href="/resume/">
              Choose a résumé <ArrowRight />
            </Link>
          )}
          <Share label="Copy portfolio link" />
          <a className="quiet-action" href={"mailto:" + profile.email}>
            Email Hardik <ArrowUpRight />
          </a>
        </div>
      </header>
      <div className="route-grid">
        {t.projects.map((slug) => {
          const p = caseStudies.find((p) => p.slug === slug)!,
            note = notes.find((n) => n.project === slug)!;
          return (
            <article key={slug} data-project={slug}>
              <Link className="route-image" href={"/work/" + slug + "/"}>
                <ProjectMedia
                  project={
                    p.cover
                      ? p
                      : {
                          ...p,
                          cover: {
                            src: "/figures/" + slug + ".svg",
                            alt: p.title + " experiment",
                            width: 740,
                            height: 430,
                          },
                        }
                  }
                  compact
                />
              </Link>
              <span className="kicker">{studies[slug]?.role ?? details[slug].role}</span>
              <h2>
                <Link href={"/work/" + slug + "/"}>{p.title} ↗</Link>
              </h2>
              <p>{studies[slug]?.contribution ?? p.summary}</p>
              <Link className="text-link" href={"/notes/" + note.slug + "/"}>
                {note.title} <ArrowRight />
              </Link>
            </article>
          );
        })}
      </div>
      <section className="detail-row section ruled">
        <h2>Relevant experience</h2>
        <div>
          <span className="kicker">
            {job.period} · {job.company}
          </span>
          <h3>{job.role}</h3>
          <p>{job.work}</p>
          <a className="text-link" href={job.record ?? job.href}>
            LinkedIn internship post <ArrowUpRight />
          </a>
          <div className="project-actions">
            {t.skills.map((name) => (
              <Link
                className="text-link"
                key={name}
                href={"/?skill=" + encodeURIComponent(name) + "#skills"}
              >
                {name} ↗
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="detail-row section ruled">
        <h2>Credentials</h2>
        <div>
          {t.certs.map((i) => (
            <p key={i}>
              <a className="text-link" href={credentials[i].url}>
                {credentials[i].issuer} · {credentials[i].title} ↗
              </a>
            </p>
          ))}
          <Link className="text-link" href="/hire/">
            Full recruiter overview →
          </Link>
        </div>
      </section>
    </div>
  );
}
