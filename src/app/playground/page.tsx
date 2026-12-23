import Link from "next/link";
import { Playground } from "@/components/playground";
import { selectedWork } from "@/content/projects";
import { studies } from "@/content/studies";
import { pageMeta } from "@/lib/site";
import "../demos.css";
import "../lab.css";

export const metadata = pageMeta(
  "AI Playground — Hardik Choudhary",
  "Compare retrieval methods, adjust district rankings, test travel predictions and review a synthetic draft.",
  "/playground/",
  "playground",
);
export default function PlaygroundPage() {
  const p = selectedWork.find((p) => p.slug === "samvidhan-ai")!;
  const source =
    p.repository +
    "/blob/" +
    studies[p.slug].revision +
    "/client/src/components/Overlays/PrecedentGraph.jsx";
  return (
    <div className="shell subpage lab-page">
      <header className="page-intro">
        <span className="eyebrow with-line">Browser experiments</span>
        <h1>AI Playground</h1>
        <p>Try four experiments from my projects. Everything runs in your browser.</p>
      </header>
      <Playground source={source} />
      <noscript>
        Interactive experiments need JavaScript.{" "}
        <Link href="/work/" className="text-link">
          Read the project walkthroughs
        </Link>
      </noscript>
    </div>
  );
}
