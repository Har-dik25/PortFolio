"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Minus, Plus, RotateCcw, RotateCw, Undo2, ChevronLeft, ChevronRight } from "lucide-react";
import {
  landscape,
  rankingBars,
  project,
  makeRenderer,
  type Camera,
  type Point,
} from "@/lib/scene";
import dataset from "@/content/districts.json";
import { retrieve } from "@/lib/experiments";
import { cases } from "@/content/cases";
import Link from "next/link";
import { labPath } from "@/content/labs";

const initial = { angle: Math.PI / 4, pitch: 0.48, zoom: 1 };
const views = ["Healthcare gaps", "Travel & vacancies", "Case retrieval"];
const featured = [21383, 23439, 9154].map((id) => dataset.find((r) => r[0] === id)!);
const queries = ["basic structure", "digital proof", "article 368"];
const clamp = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));
function sceneFor(view: number, query: string) {
  if (view === 2) {
    const results = retrieve(cases, query);
    const lists = [results.lexical, results.semantic, results.hybrid];
    const values = lists.map((list) =>
      cases.map((c) => {
        const i = list.findIndex((r) => r.line === c.line);
        return i === -1 ? 0 : 1 / (i + 1);
      }),
    );
    return {
      faces: rankingBars(values),
      markers: cases.map((c, j) => ({
        name: c.title,
        point: [(j + 0.5) / 6, 2.5 / 3, Math.max(0.012, values[2][j] * 0.76)] as Point,
        detail: values
          .map(
            (v, i) =>
              ["Keyword", "Semantic", "Hybrid"][i] +
              " " +
              (v[j] ? "#" + Math.round(1 / v[j]) : "—"),
          )
          .join(" · "),
      })),
    };
  }
  const [x, z] = view ? [10, 11] : [7, 6];
  const terrain = landscape(dataset, x, z);
  return {
    faces: terrain.faces,
    markers: featured.map((row) => ({
      name: String(row[1]),
      point: terrain.point(+row[x] / 100, +row[z] / 100),
      detail:
        (view ? "Travel " : "Infrastructure ") +
        row[x] +
        " · " +
        (view ? "Vacancies " : "Staffing ") +
        row[z],
    })),
  };
}

