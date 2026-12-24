"use client";

import { useState } from "react";
import { asset } from "@/lib/site";
import type { Project } from "@/content/projects";
import { ProjectMedia } from "./project-media";

export function ProjectPreview({
  project,
  alternate,
}: {
  project: Project;
  alternate?: { src: string; alt: string };
}) {
  const [tour, setTour] = useState(false);
  function playTour() {
    if (project.featuredOrder && !window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      setTour(true);
  }
  const [second, setSecond] = useState(false);
  const media =
    second && alternate
      ? { ...project, cover: { ...alternate, width: 1440, height: 900 } }
      : project;
  const labels =
    project.slug === "samvidhan-ai"
      ? ["Precedent graph", "Comparison"]
      : ["Draft note", "Review editor"];
  return (
    <div className="project-visual">
      <a
        style={{ viewTransitionName: "project-" + project.slug }}
        className="project-plate"
        onMouseEnter={playTour}
        onMouseLeave={() => setTour(false)}
        onFocus={playTour}
        onBlur={() => setTour(false)}
        href={asset("/work/" + project.slug + (project.featuredOrder ? "/#preview" : "/#demo"))}
        aria-label={"View preview of " + project.title}
      >
        <ProjectMedia project={media} compact />
        {tour && !second && (
          <video
            className="tour-preview"
            muted
            autoPlay
            playsInline
            aria-hidden="true"
            onEnded={() => setTour(false)}
            src={asset("/tours/" + project.slug + ".webm")}
          />
        )}
      </a>
      {alternate && (
        <div
          className="preview-toggle enhance"
          role="group"
          aria-label={project.title + " screenshots"}
        >
          {labels.map((label, i) => (
            <button
              key={label}
              title={label}
              aria-label={label}
              aria-pressed={i === Number(second)}
              onClick={() => setSecond(i === 1)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
