import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { pageMeta } from "@/lib/site";
import activity from "@/content/activity.json";
import travel from "@/content/travel.json";
import { trainTravel } from "@/lib/experiments";
import { selectedWork } from "@/content/projects";
import { labPath } from "@/content/labs";
import "../lab.css";

export const metadata = pageMeta(
  "Engineering dashboard — Hardik Choudhary",
  "Explore the source snapshots and commit histories of three projects and reproduce the travel model comparison.",
  "/dashboard/",
  "dashboard",
);
const snapshots = selectedWork.map((p) => ({ ...p, ...activity[p.slug as keyof typeof activity] }));
const all = snapshots.flatMap((s) => s.commits);
const counts = new Map<string, number>();
for (const project of snapshots) {
  for (const [lang, count] of Object.entries(project.languages))
    counts.set(lang, (counts.get(lang) ?? 0) + count);
}
const languages = Array.from(counts).sort((a, b) => b[1] - a[1]);
const months = ["Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep"].map((name, i) => {
  const prefix = "2026-" + String(i + 2).padStart(2, "0");
  return {
    name,
    counts: snapshots.map((p) => p.commits.filter(([date]) => date.startsWith(prefix)).length),
  };
});
const peak = Math.max(...months.map((m) => m.counts.reduce((n, c) => n + c, 0)));
const format = (date: string) =>
  new Date(date).toLocaleDateString("en-GB", {
    timeZone: "UTC",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
const metrics = trainTravel(travel).models;
export default function Dashboard() {
  return (
    <div className="shell subpage stats">
      <header className="page-intro">
        <span className="eyebrow with-line">Project evidence</span>
        <h1>Engineering dashboard</h1>
        <p>
          My contributions across three featured GitHub repositories, through their selected
          revisions. Snapshot taken 15 December 2026.
        </p>
      </header>
      <div className="dashboard-grid">
        <section>
          <span className="kicker">Authored commits · 2026</span>
          <h2>{all.length} commits</h2>
          <div className="histogram">
            {months.map((m) => {
              const total = m.counts.reduce((n, c) => n + c, 0);
              return (
                <div key={m.name} aria-label={m.name + " · " + total + " commits"}>
                  <b>{total}</b>
                  {m.counts.map((count, i) => (
                    <i
                      className={"repo-" + i}
                      key={i}
                      title={snapshots[i].title + " · " + count}
                      style={{ height: (count / peak) * 68 + "%" }}
                    />
                  ))}
                  <span>{m.name}</span>
                </div>
              );
            })}
          </div>
          <div className="legend">
            {snapshots.map((p, i) => (
              <span key={p.slug}>
                <i className={"repo-" + i} />
                {p.title.split(" Access")[0]} · {p.commits.length}
              </span>
            ))}
          </div>
        </section>
        <section>
          <span className="kicker">Selected file types</span>
          <h2>Source files</h2>
          <div className="languages">
            {languages.map(([lang, count]) => (
              <div key={lang}>
                <span>{lang}</span>
                <div>
                  <i style={{ width: (count / languages[0][1]) * 100 + "%" }} />
                </div>
                <b>{count}</b>
              </div>
            ))}
          </div>
          <p className="small">
            File counts across the pinned trees, grouped by extension. JavaScript includes JSX.
            Counts include contributions by collaborators.
          </p>
        </section>
      </div>
      <section className="evidence-block">
        <h2>Repository timeline</h2>
        <p>
          Open a project to inspect the dates and commit links for the GitHub author Har-dik25.
          Dates use UTC.
        </p>
        {snapshots.map((p, i) => (
          <details key={p.slug}>
            <summary>
              <span>
                <i className={"repo-" + i} />
                {p.title}
              </span>
              <span>
                {format(p.commits.at(-1)![0])}{" "}
                {p.commits.at(-1)![0] !== p.commits[0][0] && " – " + format(p.commits[0][0])}
              </span>
              <b>{p.commits.length} commits</b>
            </summary>
            <div className="commits">
              {p.commits.map(([date, sha]) => (
                <a href={p.repository + "/commit/" + sha} key={sha}>
                  {format(date)} · {sha.slice(0, 7)} <ArrowUpRight size={13} />
                </a>
              ))}
            </div>
            <a className="text-link" href={p.repository + "/tree/" + p.commits[0][1]}>
              Browse pinned revision <ArrowUpRight />
            </a>
          </details>
        ))}
      </section>
      <section className="evidence-block">
        <span className="eyebrow with-line">Playground benchmark</span>
        <h2>Travel time predictions</h2>
        <p>
          Split 1 holds out 128 of 640 modelled records and fits each model on the remaining 512.
          Each uses road distance alone. Smaller errors are better. Results can reflect how the
          synthetic inputs were generated.
        </p>
        <table className="district-example">
          <caption>Held-out error in minutes</caption>
          <thead>
            <tr>
              <th scope="col">Model</th>
              <th scope="col">Mean absolute</th>
              <th scope="col">Root mean square</th>
            </tr>
          </thead>
          <tbody>
            {metrics.map((m) => (
              <tr key={m.name}>
                <th scope="row">{m.name}</th>
                <td>{m.mae.toFixed(2)}</td>
                <td>{m.rmse.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <Link className="text-link" href={labPath("models")}>
          Reproduce the comparison <ArrowRight />
        </Link>
      </section>
    </div>
  );
}
