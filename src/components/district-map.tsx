"use client";

import { useState, useSyncExternalStore } from "react";
import { RotateCcw } from "lucide-react";
import dataset from "@/content/districts.json";

const metrics = ["Overall", "Staffing", "Infrastructure"];
const colors = ["#b1d9c9", "#66b49d", "#258370", "#064a43"];
const rows = dataset
  .map(([code, name, state, lat, lon, overall, staff, infra]) => ({
    code: Number(code),
    name: String(name),
    state: String(state),
    x: +((Number(lon) - 66) * 11.3).toFixed(2),
    y: +((38 - Number(lat)) * 11.3).toFixed(2),
    scores: [Number(overall), Number(staff), Number(infra)],
  }))
  .sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : a.code - b.code));
const choices = rows.map((d) => (
  <option key={d.code} value={d.code}>
    {d.name} · {d.state}
  </option>
));
const byCode = (code: number) => rows.find((r) => r.code === code);
const subscribe = (onChange: () => void) => {
  window.addEventListener("popstate", onChange);
  return () => window.removeEventListener("popstate", onChange);
};
export function DistrictMap() {
  const search = useSyncExternalStore(
    subscribe,
    () => window.location.search,
    () => "",
  );
  const code = Number(new URLSearchParams(search).get("district"));
  return <Comparison key={code} start={byCode(code)?.code ?? 21383} />;
}

function Comparison({ start }: { start: number }) {
  const [ids, setIds] = useState([start, start === 9154 ? 21383 : 9154]);
  const [side, setSide] = useState(0);
  const [metric, setMetric] = useState(0);
  const [hover, setHover] = useState<number>();
  const pair = ids.map((id) => byCode(id)!);
  const point = byCode(hover ?? ids[side])!;
  const close = Math.hypot(pair[0].x - pair[1].x, pair[0].y - pair[1].y) < 22;
  function choose(code: number, index: number) {
    setIds((previous) =>
      previous[1 - index] === code
        ? [previous[1], previous[0]]
        : previous.map((id, i) => (i === index ? code : id)),
    );
    setSide(1 - index);
    setHover(undefined);
  }
  function reset() {
    setIds([21383, 9154]);
    setSide(0);
    setMetric(0);
    setHover(undefined);
  }
  return (
    <div className="atlas">
      <div className="map-view">
        <div className="metric-switch" role="group" aria-label="Map layer">
          {metrics.map((label, i) => (
            <button key={label} aria-pressed={metric === i} onClick={() => setMetric(i)}>
              {label}
            </button>
          ))}
        </div>
        <svg
          className="dot-map"
          viewBox="0 0 400 378"
          role="img"
          aria-label={
            "Modelled " +
            metrics[metric].toLowerCase() +
            " gap scores in India. Use the two district lists to select the same points with a keyboard."
          }
          onPointerLeave={() => setHover(undefined)}
        >
          {rows.map((d) => {
            const s = d.scores[metric];
            return (
              <circle
                key={d.code}
                cx={d.x}
                cy={d.y}
                r={hover === d.code ? 5 : 3.4}
                fill={colors[s < 30 ? 0 : s < 50 ? 1 : s < 70 ? 2 : 3]}
                onPointerEnter={() => setHover(d.code)}
                onClick={() => choose(d.code, side)}
              />
            );
          })}
          {pair.map((d, i) => (
            <g key={d.code} pointerEvents="none" transform={"translate(" + d.x + " " + d.y + ")"}>
              {close && <path d={i ? "M0 0v16" : "M0 0v-16"} stroke="#244365" strokeWidth="1.5" />}
              <g transform={close ? (i ? "translate(0 16)" : "translate(0 -16)") : undefined}>
                <circle r={10} fill={i ? "#96401f" : "#174bb5"} stroke="white" strokeWidth={2} />
                <text textAnchor="middle" y={4} fontWeight="bold" fontSize={11} fill="white">
                  {i ? "B" : "A"}
                </text>
              </g>
            </g>
          ))}
        </svg>
        <div className="map-key">
          <span>
            {point.name} · {point.scores[metric].toFixed(1)}
          </span>
          <span>
            Low{" "}
            {colors.map((c) => (
              <i key={c} style={{ backgroundColor: c }} />
            ))}{" "}
            High
          </span>
        </div>
      </div>
      <div className="compare-panel">
        <div className="demo-bar">
          <span className="kicker">District comparison</span>
          <button className="inline-control" onClick={reset}>
            <RotateCcw size={14} /> Reset
          </button>
        </div>
        {pair.map((district, i) => (
          <div key={i} className="district-picker">
            <button
              aria-label={"Select district " + (i ? "B" : "A") + " on map"}
              aria-pressed={side === i}
              onClick={() => setSide(i)}
              className={"series series-" + i}
            >
              {i ? "B" : "A"}
            </button>
            <select
              value={district.code}
              onChange={(e) => choose(+e.target.value, i)}
              aria-label={"District " + (i ? "B" : "A")}
            >
              {choices}
            </select>
          </div>
        ))}
        <p className="demo-hint">
          Select a dot to change district {side ? "B" : "A"}, or choose a name above.
        </p>
        <div className="score-list" aria-live="polite">
          {metrics.map((label, k) => (
            <div className="score" key={label}>
              <div>{label} gap</div>
              {pair.map((district, i) => (
                <div key={i} className={"score-row series-" + i}>
                  <span aria-hidden="true">{i ? "B" : "A"}</span>
                  <span className="sr-only">{district.name}</span>
                  <span className="bar">
                    <i style={{ width: district.scores[k] + "%" }} />
                  </span>
                  <b>{district.scores[k].toFixed(1)}</b>
                </div>
              ))}
            </div>
          ))}
        </div>
        <p className="demo-hint">Scale of 0–100. Higher scores mean larger gaps.</p>
      </div>
    </div>
  );
}
