"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useRef, type TouchEvent } from "react";
import { asset } from "@/lib/site";
import { selectedWork } from "@/content/projects";
import points from "@/content/highlights.json";
import { ViewerTrigger } from "./viewer-trigger";

export function HeroFigure() {
  const [show, setShow] = useState(0);
  const project = selectedWork[show];
  const labels = ["Healthcare", "Samvidhan AI", "MediNote"];
  const touch = useRef<{ x: number; y: number } | null>(null);
  function onStart(e: TouchEvent) {
    const t = e.touches[0];
    touch.current =
      e.touches.length === 1 && !document.querySelector("dialog[open]")
        ? { x: t.clientX, y: t.clientY }
        : null;
  }
  function onEnd(e: TouchEvent) {
    const start = touch.current;
    touch.current = null;
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.x,
      dy = e.changedTouches[0].clientY - start.y;
    if (Math.abs(dx) > 60 && Math.abs(dx) > 2 * Math.abs(dy))
      setShow((i) => (i + labels.length + (dx < 0 ? 1 : -1)) % labels.length);
  }
  const [index, setIndex] = useState(0);
  const current = points[index];
  const step = (delta: number) => setIndex((i) => (i + points.length + delta) % points.length);
  return (
    <div className="featured-row" data-category={project.categories[0]}>
      <div className="featured-intro">
        <span className="kicker">Project spotlight</span>
        <div aria-live="polite" aria-atomic="true">
          <h2>{project.title}</h2>
          <p>{project.summary}</p>
        </div>
        <div className="featured-actions">
          <Link href={"/work/" + project.slug + "/"} className="text-link">
            Read case study <ArrowUpRight size={16} />
          </Link>
          <Link href="/playground/" className="quiet-action">
            AI Playground <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
      <div className="hero-showcase" onTouchStart={onStart} onTouchEnd={onEnd}>
        <div className="hero-options enhance" role="group" aria-label="Featured project">
          {labels.map((name, i) => (
            <button key={name} aria-pressed={i === show} onClick={() => setShow(i)}>
              {name}
            </button>
          ))}
        </div>
        <figure key={show} className="hero-figure">
          {show === 0 ? (
            <>
              <div className="plot-frame">
                {["tl", "tr", "bl", "br"].map((c) => (
                  <span key={c} className={"plot-mark " + c} />
                ))}
                <Image
                  className="hero-plot"
                  src={asset("/figures/gap-distribution.svg")}
                  alt="Tall ridges mark common combinations of infrastructure and staffing gap scores across 640 modelled Indian districts."
                  width={560}
                  height={310}
                  loading="eager"
                />
                <span className="plot-title">
                  <strong>Healthcare gaps</strong>
                  640 modelled districts
                </span>
                <ViewerTrigger />
                {points.map((p, i) => (
                  <button
                    key={p.code}
                    className="plot-pin enhance"
                    style={{ left: (p.x / 560) * 100 + "%", top: (p.y / 310) * 100 + "%" }}
                    onClick={() => setIndex(i)}
                    onMouseEnter={() => setIndex(i)}
                    onFocus={() => setIndex(i)}
                    aria-pressed={i === index}
                    aria-label={p.name + " district"}
                  >
                    <span className="pin-core" />
                    {i === index && <span className="pin-name">{p.name}</span>}
                  </button>
                ))}
              </div>
              <figcaption>
                <div className="plot-controls enhance">
                  <button onClick={() => step(-1)} aria-label="Previous district">
                    <ChevronLeft size={17} />
                  </button>
                  <button onClick={() => step(1)} aria-label="Next district">
                    <ChevronRight size={17} />
                  </button>
                  <span aria-live="polite">
                    <span className="sr-only">{current.name}. </span>Staffing <b>{current.staff}</b>{" "}
                    <span>·</span> Infra<span className="long-label">structure</span>{" "}
                    <b>{current.infra}</b>
                  </span>
                </div>
                <Link
                  prefetch={false}
                  href={"/work/rural-healthcare/?district=" + current.code + "#demo"}
                  aria-label={"Explore " + current.name + " on the district map"}
                >
                  <span>
                    Explore<span className="long-label"> the map</span>
                  </span>
                  <ArrowUpRight size={15} />
                </Link>
              </figcaption>
            </>
          ) : (
            <>
              <Link
                className="hero-shot"
                prefetch={false}
                href={show === 1 ? "/work/samvidhan-ai/" : "/work/medinote/"}
              >
                <Image
                  width={720}
                  height={450}
                  alt={
                    show === 1
                      ? "Inspect Samvidhan AI’s precedent graph"
                      : "Inspect MediNote’s sample note editor"
                  }
                  src={asset(
                    show === 1 ? "/screens/precedents-720.webp" : "/screens/draft-720.webp",
                  )}
                />
              </Link>
              <figcaption>
                <span>
                  {show === 1 ? "Explore connected cases" : "Compare transcript and draft"}
                </span>
                <Link
                  prefetch={false}
                  href={show === 1 ? "/work/samvidhan-ai/#demo" : "/work/medinote/#demo"}
                >
                  Try demo <ArrowUpRight size={15} />
                </Link>
              </figcaption>
            </>
          )}
        </figure>
      </div>
    </div>
  );
}
