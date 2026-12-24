import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { ResearchCase } from "@/components/research-case";
import { Share } from "@/components/share";
import { evidence } from "@/content/portfolio";
import { caseStudies, selectedWork } from "@/content/projects";
import { studies } from "@/content/studies";
import { ProjectCover, ProjectMedia } from "@/components/project-media";
import { asset, pageMeta } from "@/lib/site";

import { StudyDemo } from "@/components/study-demo";
import { Architecture } from "@/components/architecture";
import { ReadingProgress } from "@/components/reading-progress";
import { labs, labPath } from "@/content/labs";
import { ExpandImage } from "@/components/expand-image";
import { demos } from "@/content/demos";
import { notes } from "@/content/notes";
import "../../demos.css";

const studyLinks = [
  ["demo", "Interactive example"],
  ["film", "60-second tour"],
  ["problem", "Problem & role"],
  ["approach", "Approach"],
  ["walkthrough", "Project walkthrough"],
  ["evidence", "Evidence & limits"],
  ["source", "Source code"],
];

function DistrictExample() {
  return (
    <>
      <p>
        What can a single ranking hide? In the project data, Dhenkanal and Sitapur have similar
        overall scores. Looking at the two components changes the question a planner would ask.
      </p>
      <table className="district-example">
        <caption>Modelled gap scores on a 0–100 scale. Higher scores indicate larger gaps.</caption>
        <thead>
          <tr>
            <th scope="col">Gap</th>
            <th scope="col">Dhenkanal</th>
            <th scope="col">Sitapur</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Overall</th>
            <td>52.7</td>
            <td>54.3</td>
          </tr>
          <tr>
            <th scope="row">Staffing</th>
            <td>87.5</td>
            <td>29.6</td>
          </tr>
          <tr>
            <th scope="row">Infrastructure</th>
            <td>24.3</td>
            <td>74.4</td>
          </tr>
        </tbody>
      </table>
      <p>
        For Dhenkanal, I’d start with staff vacancies. In Sitapur, I’d look at facility coverage and
        travel time. The next step in both cases is to check the underlying records against local
        data.
      </p>
    </>
  );
}

