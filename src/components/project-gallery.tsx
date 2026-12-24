import type { ReactNode } from "react";
export function ProjectGallery({ children }: { children: ReactNode }) {
  return (
    <>
      <div className="section-row" data-reveal>
        <span>
          AI &amp; data <br />
          case studies
        </span>
        <h2 id="project-heading">Featured projects</h2>
      </div>
      <div className="project-grid">{children}</div>
    </>
  );
}
