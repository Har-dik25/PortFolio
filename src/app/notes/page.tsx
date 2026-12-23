import { NotesList } from "@/components/notes-list";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "Engineering notes — Hardik Choudhary",
  "Notes on search, district scores, document review, OCR, model evaluation and solar forecasting.",
  "/notes/",
);
export default function Notes() {
  return (
    <div className="shell subpage">
      <header className="page-intro">
        <span className="eyebrow with-line">Writing</span>
        <h1>Engineering notes</h1>
        <p>Decisions I’ve worked through in my projects and small examples you can try.</p>
      </header>
      <NotesList />
    </div>
  );
}
