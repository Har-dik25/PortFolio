"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { credentials, experience } from "@/content/profile";
import { skills } from "@/content/portfolio";
import { caseStudies } from "@/content/projects";
import { Plus } from "lucide-react";
import { Share } from "./share";
const codeLocations: Record<string, string> = {
  Python: "0fe1e1a0a071dfbd6b3588aa5fdf0eef85dc5538/scripts/computation/build_sql_pipeline.py",
  SQL: "0fe1e1a0a071dfbd6b3588aa5fdf0eef85dc5538/scripts/computation/build_sql_pipeline.py",
  Retrieval:
    "67edffeea1f833790e924605a4db6040ddc3479e/server/retrieval/hybrid_retriever.py#L115-L145",
  FastAPI: "d534e524a42b033ae98628abee4cb6fd7535dde9/backend/main.py#L67-L103",
  React:
    "67edffeea1f833790e924605a4db6040ddc3479e/client/src/components/Overlays/PrecedentGraph.jsx",
  Forecasting: "96250cf00b6b86e7a429bcdf9c2a8c17d3f608b7/App.py",
};
export function Skills() {
  const [index, select] = useState(0);
  useEffect(() => {
    function read() {
      const name = new URLSearchParams(location.search).get("skill");
      select(
        Math.max(
          0,
          skills.findIndex((s) => s.name === name),
        ),
      );
    }
    read();
    window.addEventListener("popstate", read);
    return () => window.removeEventListener("popstate", read);
  }, []);
  return (
    <div className="skill-rows enhance" role="group" aria-label="Inspect a skill">
      {skills.map((skill, i) => {
        const job = experience[skill.job],
          cert = skill.cert === undefined ? null : credentials[skill.cert];
        const open = index === i;
        return (
          <div className="evidence" key={skill.name} data-open={open}>
            <h3>
              <button
                aria-expanded={open}
                aria-controls={"proof-" + i}
                onClick={() => {
                  select(open ? -1 : i);
                  history.replaceState(
                    null,
                    "",
                    open
                      ? location.pathname + "#skills"
                      : "?skill=" + encodeURIComponent(skill.name) + "#skills",
                  );
                }}
              >
                <span aria-hidden="true">00{i + 1}</span>
                {skill.name}
                <Plus />
              </button>
            </h3>
            <div className="evidence-fold" id={"proof-" + i} inert={!open}>
              <article>
                <div className="evidence-info">
                  <div>
                    <p>{skill.example}</p>
                    <Share
                      label="Copy skill link"
                      target={"?skill=" + encodeURIComponent(skill.name) + "#skills"}
                    />
                  </div>
                  <div>
                    <a
                      className="text-link"
                      href={
                        caseStudies.find((p) => p.slug === skill.project)!.repository +
                        "/blob/" +
                        codeLocations[skill.name]
                      }
                    >
                      Inspect source on GitHub ↗
                    </a>
                    <div className="skill-links">
                      {[skill.project, skill.also].map((slug, i) => (
                        <Link
                          key={slug}
                          prefetch={false}
                          className="text-link"
                          href={"/work/" + slug + "/" + (!i ? "#source" : "")}
                        >
                          {i ? "Related work · " : "Implementation · "}
                          {caseStudies.find((p) => p.slug === slug)?.title} ↗
                        </Link>
                      ))}
                    </div>
                    <div className="skill-links">
                      <Link href="/about/#experience" prefetch={false} className="text-link">
                        {job.role} ↗
                      </Link>
                      {cert ? (
                        <a className="text-link" href={cert.url}>
                          {cert.title} ↗
                        </a>
                      ) : skill.href ? (
                        <a className="text-link" href={skill.href}>
                          {skill.proof} ↗
                        </a>
                      ) : null}
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </div>
        );
      })}
    </div>
  );
}
