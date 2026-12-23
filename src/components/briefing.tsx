"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Share } from "./share";
import { ProjectMedia } from "./project-media";
import { caseStudies } from "@/content/projects";
import { details, evidence, order } from "@/content/portfolio";
import { studies } from "@/content/studies";
const pick = (id: string) => caseStudies.find((p) => p.slug === id)!;
const all = order.map(pick);
function facts(id: string) {
  const d = details[id],
    s = studies[id],
    e = evidence[id];
  return {
    project: pick(id),
    role: s?.role ?? d.role,
    approach: s ? e.after : d.method,
    question: s ? e.question : d.question,
    problem: s?.problem ?? d.problem,
    work: s?.contribution ?? d.contribution?.text ?? d.read,
    scope: s?.limitation ?? d.limit,
  };
}
function useSelection() {
  const [pair, set] = useState([order[0], order[1]]);
  useEffect(() => {
    function sync() {
      const q = new URLSearchParams(location.search);
      const a = q.get("project") || "",
        b = q.get("with") || "";
      const left = order.includes(a) ? a : order[0];
      set([left, order.includes(b) && b !== left ? b : order.find((id) => id !== left)!]);
    }
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);
  function choose(a: string, b?: string) {
    const url = "?project=" + a + (b ? "&with=" + b : "");
    history.pushState(null, "", url);
    set([a, b ?? pair[1]]);
  }
  return { pair, choose };
}
export function Compare() {
  const { pair, choose } = useSelection();
  return (
    <div className="compare-tool">
      <div className="compare-row">
        <h2>Projects</h2>
        {pair.map((id, i) => (
          <select
            key={i}
            aria-label={i ? "Second project" : "First project"}
            value={id}
            onChange={(e) => choose(i ? pair[0] : e.target.value, i ? e.target.value : pair[1])}
          >
            {all.map((p) => (
              <option key={p.slug} value={p.slug} disabled={p.slug === pair[1 - i]}>
                {p.slug === "appointment-attendance"
                  ? "Attendance"
                  : p.slug === "zippto-night-owl"
                    ? "Zippto"
                    : p.slug === "rural-healthcare"
                      ? "Rural health"
                      : p.slug === "solar-forecasting"
                        ? "Solar power"
                        : p.title}
              </option>
            ))}
          </select>
        ))}
      </div>
      {(
        ["Focus", "Approach", "Implementation", "Technology", "Limitations", "Explore"] as const
      ).map((label, i) => (
        <div className="compare-row" key={label}>
          <h2>{label}</h2>
          {pair.map((id) => {
            const f = facts(id);
            return (
              <div key={id}>
                {i < 5 ? (
                  [f.role, f.approach, f.work, f.project.stack.join(" · "), f.scope][i]
                ) : (
                  <Link className="text-link" href={"/work/" + id + "/"}>
                    {f.project.title} ↗
                  </Link>
                )}
              </div>
            );
          })}
        </div>
      ))}
      <div className="project-actions">
        <Share label="Copy comparison" />
        <Link className="quiet-action" href={"/interview/?project=" + pair[0]}>
          Start interview <ArrowRight />
        </Link>
      </div>
    </div>
  );
}
export function Interview() {
  const {
    pair: [id],
    choose,
  } = useSelection();
  const n = order.indexOf(id),
    f = facts(id),
    p = f.project;
  const next = (by: number) => choose(order[(n + by + order.length) % order.length]);
  return (
    <div
      className="interview"
      onKeyDown={(e) => {
        if (e.target instanceof HTMLSelectElement || e.metaKey || e.altKey || e.ctrlKey) return;
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          next(e.key === "ArrowRight" ? 1 : -1);
        }
      }}
    >
      <div className="talk-nav">
        <select
          aria-label="Presentation project"
          value={id}
          onChange={(e) => choose(e.target.value)}
        >
          {all.map((p, i) => (
            <option key={p.slug} value={p.slug}>
              {i + 1} / {all.length} · {p.title}
            </option>
          ))}
        </select>
        <div>
          <button aria-label="Previous project" onClick={() => next(-1)}>
            <ArrowLeft />
          </button>
          <button aria-label="Next project" onClick={() => next(1)}>
            <ArrowRight />
          </button>
        </div>
      </div>
      <section aria-live="polite" key={id} className="talk-slide" data-project={id}>
        <div>
          <span className="kicker">{f.role}</span>
          <h2>{p.title}</h2>
          <p>{f.problem}</p>
          <h3>{p.featuredOrder ? "My contribution" : "Implementation"}</h3>
          <p>{f.work}</p>
          <details>
            <summary>Trade-offs and limitations</summary>
            <p>{f.scope}</p>
          </details>
        </div>
        <div>
          <ProjectMedia
            compact
            project={
              p.cover
                ? p
                : {
                    ...p,
                    cover: {
                      src: "/figures/" + id + ".svg",
                      width: 740,
                      height: 430,
                      alt: p.title + " sample",
                    },
                  }
            }
          />
          <span className="kicker">Discussion question</span>
          <h3>{f.question}</h3>
        </div>
      </section>
      <div className="project-actions">
        <Link className="primary-action" href={"/work/" + id + "/#demo"}>
          Open demo <ArrowRight />
        </Link>
        <Link className="text-link" href={"/work/" + id + "/#source"}>
          Code sample ↗
        </Link>
        <Share label="Copy slide link" />
      </div>
    </div>
  );
}
