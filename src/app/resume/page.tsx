import { Download, FileText } from "lucide-react";
import { resumes } from "@/content/profile";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta(
  "Résumés — Hardik Choudhary",
  "Choose Hardik’s AI and machine learning résumé or data analytics résumé in PDF format.",
  "/resume/",
);
export default function Resume() {
  return (
    <div className="shell subpage">
      <header className="page-intro">
        <span className="eyebrow with-line">Hardik Choudhary</span>
        <h1>Choose a résumé</h1>
      </header>
      <div className="resume-grid">
        {resumes.map((r) => (
          <article key={r.href} data-category={r.category}>
            <FileText className="file-icon" />
            <h2>{r.title}</h2>
            <p>{r.details}</p>
            <a
              className="primary-action"
              href={r.href}
              aria-label={`Download ${r.title} résumé PDF`}
            >
              Download PDF <Download />
            </a>
          </article>
        ))}
      </div>
    </div>
  );
}
