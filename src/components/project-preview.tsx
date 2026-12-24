"use client";

import { useEffect, useState } from "react";
import { asset } from "@/lib/site";
import type { Project } from "@/content/projects";
import { ProjectCover, ProjectMedia } from "./project-media";

export function ProjectPreview({
  project,
  alternate,
}: {
  project: Project;
  alternate?: { src: string; alt: string };
}) {
  const [slide, setSlide] = useState(0);
  const [tour, setTour] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const shouldPlay = !!project.featuredOrder && (hovered || focused) && slide === 0;

  // A short delay lets visitors scan the cover grid without loading every video.
  useEffect(() => {
    if (!shouldPlay || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => setTour(true), 600);
    return () => window.clearTimeout(timer);
  }, [shouldPlay]);
  const labels = alternate
    ? project.slug === "samvidhan-ai"
      ? ["Cover", "Precedent graph", "Comparison"]
      : ["Cover", "Draft note", "Review editor"]
    : ["Cover", project.slug === "rural-healthcare" ? "District map" : "Experiment diagram"];
  const media =
    slide === 2 && alternate
      ? { ...project, preview: { ...alternate, width: 1440, height: 900 } }
      : project;
  const target = slide === 0 ? "" : project.featuredOrder ? "#preview" : "#demo";
  return (
    <div className="project-visual">
      <a
        style={{ viewTransitionName: "project-" + project.slug }}
        className="project-plate"
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") setHovered(true);
        }}
        onPointerLeave={() => {
          setHovered(false);
          setTour(false);
        }}
        onFocus={(e) => {
          if (e.currentTarget.matches(":focus-visible")) setFocused(true);
        }}
        onBlur={() => {
          setFocused(false);
          setTour(false);
        }}
        href={asset("/work/" + project.slug + "/" + target)}
        aria-label={(slide === 0 ? "Read case study for " : "View preview of ") + project.title}
      >
        {slide === 0 ? (
          <ProjectCover project={project} placement="featured" />
        ) : (
          <ProjectMedia project={media} compact />
        )}
        {tour && shouldPlay && (
          <video
            className="tour-preview"
            muted
            autoPlay
            playsInline
            aria-hidden="true"
            onError={() => setTour(false)}
            onEnded={() => setTour(false)}
            src={asset("/tours/" + project.slug + ".webm")}
          />
        )}
      </a>
      <div className="preview-toggle enhance" role="group" aria-label={project.title + " images"}>
        {labels.map((label, i) => (
          <button
            key={label}
            type="button"
            title={label}
            aria-label={label}
            aria-pressed={i === slide}
            onClick={() => {
              setTour(false);
              setSlide(i);
            }}
          />
        ))}
      </div>
    </div>
  );
}