export default function DataViewer() {
  const [camera, setCamera] = useState(initial),
    [view, setView] = useState(0),
    [query, setQuery] = useState(queries[0]),
    [selected, setSelected] = useState(0);
  const [failed, setFailed] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const draw = useRef<ReturnType<typeof makeRenderer> | null>(null);
  const drag = useRef<{ x: number; y: number; start: Camera } | null>(null);
  const animation = useRef(0);
  const scene = useMemo(() => sceneFor(view, query), [view, query]);
  const marker = scene.markers[selected];
  useEffect(() => {
    const el = canvas.current!;
    const fail = () => setFailed(true);
    el.addEventListener("webglcontextlost", fail);
    try {
      draw.current = makeRenderer(el);
    } catch {
      fail();
    }
    return () => {
      el.removeEventListener("webglcontextlost", fail);
      draw.current?.dispose();
      cancelAnimationFrame(animation.current);
    };
  }, []);
  useEffect(() => {
    draw.current?.draw(scene.faces, camera);
  }, [scene, camera]);
  function move(angle = 0, zoom = 0, pitch = 0, reset = false) {
    cancelAnimationFrame(animation.current);
    const target = reset
      ? initial
      : {
          angle: camera.angle + angle,
          zoom: clamp(camera.zoom + zoom, 0.7, 1.6),
          pitch: clamp(camera.pitch + pitch, 0.23, 0.78),
        };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCamera(target);
      return;
    }
    const start = performance.now();
    function tick(now: number) {
      const f = 1 - (1 - clamp((now - start) / 230, 0, 1)) ** 3;
      setCamera({
        angle: camera.angle + (target.angle - camera.angle) * f,
        zoom: camera.zoom + (target.zoom - camera.zoom) * f,
        pitch: camera.pitch + (target.pitch - camera.pitch) * f,
      });
      if (f < 1) animation.current = requestAnimationFrame(tick);
    }
    animation.current = requestAnimationFrame(tick);
  }
  return (
    <>
      <div className="view-options">
        {views.map((name, i) => (
          <button
            key={name}
            aria-pressed={view === i}
            onClick={() => {
              setView(i);
              setSelected(0);
              move(0, 0, 0, true);
            }}
          >
            {name}
          </button>
        ))}
      </div>
      {view === 2 && (
        <label className="scene-query">
          Query{" "}
          <select
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              const best = retrieve(cases, e.target.value).hybrid[0];
              setSelected(
                Math.max(
                  0,
                  cases.findIndex((c) => c.line === best?.line),
                ),
              );
            }}
          >
            {queries.map((q) => (
              <option key={q}>{q}</option>
            ))}
          </select>
        </label>
      )}
      {!failed ? (
        <div className="scene">
          <canvas
            ref={canvas}
            width="1440"
            height="816"
            tabIndex={0}
            role="img"
            aria-label={
              views[view] + ". Drag or use arrow keys to rotate. Use plus and minus to zoom."
            }
            onKeyDown={(e) => {
              const keys: Record<string, () => void> = {
                ArrowRight: () => move(0.28),
                ArrowLeft: () => move(-0.28),
                ArrowUp: () => move(0, 0, 0.08),
                ArrowDown: () => move(0, 0, -0.08),
                "+": () => move(0, 0.12),
                "=": () => move(0, 0.12),
                "-": () => move(0, -0.12),
                Home: () => move(0, 0, 0, true),
              };
              if (Object.hasOwn(keys, e.key)) {
                e.preventDefault();
                keys[e.key]();
              }
            }}
            onPointerDown={(e) => {
              cancelAnimationFrame(animation.current);
              e.currentTarget.setPointerCapture(e.pointerId);
              drag.current = { x: e.clientX, y: e.clientY, start: camera };
            }}
            onPointerMove={(e) => {
              const d = drag.current;
              if (!d) return;
              setCamera({
                ...d.start,
                angle: d.start.angle + (e.clientX - d.x) * 0.009,
                pitch: clamp(d.start.pitch + (e.clientY - d.y) * 0.003, 0.23, 0.78),
              });
            }}
            onLostPointerCapture={() => (drag.current = null)}
          />
          {scene.markers.map((m, i) => {
            const [x, y] = project(m.point, camera);
            return (
              <button
                aria-label={"Inspect " + m.name}
                key={m.name}
                onClick={() => setSelected(i)}
                className="plot-pin"
                style={{ left: x / 9 + "%", top: y / 5.1 + "%" }}
                aria-pressed={selected === i}
              >
                <span className="pin-core" />
                {selected === i && (view !== 2 || (x > 145 && x < 755 && y > 130)) && (
                  <span className="pin-name">{m.name.split(" (")[0]}</span>
                )}
              </button>
            );
          })}
        </div>
      ) : (
        <p>Graphics unavailable. Use the data controls below to inspect each value.</p>
      )}
      <div className="camera">
        <span>Drag to rotate</span>
        <button aria-label="Rotate left" onClick={() => move(-0.4)}>
          <RotateCcw />
        </button>
        <button aria-label="Rotate right" onClick={() => move(0.4)}>
          <RotateCw />
        </button>
        <button aria-label="Zoom out" onClick={() => move(0, -0.15)}>
          <Minus />
        </button>
        <button aria-label="Zoom in" onClick={() => move(0, 0.15)}>
          <Plus />
        </button>
        <button onClick={() => move(0, 0, 0, true)}>
          <Undo2 />
          Reset
        </button>
      </div>
      <div className="inspection">
        <button
          aria-label="Previous point"
          onClick={() => setSelected((selected + scene.markers.length - 1) % scene.markers.length)}
        >
          <ChevronLeft />
        </button>
        <div aria-live="polite">
          <strong>{marker.name}</strong>
          <p>{marker.detail}</p>
        </div>
        <button
          aria-label="Next point"
          onClick={() => setSelected((selected + 1) % scene.markers.length)}
        >
          <ChevronRight />
        </button>
      </div>
      <p className="small">
        {view === 2
          ? "Six case excerpts, one per column. Blue bars show keyword rank, green semantic and violet hybrid. Taller bars rank higher. A flat tile indicates no match."
          : "Height shows how often the two scores occur together in the 640 modelled district records. Higher scores indicate wider gaps."}{" "}
        <Link className="text-link" href={labPath(view === 2 ? "search" : "weights")}>
          Open experiment →
        </Link>
      </p>
    </>
  );
}
