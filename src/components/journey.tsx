import Link from "next/link";
import { experience, profile, credentials, achievements } from "@/content/profile";
function internship(index: number) {
  const job = experience[index];
  return {
    date: job.period,
    title: job.role,
    work: job.company + " · " + job.work,
    href: job.record ?? job.href,
    link: "LinkedIn internship post",
    tools: job.stack.join(" · "),
  };
}
const events = [
  {
    date: "December 2026",
    title: "Zippto Night Owl",
    work: "Compared order frequency and contribution margin for 42,000 users in the India AI Open case.",
    href: "/work/zippto-night-owl/",
    link: "Explore the experiment",
  },
  {
    date: "November 2026",
    title: "Appointment attendance",
    work: "Tested a model on later appointments and measured how many alerts were false positives.",
    href: "/work/appointment-attendance/",
    link: "See the test results",
  },
  {
    date: "September 2026",
    title: "Rural Healthcare Access Gap Mapper",
    work: "Built a district dashboard and moved reusable calculations into SQL.",
    href: "/work/rural-healthcare/",
    link: "Explore the map",
  },
  {
    date: "August 2026",
    title: "Samvidhan AI",
    work: "Built search filters and a graph for tracing related cases.",
    href: "/work/samvidhan-ai/",
    link: "Explore case retrieval",
  },
  internship(0),
  {
    date: "September 2025",
    title: "Oracle professional credentials",
    work: credentials
      .slice(0, 2)
      .map((c) => c.title)
      .join(" · "),
    href: "#credentials",
    link: "See credential records",
  },
  {
    date: "September 2025",
    title: "Hackathon participation",
    work: achievements
      .slice(1, 3)
      .map((a) => a.title)
      .join(" · "),
    href: "#achievements",
    link: "View achievements",
  },
  internship(1),
  {
    date: "August 2023 – " + profile.graduation,
    title: profile.degree,
    work: profile.school,
    href: "/resume/",
    link: "View résumés",
  },
];
export function Journey() {
  return (
    <ol className="timeline">
      {events.map((e) => (
        <li key={e.title}>
          <span className="eyebrow">{e.date}</span>
          <details open={"tools" in e}>
            <summary>{e.title}</summary>
            <p>{e.work}</p>
            {"tools" in e && <p>{e.tools}</p>}
            {e.href.startsWith("/") ? (
              <Link className="text-link" href={e.href}>
                {e.link} →
              </Link>
            ) : (
              <a className="text-link" href={e.href}>
                {e.link} ↗
              </a>
            )}
          </details>
        </li>
      ))}
    </ol>
  );
}