export const dynamicParams = false;
export const generateStaticParams = () => caseStudies.map((p) => ({ slug: p.slug }));
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const p = caseStudies.find((item) => item.slug === slug);
  if (!p) notFound();
  return pageMeta(p.title + " — Hardik Choudhary", p.summary, `/work/${slug}/`, slug);
}
export default async function StudyPage({ params }: Props) {
  const { slug } = await params;
  const extra = caseStudies.find((p) => p.slug === slug && p.caseStudy);
  if (extra) return <ResearchCase project={extra} />;
  const proof = evidence[slug];
  const index = selectedWork.findIndex((p) => p.slug === slug);
  if (index < 0) notFound();
  const note = notes.find((n) => n.project === slug)!;
  const project = selectedWork[index],
    study = studies[slug],
    next = selectedWork[index + 1] ?? caseStudies.find((p) => p.slug === "zippto-night-owl")!;
  return (
    <article
      className="shell subpage case-study"
      data-project={slug}
      data-category={project.categories[0]}
    >
      <ReadingProgress />
      <Link className="back-link" href="/work/">
        <ArrowLeft /> Project archive
      </Link>
      <header className="page-intro study-intro">
        <div>
          <span className="eyebrow with-line">{project.discipline}</span>
          <h1>{project.title}</h1>
          <p>{project.summary}</p>
          <div className="project-actions">
            <a className="text-link enhance" href="#demo">
              {demos[slug].action} <ArrowRight />
            </a>
            <a className="quiet-action" href={project.repository}>
              View code <ArrowUpRight />
            </a>
            <a className="quiet-action" href="#film">
              Watch 60s tour
            </a>
            <Share />
          </div>
        </div>
        <div className="study-cover" style={{ viewTransitionName: "project-" + project.slug }}>
          <ProjectCover project={project} placement="study" />
        </div>
      </header>
      <dl className="study-facts">
        <div>
          <dt>Project type</dt>
          <dd>{study.status}</dd>
        </div>
        <div>
          <dt>Period</dt>
          <dd>{study.period}</dd>
        </div>
        <div>
          <dt>My role</dt>
          <dd>{study.role}</dd>
        </div>
        <div>
          <dt>Stack</dt>
          <dd>{project.stack.join(" · ")}</dd>
        </div>
      </dl>
      <StudyDemo project={project} />
      <figure id="preview" className="study-media">
        {project.preview && (
          <ExpandImage src={asset(project.preview.src)} alt={project.preview.alt}>
            <ProjectMedia project={project} />
          </ExpandImage>
        )}
        <figcaption>{study.caption}</figcaption>
      </figure>
      <div className="study-body">
        <aside>
          <nav aria-label="Case study sections">
            {studyLinks.map(([anchor, label]) => (
              <a key={anchor} href={"#" + anchor}>
                {label}
              </a>
            ))}
          </nav>
          <details className="study-menu">
            <summary>On this page</summary>
            {studyLinks.map(([anchor, label]) => (
              <a key={anchor} href={"#" + anchor}>
                {label}
              </a>
            ))}
          </details>
        </aside>
        <div className="prose">
          <section id="film">
            <h2>One minute inside the project</h2>
            <video
              className="case-film"
              aria-label={project.title + " walkthrough"}
              controls
              playsInline
              preload="none"
              poster={asset(project.preview!.small || project.preview!.src)}
              src={asset("/tours/" + slug + ".webm")}
              width="1360"
              height="860"
            >
              <track
                kind="captions"
                label="English"
                srcLang="en"
                src={asset("/tours/" + slug + ".vtt")}
                default
              />
            </video>
            <p>
              {slug === "rural-healthcare"
                ? "Recorded in the portfolio’s district comparison and ranking tools using the project’s modelled dataset."
                : slug === "samvidhan-ai"
                  ? "Recorded in the local guest interface with built-in examples. The comparison and graph run without the retrieval server."
                  : "Recorded in the local frontend with a fictional transcript and a built-in sample draft. This is an interface walkthrough."}
            </p>
          </section>
          <section id="problem">
            <h2>The problem</h2>
            <p>{study.problem}</p>
            <h3>My contribution</h3>
            <p>{study.contribution}</p>
            <h3>Data and scope</h3>
            <p>
              {slug === "rural-healthcare"
                ? "The district export combines census inputs, generated estimates and projected populations. I used district identifiers to compare facilities, staffing and travel indicators."
                : slug === "samvidhan-ai"
                  ? "The full retrieval project indexes Indian legal texts. The examples here use six short excerpts from the project’s guest graph, with source links for inspection."
                  : "The practice conversation is fictional. I chose an ambiguous date to show how a review step can catch a change in meaning."}
            </p>
          </section>
          <section id="approach">
            <h2>How it works</h2>
            <Architecture
              steps={study.steps}
              details={demos[slug].stages}
              slug={slug}
              base={project.repository + "/blob/" + study.revision + "/"}
            />
            {study.walkthrough && (
              <Image
                className="architecture"
                src={asset(study.walkthrough.architecture)}
                alt={study.walkthrough.diagramAlt}
                width={740}
                height={430}
              />
            )}
            {study.decisions.map((d) => (
              <div key={d.title}>
                <h3>{d.title}</h3>
                <p>{d.body}</p>
              </div>
            ))}
          </section>
          <section id="walkthrough">
            <h2>{study.walkthrough ? "Inside the prototype" : "Comparing two districts"}</h2>
            {study.walkthrough ? (
              <figure className="detail-screen">
                <ExpandImage src={asset(study.walkthrough.src)} alt={study.walkthrough.alt}>
                  <Image
                    src={asset(study.walkthrough.src)}
                    alt={study.walkthrough.alt}
                    width={1440}
                    height={900}
                  />
                </ExpandImage>
                <figcaption>{study.walkthrough.caption}</figcaption>
              </figure>
            ) : (
              <DistrictExample />
            )}
          </section>
          <section id="evidence">
            <h2>Evidence and limitations</h2>
            <p>{study.evidence}</p>
            <div className="project-actions">
              {labs
                .filter((l) => l.project === slug)
                .map((l) => (
                  <Link key={l.key} className="text-link" href={labPath(l.key)}>
                    {l.name} <ArrowRight />
                  </Link>
                ))}
              <Link className="quiet-action" href="/dashboard/">
                Project activity <ArrowRight />
              </Link>
            </div>
            <p>{study.limitation}</p>
            <h3>Next step</h3>
            <p>{study.next}</p>
            <div className="note-reference">
              <span className="kicker">Engineering note</span>
              <Link className="text-link" href={"/notes/" + note.slug + "/"}>
                {note.title} <ArrowRight />
              </Link>
            </div>
          </section>
          <section id="source">
            <h2>Source code</h2>
            <p>{proof.before}</p>
            <pre className="source-sample">
              <code>{proof.code}</code>
            </pre>
            <p>{proof.after}</p>
            <a
              className="text-link"
              href={project.repository + "/blob/" + study.revision + "/" + proof.file}
            >
              Inspect the implementation <ArrowUpRight />
            </a>
            <ul className="source-list">
              {study.sources.map((s) => (
                <li key={s.path}>
                  <a href={`${project.repository}/blob/${study.revision}/${s.path}`}>
                    {s.label} <ArrowUpRight />
                  </a>
                </li>
              ))}
            </ul>
            <a className="primary-action" href={project.repository}>
              View repository <ArrowUpRight />
            </a>
          </section>
        </div>
      </div>
      <Link className="next-study" href={`/work/${next.slug}/`}>
        <span>
          <span className="kicker">Next case study</span>
          <strong>{next.title}</strong>
        </span>
        <ArrowRight />
      </Link>
    </article>
  );
}
