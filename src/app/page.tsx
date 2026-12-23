import { ProfileLinks, RecentStudies } from "@/components/profile-links";
import Link from "next/link";
import { FocusLinks } from "@/components/focus-links";
import { Skills } from "@/components/skills";
import { HeroFigure } from "@/components/hero-figure";
import { NotesList } from "@/components/notes-list";
import { demos } from "@/content/demos";
import { ArrowDown, ArrowRight, ArrowUpRight, FileText, CirclePlay } from "lucide-react";
import { projects, selectedWork, type Project } from "@/content/projects";
import { capabilities, credentials, profile } from "@/content/profile";
import { pageMeta, siteUrl } from "@/lib/site";
import { Experience } from "@/components/experience";
import { studies } from "@/content/studies";
import { ProjectPreview } from "@/components/project-preview";

export const metadata = pageMeta(
  "Hardik Choudhary — AI & Data Engineering",
  "Selected machine learning, geospatial analysis and retrieval projects by Hardik Choudhary, a computer science student in Punjab.",
  "/",
);

function SelectedProject({ project, lead = false }: { project: Project; lead?: boolean }) {
  const detail = studies[project.slug].walkthrough;
  return (
    <article className={lead ? "project-card lead" : "project-card"} data-project={project.slug}>
      <ProjectPreview
        project={project}
        alternate={detail ? { src: detail.src, alt: detail.alt } : undefined}
      />
      <div className="project-copy">
        <span className="kicker">{project.discipline}</span>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <ul className="tech-list">
          {project.stack.slice(0, 3).map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <div className="project-actions">
          <Link prefetch={false} className="text-link" href={"/work/" + project.slug + "/#demo"}>
            <CirclePlay />
            {demos[project.slug].action}
          </Link>
          <Link
            prefetch={false}
            className="quiet-action"
            href={`/work/${project.slug}/`}
            aria-label={`Read case study for ${project.title}`}
          >
            Read case study <ArrowRight />
          </Link>
        </div>
      </div>
    </article>
  );
}
export default function Home() {
  return (
    <div className="shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfilePage",
            url: siteUrl("/"),
            mainEntity: {
              "@type": "Person",
              name: profile.name,
              url: siteUrl("/about/"),
              image: siteUrl("/portrait.webp"),
              description: profile.bio,
              sameAs: [profile.github, profile.linkedin, profile.kaggle],
              knowsAbout: capabilities.map((c) => c.name),
            },
          }).replace(/</g, "\\u003c"),
        }}
      />
      <section className="hero" aria-labelledby="intro">
        <div className="hero-copy">
          {profile.availability && <span className="availability">{profile.availability}</span>}
          <h1 id="intro">
            Hi, I’m Hardik.
            <em>I build AI &amp; data tools.</em>
          </h1>
          <p>
            I study computer science at LPU. Across two internships at Futurense, I built reports to
            track marketing performance and worked on AI-assisted clinical notes.
          </p>
          <div className="hero-actions">
            <Link prefetch={false} className="primary-action" href="#projects">
              <span>
                Explore <span className="long-label">selected </span>work
              </span>
              <ArrowDown />
            </Link>
            <Link prefetch={false} className="quiet-action" href="/playground/">
              <CirclePlay /> AI Playground
            </Link>
          </div>
          <ProfileLinks />
        </div>
        <HeroFigure />
      </section>
      <section id="projects" className="work-section ruled">
        <div className="section-row">
          <h2>Selected work</h2>
          <Link
            prefetch={false}
            className="archive-link"
            aria-label={`View all ${projects.length} projects`}
            href="/work/"
          >
            <span>
              View all<span className="long-label"> {projects.length} projects</span>
            </span>{" "}
            <ArrowRight />
          </Link>
        </div>
        <div className="work-tools">
          <FocusLinks />
          <Link prefetch={false} className="text-link" href="/compare/">
            Compare projects <ArrowRight />
          </Link>
        </div>
        <SelectedProject lead project={selectedWork[0]} />
        <div className="secondary-work">
          {selectedWork.slice(1).map((p) => (
            <SelectedProject key={p.slug} project={p} />
          ))}
        </div>
        <RecentStudies />
      </section>
      <section className="technical-links" aria-label="Explore the engineering">
        <Link prefetch={false} href="/playground/">
          <CirclePlay />
          <div>
            <h2>AI Playground</h2>
            <p>Try search, rankings, predictions and draft review.</p>
          </div>
          <ArrowUpRight />
        </Link>
        <Link prefetch={false} href="/dashboard/">
          <FileText />
          <div>
            <h2>Engineering dashboard</h2>
            <p>Inspect model errors, source files and commit history.</p>
          </div>
          <ArrowUpRight />
        </Link>
      </section>
      <section className="section ruled notes-preview">
        <div className="section-row">
          <h2>Engineering notes</h2>
          <Link prefetch={false} className="archive-link" href="/notes/">
            All notes <ArrowRight />
          </Link>
        </div>
        <NotesList compact />
      </section>
      <Experience />
      <section id="skills" className="section ruled">
        <div className="section-row">
          <h2>Skills in practice</h2>
        </div>
        <Skills />
        <noscript>
          <div className="capabilities">
            {capabilities.map((c) => (
              <article key={c.name}>
                <h3>{c.name}</h3>
                <p>{c.tools}</p>
                <Link prefetch={false} className="text-link" href={`/work/${c.slug}/`}>
                  {projects.find((p) => p.slug === c.slug)?.title} <ArrowUpRight />
                </Link>
              </article>
            ))}
          </div>
        </noscript>
      </section>
      <section id="about" className="section ruled about-preview">
        <div>
          <h2>About me</h2>
          <Link prefetch={false} className="text-link" href="/about/">
            More about Hardik <ArrowRight />
          </Link>
        </div>
        <div>
          <p>{profile.bio}</p>
          <p>{profile.practice}</p>
          <div className="profile-facts">
            <div id="education">
              <span className="kicker">Education</span>
              <h3>{profile.degree}</h3>
              <p>
                {profile.school} · {profile.graduation}
              </p>
            </div>
            <div id="certifications">
              <span className="kicker">Selected credentials</span>
              {credentials.slice(0, 2).map((c) => (
                <a key={c.id} href={c.url}>
                  {c.title} <ArrowUpRight size={14} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
