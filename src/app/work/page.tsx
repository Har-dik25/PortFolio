import Link from "next/link";
import { FocusLinks } from "@/components/focus-links";
import { ProjectArchive } from "@/components/project-archive";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta(
  "Project archive — Hardik Choudhary",
  "Explore data analysis, machine learning and full-stack engineering projects, with case studies and source repositories.",
  "/work/",
);
export default function Work() {
  return (
    <div className="shell subpage">
      <div className="page-intro">
        <span className="eyebrow with-line">Work</span>
        <h1>Project archive</h1>
        <p>Case studies and code from my work in applied AI, analytics and software engineering.</p>
      </div>
      <div className="work-tools">
        <FocusLinks current="archive" />
        <div className="project-actions">
          <Link className="text-link" href="/compare/">
            Compare projects →
          </Link>
          <Link className="text-link" href="/interview/">
            Interview mode →
          </Link>
        </div>
      </div>
      <ProjectArchive />
    </div>
  );
}
