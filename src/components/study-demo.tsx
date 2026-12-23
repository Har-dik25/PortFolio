import dynamic from "next/dynamic";
const DistrictMap = dynamic(() => import("./district-map").then((m) => m.DistrictMap));
const LegalSearch = dynamic(() => import("./legal-search").then((m) => m.LegalSearch));
const NoteDemo = dynamic(() => import("./note-demo").then((m) => m.NoteDemo));
import { demos } from "@/content/demos";
import { studies } from "@/content/studies";
import type { Project } from "@/content/projects";

export function StudyDemo({ project }: { project: Project }) {
  const { slug } = project;
  const demo = demos[slug];
  const source =
    project.repository +
    "/blob/" +
    studies[slug].revision +
    "/client/src/components/Overlays/PrecedentGraph.jsx";
  return (
    <section id="demo" className="study-demo" aria-labelledby="demo-name">
      <div className="enhance">
        <span className="eyebrow with-line">Interactive example</span>
        <h2 id="demo-name">{demo.title}</h2>
        <p>{demo.description}</p>
        <div className="demo-frame">
          {slug === "rural-healthcare" ? (
            <DistrictMap />
          ) : slug === "samvidhan-ai" ? (
            <LegalSearch source={source} />
          ) : (
            <NoteDemo />
          )}
        </div>
      </div>
      <noscript>
        <p>
          Interactive examples require JavaScript.{" "}
          <a className="text-link" href="#walkthrough">
            Read the project walkthrough
          </a>
        </p>
      </noscript>
    </section>
  );
}
