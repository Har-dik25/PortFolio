import { ProjectCover } from "./project-media";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { details, order } from "@/content/portfolio";
import { projects, type Project } from "@/content/projects";
import { notes } from "@/content/notes";
import dynamic from "next/dynamic";
const CaseLab = dynamic(() => import("./case-labs").then((m) => m.CaseLab));
import { ReadingProgress } from "./reading-progress";
import { Share } from "./share";
export function ResearchCase({ project: p }: { project: Project }) {
  const d = details[p.slug],
    base = p.repository + "/blob/" + d.revision + "/",
    next = projects.find((q) => q.slug === order[(order.indexOf(p.slug) + 1) % order.length])!,
    article = notes.find((n) => n.project === p.slug)!;
  const sources: Record<string, [string, string]> = {
    "solar-forecasting": ["model/data/north/era5_raw_merged_north.csv", "Hourly source file"],
    "ocr-studio": ["outputs/sample.jpeg.json", "Recorded project output"],
    "fake-news-detection": ["src/train.py", "Training comparison"],
    "zippto-night-owl": ["results/experiment.csv", "Experiment results"],
    "appointment-attendance": ["reports/metrics/final_test_evaluation.md", "Test report"],
  };
  const [path, label] = sources[p.slug];
  return (
    <article
      className="shell subpage case-study"
      data-project={p.slug}
      data-category={p.categories[0]}
    >
      <ReadingProgress />
      <Link className="back-link" href="/work/">
        <ArrowLeft />
        Project archive
      </Link>
      <header className="page-intro study-intro">
        <div>
          <span className="eyebrow with-line">{p.discipline}</span>
          <h1>{p.title}</h1>
          <p>{p.summary}</p>
          <div className="project-actions">
            <a className="primary-action" href="#demo">
              Try the experiment ↓
            </a>
            {p.slug === "zippto-night-owl" && (
              <a className="text-link" href={base + "Zippto-Night-Owl-Report.pdf"}>
                Read the report <ArrowUpRight />
              </a>
            )}
            <Share />
          </div>
        </div>
        <div className="study-cover" style={{ viewTransitionName: "project-" + p.slug }}>
          <ProjectCover project={p} placement="study" />
        </div>
      </header>
      <dl className="study-facts">
        <div>
          <dt>Scope</dt>
          <dd>{d.role}</dd>
        </div>
        <div>
          <dt>Source revision</dt>
          <dd>{d.date}</dd>
        </div>
        <div>
          <dt>Commit</dt>
          <dd>
            <a href={p.repository + "/commit/" + d.revision}>{d.revision.slice(0, 7)} ↗</a>
          </dd>
        </div>
        <div>
          <dt>Tools</dt>
          <dd>{p.stack.slice(0, 4).join(" · ")}</dd>
        </div>
      </dl>
      <CaseLab slug={p.slug} />
      <div className="study-body">
        <aside>
          <nav aria-label="Case study sections">
            <a href="#demo">Experiment</a>
            <a href="#problem">Question</a>
            <a href="#source">Implementation</a>
            <a href="#evidence">Limits</a>
          </nav>
        </aside>
        <div className="prose">
          <section id="problem">
            <h2>The question</h2>
            <p>{d.problem}</p>
            <h3>How the project works</h3>
            <p>{d.method}</p>
            {d.contribution ? (
              <>
                <h3>My contribution</h3>
                <p>{d.contribution.text}</p>
                <a className="text-link" href={p.repository + "/commit/" + d.contribution.sha}>
                  View my commit <ArrowUpRight />
                </a>
              </>
            ) : (
              <>
                <h3>My analysis</h3>
                <p>
                  For this portfolio I extracted the first week of hourly radiation values and built
                  two baselines using only earlier observations. I show the hourly errors so you can
                  check where they diverge.
                </p>
              </>
            )}
          </section>
          <section id="source">
            <h2>Inside the implementation</h2>
            <pre className="source-sample">
              <code>{d.code}</code>
            </pre>
            <p>{d.read}</p>
            <div className="project-actions">
              <a className="text-link" href={base + d.file}>
                View implementation <ArrowUpRight />
              </a>
              <a className="text-link" href={base + path}>
                {label} <ArrowUpRight />
              </a>
            </div>
          </section>
          <section id="evidence">
            <h2>What this example establishes</h2>
            <p>{d.limit}</p>
            <h3>Next question</h3>
            <p>{d.question}</p>
            <Link className="text-link" href={"/notes/" + article.slug + "/"}>
              {article.title} →
            </Link>
          </section>
        </div>
      </div>
      <Link className="next-study" href={"/work/" + next.slug + "/"}>
        <span>
          <span className="kicker">Next case study</span>
          <strong>{next.title}</strong>
        </span>
        →
      </Link>
    </article>
  );
}
