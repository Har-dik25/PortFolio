"use client";
import { FeeExperiment, AttendanceExperiment } from "./profile-experiments";
import { useState } from "react";
import records from "@/content/sunlight.json";
import samples from "@/content/ocr.json";
import { solarDay, tokenWeights } from "@/lib/case-tests";
const format = (value: number) => Math.round(value).toLocaleString("en-US");
function Solar() {
  const [day, date] = useState(6),
    [days, setDays] = useState(1),
    [hour, inspect] = useState(7);
  const { points, mae, worst } = solarDay(records, day, days);
  const current = points[hour];
  const max = 2500000;
  return (
    <>
      <h2>Can yesterday predict today?</h2>
      <p>
        Compare 24 hourly values from the north region’s ERA5 file with a forecast made only from
        earlier days. Values are the source’s surface solar radiation field (ssrd), in raw file
        units. The curve shows a weather input to the power model.
      </p>
      <div className="lab-options">
        <label>
          Day in January 2023
          <select value={day} onChange={(e) => date(+e.target.value)}>
            {[1, 2, 3, 4, 5, 6].map((d) => (
              <option value={d} key={d}>
                January {d + 1}
              </option>
            ))}
          </select>
        </label>
        <label>
          Forecast
          <select value={days} onChange={(e) => setDays(+e.target.value)}>
            <option value={1}>Previous day</option>
            <option value={6}>Mean of all prior days</option>
          </select>
        </label>
      </div>
      <div className="solar-legend">
        <span>Actual input</span>
        <span>Forecast</span>
      </div>
      <svg
        className="solar"
        viewBox="0 0 640 223"
        role="img"
        aria-label="Actual and forecast hourly solar radiation. Use the inspection control below to read each value."
      >
        {[0, 1, 2, 3, 4, 5].map((tick) => (
          <g key={tick}>
            <path d={"M62 " + (190 - 35 * tick) + "h558"} stroke="var(--line)" />
            <text x={50} y={196 - 35 * tick} fontSize="17" textAnchor="end" fill="var(--muted)">
              {tick ? tick / 2 + "M" : "0"}
            </text>
          </g>
        ))}
        {(["actual", "predicted"] as const).map((key, i) => (
          <polyline
            key={key}
            points={points
              .map((p, h) => [62 + (h * 558) / 23, 190 - (175 * p[key]) / max].join(","))
              .join(" ")}
            strokeWidth={3}
            stroke={i ? "var(--secondary)" : "var(--blue)"}
            strokeDasharray={i ? "7 5" : undefined}
            fill="none"
          />
        ))}
        <path d={"M" + (62 + (hour * 558) / 23) + " 8v186"} stroke="var(--muted)" />
        {[0, 6, 12, 18, 23].map((h) => (
          <text
            key={h}
            x={62 + (h * 558) / 23}
            y={220}
            textAnchor="middle"
            fontSize="18"
            fill="var(--muted)"
          >
            {h}
          </text>
        ))}
      </svg>
      <label className="inspect-hour">
        Inspect hour {hour}
        <input
          type="range"
          min={0}
          max={23}
          value={hour}
          onChange={(e) => inspect(+e.target.value)}
        />
      </label>
      <div className="score-strip" aria-live="polite">
        {[
          ["Actual", current.actual],
          ["Forecast", current.predicted],
          ["Daily MAE", mae],
        ].map(([k, n]) => (
          <div key={k}>
            {k}
            <strong>{format(+n)}</strong>
          </div>
        ))}
      </div>
      <button className="text-link" onClick={() => inspect(worst.hour)}>
        Inspect largest error at {worst.hour}:00
      </button>
      <details>
        <summary>View the 24 hourly pairs</summary>
        <p>
          The source records −2 at hour 15 on January 5 and 7. Both values are preserved in the
          calculations as data quality flags. They do not represent negative sunlight.
        </p>
        <table>
          <thead>
            <tr>
              <th>Hour</th>
              <th>Actual</th>
              <th>Forecast</th>
            </tr>
          </thead>
          <tbody>
            {points.map((p) => (
              <tr key={p.hour}>
                <th>{p.hour}</th>
                <td>{format(p.actual)}</td>
                <td>{format(p.predicted)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </>
  );
}
function Truth() {
  const [strength, setStrength] = useState(2);
  const words = ["Local", "team", "wins", "final"],
    values = [0.3, 0.5, strength, 0.7];
  const weights = tokenWeights(values);
  return (
    <>
      <h2>What does attention change?</h2>
      <p>
        Compare two ways to pool the four words of a sample headline. Each word gets one
        illustrative number. Move the value for “wins” and see how much each word contributes to the
        pooled result.
      </p>
      <label className="inspect-hour">
        Value for “wins” · {strength.toFixed(1)}
        <input
          min="0"
          max="3"
          step=".1"
          type="range"
          value={strength}
          onChange={(e) => setStrength(+e.target.value)}
        />
      </label>
      <table className="attention-grid">
        <thead>
          <tr>
            <th>Token</th>
            <th>Mean</th>
            <th>Attention</th>
          </tr>
        </thead>
        <tbody>
          {words.map((w, i) => (
            <tr key={w}>
              <th>{w}</th>
              <td>
                <meter min={0} max={1} value={0.25} aria-label={w + " mean"} />
                25%
              </td>
              <td>
                <meter min={0} max={1} value={weights[i]} aria-label={w + " attention"} />
                {(weights[i] * 100).toFixed(1)}%
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p aria-live="polite">
        Pooled value with a simple mean{" "}
        <strong>{(values.reduce((a, b) => a + b) / 4).toFixed(2)}</strong> · With attention{" "}
        <strong>{values.reduce((sum, n, i) => sum + n * weights[i], 0).toFixed(2)}</strong>
      </p>
      <details>
        <summary>How the calculation works</summary>
        <p>
          Multiply each pair of scalar values. Apply softmax along each row and average the
          resulting rows. This example uses identity projections in one dimension. The trained model
          would use learned projections of hidden states. No news verdict or accuracy estimate is
          produced here.
        </p>
      </details>
    </>
  );
}
function OCR() {
  const [doc, select] = useState(0),
    [run, choose] = useState(1);
  const sample = samples[doc],
    { threshold, text } = sample.runs[run];
  const json = JSON.stringify({ image_name: sample.name + ".png", extracted_text: text }, null, 2);
  return (
    <>
      <h2>Which lines survive?</h2>
      <p>
        Replay six offline OCR runs on synthetic receipts. The source lines get progressively
        lighter. Compare the extracted text with the sample as you change the cutoff.
      </p>
      <div className="lab-options">
        <label>
          Sample document
          <select value={doc} onChange={(e) => select(+e.target.value)}>
            {samples.map((s, i) => (
              <option key={s.name} value={i}>
                {s.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Threshold
          <select value={run} onChange={(e) => choose(+e.target.value)}>
            {sample.runs.map((r, i) => (
              <option key={r.threshold} value={i}>
                {r.threshold}
                {i === 1 ? " · project default" : ""}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="receipt-pair">
        <div>
          <span className="kicker">Original sample</span>
          <svg role="img" aria-label={sample.lines.join(", ")} viewBox="0 0 640 270">
            {sample.lines.map((line, i) => (
              <text
                x="40"
                y={64 + i * 81}
                fontSize="42"
                fontFamily="Arial"
                fill={["#161616", "#808080", "#ababab"][i]}
                key={line}
              >
                {line}
              </text>
            ))}
          </svg>
        </div>
        <div aria-live="polite">
          <span className="kicker">Extracted lines · {text.split("\n").length} / 3</span>
          <pre>{text}</pre>
        </div>
      </div>
      <details>
        <summary>Inspect JSON output</summary>
        <pre>{json}</pre>
      </details>
      <a
        className="text-link"
        download={"ocr-" + doc + "-" + threshold + ".json"}
        href={"data:application/json;charset=utf-8," + encodeURIComponent(json)}
      >
        Download extracted JSON ↓
      </a>
    </>
  );
}
export function CaseLab({ slug }: { slug: string }) {
  return (
    <section className="research-box" id="demo">
      {slug === "zippto-night-owl" ? (
        <FeeExperiment />
      ) : slug === "appointment-attendance" ? (
        <AttendanceExperiment />
      ) : slug === "solar-forecasting" ? (
        <Solar />
      ) : slug === "ocr-studio" ? (
        <OCR />
      ) : (
        <Truth />
      )}
    </section>
  );
}
