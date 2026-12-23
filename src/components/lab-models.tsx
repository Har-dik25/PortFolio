"use client";

import { useMemo, useState } from "react";
import travel from "@/content/travel.json";
import { trainTravel } from "@/lib/experiments";

export function LabModels() {
  const [fold, setFold] = useState(0);
  const [distance, setDistance] = useState(25);
  const [active, setActive] = useState(1);
  const { models, points, predict, trainingSize } = useMemo(
    () => trainTravel(travel, fold),
    [fold],
  );
  const estimates = predict(distance);
  const max =
    Math.ceil(Math.max(...points.map((p) => Math.max(p.minutes, p.estimates[active]))) / 20) * 20;
  return (
    <>
      <div className="two-panel">
        <div>
          <label className="field">
            Test split
            <select value={fold} onChange={(e) => setFold(Number(e.target.value))}>
              {[0, 1, 2, 3, 4].map((i) => (
                <option key={i} value={i}>
                  Split {i + 1} of 5
                </option>
              ))}
            </select>
          </label>
          <label className="slider">
            <span>Road distance</span>
            <output>{distance} km</output>
            <input
              type="range"
              min="6"
              max="128"
              value={distance}
              aria-label="Road distance"
              onChange={(e) => setDistance(+e.target.value)}
            />
          </label>
          <p className="small">Predicted minutes for this distance</p>
          <div className="models">
            {models.map((m, i) => (
              <button key={m.name} onClick={() => setActive(i)} aria-pressed={active === i}>
                <span>{m.name}</span>
                <b>{estimates[i].toFixed(1)} min</b>
              </button>
            ))}
          </div>
        </div>
        <div>
          <span className="kicker">{models[active].name}</span>
          <div className="reading-line" aria-live="polite">
            <span>
              Mean absolute error<b>{models[active].mae.toFixed(2)} min</b>
            </span>
            <span>
              Root mean square error<b>{models[active].rmse.toFixed(2)} min</b>
            </span>
          </div>
          <svg
            className="regression"
            viewBox="0 0 370 225"
            role="img"
            aria-label={
              "Predicted versus recorded minutes for " +
              points.length +
              " held-out examples using " +
              models[active].name
            }
          >
            {[0, 0.5, 1].map((p) => (
              <g key={p}>
                <path
                  d={"M40 " + (188 - p * 166) + "H350M" + (40 + p * 310) + " 22V188"}
                  stroke="var(--line)"
                />
                <text x="32" y={192 - p * 166} textAnchor="end">
                  {max * p}
                </text>
                <text x={40 + p * 310} y="205" textAnchor="middle">
                  {max * p}
                </text>
              </g>
            ))}
            <path d="M40 188L350 22" stroke="var(--muted)" strokeDasharray="4 5" />
            {points.map((p) => (
              <circle
                key={p.code}
                cx={40 + (p.minutes / max) * 310}
                cy={188 - (p.estimates[active] / max) * 166}
                r="3"
                fill="var(--blue)"
                opacity=".64"
              >
                <title>
                  {p.minutes.toFixed(1)} min recorded, {p.estimates[active].toFixed(1)} min
                  predicted
                </title>
              </circle>
            ))}
            <text x="40" y="13">
              Predicted (min)
            </text>
            <text x="195" y="221" textAnchor="middle">
              Recorded (min)
            </text>
          </svg>
          <p className="small">
            The dashed line marks a perfect prediction. Select another model to compare its errors.
          </p>
        </div>
      </div>
      <details className="method lab-pad">
        <summary>How the models are evaluated</summary>
        <p>
          Each split sets aside every fifth row at a different offset. The models fit the other{" "}
          {trainingSize} records. The baseline uses their mean, the line uses least squares and the
          last model averages the seven closest distances. Error is measured across all{" "}
          {points.length} held-out records.
        </p>
        <p>
          This portfolio experiment uses modelled travel data from the mapper. The relationship can
          reflect the data generator. These scores describe this dataset only.
        </p>
      </details>
    </>
  );
}
