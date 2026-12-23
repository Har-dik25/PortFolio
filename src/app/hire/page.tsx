import { ProfileLinks, RecentStudies } from "@/components/profile-links";
import { PrintProfile, Share } from "@/components/share";
import { FocusLinks } from "@/components/focus-links";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Download, Mail } from "lucide-react";
import { profile, resumes, experience, capabilities, credentials } from "@/content/profile";
import { selectedWork } from "@/content/projects";
import { studies } from "@/content/studies";
import { asset, pageMeta } from "@/lib/site";
import "../lab.css";
export const metadata = pageMeta(
  "Recruiter overview — Hardik Choudhary",
  "An overview of Hardik’s AI and analytics projects, two internships, credentials and role-specific résumés.",
  "/hire/",
  "hire",
);
export default function Hire() {
  return (
    <div className="shell subpage hiring">
      <header className="hire-intro">
        <Image src={asset("/portrait.webp")} alt="" width={144} height={144} />
        <div>
          <span className="eyebrow">{profile.field}</span>
          <h1>{profile.name}</h1>
          <p>
            {profile.degree} · {profile.school} ·{" "}
            <span style={{ whiteSpace: "nowrap" }}>{profile.graduation}</span>
          </p>
          <span className="availability">{profile.availability}</span>
        </div>
        <a className="primary-action" href={"mailto:" + profile.email}>
          <Mail /> Email Hardik
        </a>
      </header>
      <p className="hire-summary">
        I build search interfaces, data pipelines and tools for reviewing AI output. At Futurense, I
        worked on marketing analytics and then on a clinical documentation prototype.
      </p>
      <ProfileLinks />
      <div className="brief-actions project-actions">
        <a className="primary-action" download href={asset("/Hardik-Choudhary-Portfolio.pdf")}>
          Portfolio PDF <Download />
        </a>
        <Link className="quiet-action" href="/interview/">
          Interview mode <ArrowRight />
        </Link>
        <PrintProfile />
        <Share />
      </div>
      <div className="hiring-tracks">
        <FocusLinks current="hire" />
      </div>{" "}
      <section className="resume-grid" aria-label="Résumé downloads">
        {resumes.map((r) => (
          <article key={r.href}>
            <h2>{r.title}</h2>
            <p>{r.details}</p>
            <a
              className="text-link"
              href={r.href}
              aria-label={"Download " + r.title + " résumé PDF"}
            >
              Download résumé PDF <Download />
            </a>
          </article>
        ))}
      </section>
      <RecentStudies />
      <section className="hire-row">
        <h2>Experience</h2>
        <div>
          {experience.map((job) => (
            <article key={job.role}>
              <span className="kicker">
                {job.period} · {job.company}
              </span>
              <h3>{job.role}</h3>
              <p>{job.work}</p>
              <a className="text-link" href={job.record ?? job.href}>
                LinkedIn internship post <ArrowUpRight />
              </a>
            </article>
          ))}
        </div>
      </section>
      <section className="hire-row">
        <h2>Project contributions</h2>
        <div>
          {selectedWork.map((p) => (
            <article key={p.slug}>
              <Link className="text-link" href={"/work/" + p.slug + "/"}>
                {p.title} <ArrowRight />
              </Link>
              <p>{studies[p.slug].contribution}</p>
              <ul className="tech-list">
                {p.stack.slice(0, 4).map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
      <section className="hire-row">
        <h2>Technical skills</h2>
        <div>
          {capabilities.map((c) => (
            <p key={c.name}>
              <strong>{c.name}</strong> · {c.tools}
            </p>
          ))}
        </div>
      </section>
      <section className="hire-row">
        <h2>Credentials</h2>
        <div>
          {credentials.slice(0, 2).map((c) => (
            <div key={c.id}>
              <a className="text-link" href={c.url}>
                {c.title} · {c.issuer} <ArrowRight />
              </a>
            </div>
          ))}
          <Link className="text-link" href="/about/">
            View all credentials <ArrowRight />
          </Link>
        </div>
      </section>
    </div>
  );
}
