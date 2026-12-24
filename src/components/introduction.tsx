"use client";

import Image from "next/image";
import { useRef, useState, useEffect } from "react";
import { Pause, Play, ArrowUpRight, X } from "lucide-react";
import { asset } from "@/lib/site";
import { profile } from "@/content/profile";

function ContactCard() {
  const [expanded, setExpanded] = useState(false);
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const footer = document.getElementById("contact");
    const observer = new IntersectionObserver(([entry]) => setHidden(entry.isIntersecting), {
      rootMargin: "0px 0px 60px",
    });
    if (footer) observer.observe(footer);
    const collapse = () => {
      if (!document.activeElement?.closest(".profile-dock")) setExpanded(false);
    };
    const frame = requestAnimationFrame(() => {
      if (window.scrollY < 72 && matchMedia("(min-width: 961px) and (min-height: 640px)").matches)
        setExpanded(true);
    });
    window.addEventListener("scroll", collapse, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", collapse);
    };
  }, []);
  return (
    <aside
      hidden={hidden}
      className="profile-dock enhance"
      aria-label="Contact Hardik"
      data-expanded={expanded}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setExpanded(false);
          event.currentTarget.querySelector("button")?.focus();
        }
      }}
    >
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls="dock-details"
        aria-label={expanded ? "Close contact card" : "Open contact card"}
        onClick={() => setExpanded(!expanded)}
      >
        <Image src={asset("/portrait.webp")} alt="" width={115} height={148} />
        <X size={16} />
      </button>
      <div id="dock-details" inert={!expanded}>
        <div>
          <span>AI &amp; Data Engineering</span>
          <strong>{profile.name}</strong>
          <a href="#contact" onClick={() => setExpanded(false)}>
            Let’s talk <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </aside>
  );
}

export function Introduction({
  projects,
  studies,
  internships,
}: {
  projects: number;
  studies: number;
  internships: number;
}) {
  const film = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const video = film.current;
    if (!video) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    function sync() {
      if (!video) return;
      if (!visible || document.hidden || paused || reduced.matches) video.pause();
      else {
        if (!video.src) video.src = asset("/figures/graphite.webm");
        video.play().catch((e) => {
          if (e.name !== "AbortError") setPaused(true);
        });
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(video);
    document.addEventListener("visibilitychange", sync);
    reduced.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      video.pause();
      document.removeEventListener("visibilitychange", sync);
      reduced.removeEventListener("change", sync);
    };
  }, [paused]);
  useEffect(() => {
    const reveal = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("arrived");
            reveal.unobserve(entry.target);
          }
        }),
      { rootMargin: "0px 0px -4%" },
    );
    document
      .querySelectorAll(
        ".portfolio-home [data-reveal], .studio-body .section-row, .stack-icons li, .project-grid article",
      )
      .forEach((el) => reveal.observe(el));
    return () => reveal.disconnect();
  }, []);
  return (
    <>
      <div className="intro-frame">
        <section className="motion-hero" aria-labelledby="identity">
          <Image
            src={asset("/figures/graphite.webp")}
            priority
            alt=""
            width={1600}
            height={950}
            className="wave-film"
          />
          <video
            className="wave-film"
            loop
            playsInline
            muted
            ref={film}
            preload="none"
            aria-hidden="true"
            onError={() => setFailed(true)}
          />
          <div className="hero-content">
            <div className="identity-line">
              <h1 id="identity" aria-label={profile.name}>
                {"Hardik".split("").map((letter, i) => (
                  <span
                    aria-hidden="true"
                    className={letter === "i" ? "identity-accent" : undefined}
                    key={letter}
                    style={{ animationDelay: 0.14 + i * 0.043 + "s" }}
                  >
                    {letter}
                  </span>
                ))}
              </h1>
              <p>
                Applied AI, data engineering <br />
                and analytics
              </p>
            </div>
            <div className="hero-facts">
              <a href={asset("/work/")}>
                <b>{projects}</b> projects
              </a>
              <a href="#projects">
                <b>{studies}</b> case studies
              </a>
              <a href="#experience">
                <b>{internships}</b> internships
              </a>
            </div>
            <p className="hero-lead">
              <strong>
                I’m Hardik Choudhary, a computer science student at Lovely Professional University.
              </strong>{" "}
              I build search tools and data pipelines with Python and SQL.{" "}
              <a href="#contact">{profile.availability.replace("early-career", "early‑career")}.</a>
            </p>
          </div>
          {!failed && (
            <button
              className="motion-switch enhance"
              type="button"
              onClick={() => setPaused(!paused)}
              aria-label={paused ? "Play background animation" : "Pause background animation"}
            >
              {paused ? (
                <Play size={16} fill="currentColor" />
              ) : (
                <Pause size={16} fill="currentColor" />
              )}
            </button>
          )}
        </section>
      </div>
      <ContactCard />
    </>
  );
}
