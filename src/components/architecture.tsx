"use client";
import { ArrowRight, ArrowUpRight, Play, Pause, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";
import { Share } from "./share";
import { pipelines } from "@/content/pipelines";

export function Architecture({
  steps,
  details,
  slug,
  base,
}: {
  steps: string[];
  details: string[];
  slug: string;
  base: string;
}) {
  const [active, setActive] = useState(0),
    [sample, setSample] = useState(0),
    [running, setRunning] = useState(false);
  const pipeline = pipelines[slug];
  useEffect(() => {
    function sync() {
      const q = new URLSearchParams(location.search);
      const step = Number(q.get("step")) - 1,
        example = Number(q.get("example")) - 1;
      setActive(Number.isInteger(step) && steps[step] ? step : 0);
      setSample(Number.isInteger(example) && pipeline.examples[example] ? example : 0);
      setRunning(false);
    }
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, [pipeline, steps]);
  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => {
      if (active === steps.length - 1) setRunning(false);
      else setActive(active + 1);
    }, 3600);
    return () => window.clearTimeout(timer);
  }, [active, running, steps.length]);
  function select(i: number) {
    setRunning(false);
    setActive(i);
  }
  return (
    <>
      <div className="flow enhance">
        <div className="trace-tools">
          <label>
            Example{" "}
            <select
              aria-label="Walkthrough example"
              value={sample}
              onChange={(e) => {
                setSample(+e.target.value);
                select(0);
              }}
            >
              {pipeline.examples.map((item, i) => (
                <option key={item.label} value={i}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>
          <button
            className="text-link"
            onClick={() => {
              if (!running && active === steps.length - 1) setActive(0);
              setRunning(!running);
            }}
          >
            {running ? (
              <>
                <Pause />
                Pause
              </>
            ) : active === steps.length - 1 ? (
              <>
                <RotateCcw />
                Replay
              </>
            ) : (
              <>
                <Play />
                Run walkthrough
              </>
            )}
          </button>
        </div>
        <div className="nodes" role="group" aria-label="Inspect a pipeline stage">
          {steps.map((step, i) => (
            <button key={step} aria-pressed={active === i} onClick={() => select(i)}>
              <span className="kicker">0{i + 1}</span>
              {step}
              {i < steps.length - 1 && <ArrowRight size={16} />}
            </button>
          ))}
        </div>
        <div className="trace-result" aria-live="polite">
          <span className="kicker">
            Illustrated step {active + 1} of {steps.length}
          </span>
          <strong>{pipeline.examples[sample].trace[active]}</strong>
          <p>{details[active]}</p>
          <p>{pipeline.tradeoffs[active]}</p>
          <div className="demo-bar">
            <Share
              label="Copy stage link"
              target={"?example=" + (sample + 1) + "&step=" + (active + 1) + "#approach"}
            />
            <a className="text-link" href={base + pipeline.paths[active]}>
              View implementation <ArrowUpRight />
            </a>
            {active < steps.length - 1 && (
              <button className="text-link" onClick={() => select(active + 1)}>
                Next stage <ArrowRight />
              </button>
            )}
          </div>
        </div>
      </div>
      <noscript>
        <ol className="process">
          {steps.map((step, i) => (
            <li key={step}>
              <strong>{step}</strong> {details[i]} {pipeline.tradeoffs[i]}{" "}
              <a className="text-link" href={base + pipeline.paths[i]}>
                Source
              </a>
            </li>
          ))}
        </ol>
      </noscript>
    </>
  );
}
