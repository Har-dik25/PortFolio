import { Compare } from "@/components/briefing";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta(
  "Compare projects — Hardik Choudhary",
  "Compare eight projects by approach, stack and limitations.",
  "/compare/",
);
export default function Page() {
  return (
    <div className="shell subpage">
      <header className="page-intro">
        <span className="eyebrow with-line">Eight case studies</span>
        <h1>Compare projects</h1>
        <p>Choose two projects to compare their methods and see where the evidence ends.</p>
      </header>
      <Compare />
    </div>
  );
}
