"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Search } from "lucide-react";
import { categories, projects } from "@/content/projects";
import { ProjectCover } from "./project-media";

function subscribe(listener: () => void) {
  window.addEventListener("popstate", listener);
  window.addEventListener("archivechange", listener);
  return () => {
    window.removeEventListener("popstate", listener);
    window.removeEventListener("archivechange", listener);
  };
}
function update(filters: Record<string, string>, replace = false) {
  const url = new URL(window.location.href);
  for (const [name, value] of Object.entries(filters)) {
    if (value) url.searchParams.set(name, value);
    else url.searchParams.delete(name);
  }
  if (url.href === window.location.href) return;
  window.history[replace ? "replaceState" : "pushState"](null, "", url);
  window.dispatchEvent(new Event("archivechange"));
}
export function ProjectArchive() {
  const query = useSyncExternalStore(
    subscribe,
    () => window.location.search,
    () => "",
  );
  const params = new URLSearchParams(query);
  const filter = params.get("category") ?? "";
  const category = Object.hasOwn(categories, filter) ? filter : "";
  const search = params.get("q") ?? "";
  const term = search.toLowerCase().trim();
  const visible = projects.filter(
    (p) =>
      (!category || p.categories.some((c) => c === category)) &&
      [p.title, p.summary, ...p.stack].some((t) => t.toLowerCase().includes(term)),
  );
  function reset() {
    update({ category: "", q: "" });
  }
  return (
    <>
      <div className="archive-tools enhance">
        <div className="filter-list" role="group" aria-label="Filter projects by category">
          {Object.entries({ "": "All work", ...categories }).map(([key, label]) => (
            <button
              key={key}
              data-category={key || undefined}
              type="button"
              aria-pressed={category === key}
              onClick={() => update({ category: key })}
            >
              {label}
            </button>
          ))}
        </div>
        <label className="search-input">
          <Search size={17} />
          <span className="sr-only">Search projects by title or technology</span>
          <input
            type="search"
            placeholder="Search projects"
            value={search}
            onChange={(e) => update({ q: e.target.value }, true)}
          />
        </label>
      </div>
      <p className="result-count" role="status">
        {visible.length} {visible.length === 1 ? "project" : "projects"}
      </p>
      {visible.length ? (
        <div className="archive-grid">
          {visible.map((p) => (
            <article key={p.slug} className="archive-card" data-category={p.categories[0]}>
              {p.featuredOrder || p.caseStudy ? (
                <Link
                  className="archive-cover"
                  aria-label={"Open " + p.title}
                  prefetch={false}
                  href={"/work/" + p.slug + "/"}
                >
                  <ProjectCover project={p} />
                </Link>
              ) : (
                <ProjectCover project={p} />
              )}
              <div className="archive-body">
                <span className="kicker">
                  {categories[p.categories[0]]}
                  {p.collaboration === "team" ? " · Team project" : ""}
                </span>
                <h2>{p.title}</h2>
                <p>{p.summary}</p>
                <ul className="tech-list">
                  {p.stack.slice(0, 3).map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <div className="card-actions">
                  {p.featuredOrder || p.caseStudy ? (
                    <Link className="text-link" href={`/work/${p.slug}/`}>
                      Read case study <ArrowRight />
                    </Link>
                  ) : p.repositoryAvailable === false ? (
                    <span className="muted">Repository unavailable</span>
                  ) : p.extraLinks ? (
                    p.extraLinks.map((l) => (
                      <a key={l.url} className="text-link" href={l.url}>
                        {l.label} <ArrowUpRight />
                      </a>
                    ))
                  ) : (
                    <a
                      className="text-link"
                      href={p.repository}
                      aria-label={`View ${p.title} repository`}
                    >
                      View repository <ArrowUpRight />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty">
          <h2>No matching projects</h2>
          <p>Try another technology or clear the filters.</p>
          <button className="primary-action" onClick={reset}>
            Clear filters
          </button>
        </div>
      )}
    </>
  );
}
