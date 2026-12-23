"use client";

import { Share } from "./share";
import { useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";
import dataset from "@/content/districts.json";
import { districtRanks, defaults, weightNames } from "@/lib/experiments";

const original = districtRanks(dataset, defaults);
const start = new Map(original.map((d, i) => [d.code, i + 1]));
const options = dataset
  .map((d) => ({ code: +d[0], name: d[1] + " · " + d[2] }))
  .sort((a, b) => (a.name < b.name ? -1 : 1));
export function LabWeights({ search }: { search: string }) {
  const query = new URLSearchParams(search),
    initial = query.get("weights")?.split(",").map(Number),
    district = Number(query.get("district"));
  const [weights, setWeights] = useState(
    initial?.length === 5 && initial.every((n) => Number.isInteger(n) && n >= 0 && n <= 100)
      ? initial
      : defaults,
  );
  const [code, setCode] = useState(start.has(district) ? district : 21383);
  const impacts = useMemo(
    () =>
      weights.map((_, i) => {
        const adjusted = weights.map((v, j) => (i === j ? Math.min(100, v + 10) : v));
        return districtRanks(dataset, adjusted).findIndex((d) => d.code === code) + 1;
      }),
    [code, weights],
  );
  const ranked = useMemo(() => districtRanks(dataset, weights), [weights]);
  const total = weights.reduce((s, w) => s + w, 0);
  const index = ranked.findIndex((r) => r.code === code);
  const current = ranked[index];
  return (
    <div className="two-panel">
      <div>
        <div className="demo-bar">
          <span className="kicker">Relative weights</span>
          <button
            className="inline-control"
            onClick={() => {
              setCode(21383);
              setWeights(defaults);
            }}
          >
            <RotateCcw size={14} />
            Reset
          </button>
        </div>
        {weights.map((w, i) => (
          <label className="slider" key={i}>
            <span>{weightNames[i]}</span>
            <output>{total ? ((w / total) * 100).toFixed(1) + "%" : "—"}</output>
            <input
              type="range"
              min="0"
              max="100"
              aria-label={weightNames[i]}
              value={w}
              onChange={(e) => setWeights(weights.map((v, j) => (j === i ? +e.target.value : v)))}
            />
          </label>
        ))}
        <p className="small">
          The five weights rescale to 100%. The original mix is 30, 25, 20, 15 and 10.
        </p>
      </div>
      <div>
        <label className="field">
          Track a district
          <select value={code} onChange={(e) => setCode(+e.target.value)}>
            {options.map((o) => (
              <option key={o.code} value={o.code}>
                {o.name}
              </option>
            ))}
          </select>
        </label>
        <div aria-live="polite">
          {current ? (
            <div className="reading-line">
              <span>
                Rank{" "}
                <b>
                  {start.get(code)} → {index + 1}
                </b>
              </span>
              <span>
                Score <b>{current.score.toFixed(1)}</b>
              </span>
            </div>
          ) : (
            <p role="alert">Move at least one weight above zero.</p>
          )}
        </div>
        {current && (
          <>
            <p className="kicker">Largest gaps</p>
            <ol className="top-list">
              {ranked.slice(0, 5).map((d, i) => (
                <li key={d.code}>
                  <button onClick={() => setCode(d.code)} aria-pressed={code === d.code}>
                    <span>
                      {i + 1}. {d.name}
                    </span>
                    <b>{d.score.toFixed(1)}</b>
                  </button>
                </li>
              ))}
            </ol>
          </>
        )}
        {current && (
          <details className="sensitivity">
            <summary>How sensitive is this rank?</summary>
            <p className="small">
              Raise each slider by 10 points in isolation, up to 100. The other sliders stay fixed
              before rescaling. Compare {current.name} with its current rank of {index + 1}.
            </p>
            <ul>
              {impacts.map((rank, i) => (
                <li key={weightNames[i]}>
                  <span>{weightNames[i]}</span>
                  <b>
                    {index + 1} → {rank}
                  </b>
                </li>
              ))}
            </ul>
          </details>
        )}
        <Share
          label="Copy scenario link"
          target={"?lab=weights&district=" + code + "&weights=" + weights.join(",") + "#experiment"}
        />
        <p className="small">
          Select any row to track it. Rankings use unrounded scores, with ties resolved by district
          code.
        </p>
      </div>
    </div>
  );
}
