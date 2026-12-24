import { RecentStudies } from "@/components/profile-links";
import Link from "next/link";
import { Introduction } from "@/components/introduction";
import { ProjectGallery } from "@/components/project-gallery";
import { ToolStrip } from "@/components/tool-strip";
import { FocusLinks } from "@/components/focus-links";
import { Skills } from "@/components/skills";
import { HeroFigure } from "@/components/hero-figure";
import { NotesList } from "@/components/notes-list";
import { demos } from "@/content/demos";
import { ArrowRight, ArrowUpRight, FileText, CirclePlay } from "lucide-react";
import { projects, caseStudies, type Project } from "@/content/projects";
import { capabilities, credentials, profile, experience } from "@/content/profile";
import { pageMeta, siteUrl } from "@/lib/site";
import { Experience } from "@/components/experience";
import { studies } from "@/content/studies";
import { ProjectPreview } from "@/components/project-preview";

export const metadata = pageMeta(
  "Hardik Choudhary — AI & Data Engineering",
  "Selected machine learning, geospatial analysis and retrieval projects by Hardik Choudhary, a computer science student in Punjab.",
  "/",
);

function SelectedProject({ project }: { project: Project }) {
  const detail = studies[project.slug]?.walkthrough;
  return (
    <article className="project-card" data-project={project.slug}>
      <h3>
        <Link prefetch={false} href={"/work/" + project.slug + "/"}>
          {project.title}
          <ArrowUpRight size={18} />
        </Link>
      </h3>
      <ProjectPreview
        project={
          project.cover
            ? project
            : {
                ...project,
                cover: {
                  src: "/figures/" + project.slug + ".svg",
                  alt: project.title + " experiment",
                  width: 740,
                  height: 430,
                },
              }
        }
        alternate={detail ? { src: detail.src, alt: detail.alt } : undefined}
      />
      <div className="project-copy">
        <p>{project.summary}</p>
        <div className="project-actions">
          <Link prefetch={false} className="text-link" href={"/work/" + project.slug + "/#demo"}>
            <CirclePlay />
            {demos[project.slug]?.action ?? "Try experiment"}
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
    <div className="portfolio-home">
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
      <Introduction
        projects={projects.length}
        studies={caseStudies.length}
        internships={experience.length}
      />
      <div className="shell studio-body">
        <ToolStrip />
        <section id="projects" className="work-section" aria-labelledby="project-heading">
          <ProjectGallery>
            {caseStudies.map((p) => (
              <SelectedProject key={p.slug} project={p} />
            ))}
          </ProjectGallery>
          <div className="work-tools">
            <FocusLinks />
            <div className="project-actions">
              <Link prefetch={false} className="text-link" href="/compare/">
                Compare projects <ArrowRight />
              </Link>
              <Link
                prefetch={false}
                className="archive-link"
                aria-label={`View all ${projects.length} projects`}
                href="/work/"
              >
                View all {projects.length} projects <ArrowRight />
              </Link>
            </div>
          </div>
          <RecentStudies />
        </section>
        <HeroFigure />
        <section className="technical-links" data-reveal aria-label="Explore the engineering">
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
          <div className="section-row" data-reveal>
            <h2>Engineering notes</h2>
            <Link prefetch={false} className="archive-link" href="/notes/">
              All notes <ArrowRight />
            </Link>
          </div>
          <NotesList compact />
        </section>
      </div>
      <div className="dark-band">
        <div className="shell studio-body">
          <Experience />
          <section id="skills" className="section ruled">
            <div className="section-row" data-reveal>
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
        </div>
      </div>
      <div className="shell studio-body">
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
    </div>
  );
}
