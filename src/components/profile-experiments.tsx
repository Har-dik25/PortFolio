"use client";
import { useState } from "react";
import experiments from "@/content/experiments.json";
const { weeks, freq, margin, attendance } = experiments;
const number = (n: number) => n.toLocaleString("en-US");
const signed = (n: number) =>
  Math.abs(n) < 0.05 ? "0.0" : (n > 0 ? "+" : "−") + Math.abs(n).toFixed(1);
const percent = (n: number, d: number) => ((100 * n) / d).toFixed(2) + "%";

export function FeeExperiment() {
  const [active, setActive] = useState(0);
  const [free, paid, diff, low, high] = weeks[active];
  const projectY = (value: number) => 185 - value * 4300;
  return (
    <>
      <h2>Did free delivery pay for itself?</h2>
      <p>
        In the India AI Open case, 42,000 users were assigned free overnight delivery or the
        standard ₹25 fee. Over eight weeks the free delivery group ordered more often, but generated
        a lower contribution margin.
      </p>
      <div className="score-strip">
        <div>
          Orders per user<strong>+{((100 * freq[2]) / freq[1]).toFixed(1)}%</strong>
        </div>
        <div>
          Night contribution per user<strong>−₹{Math.abs(margin[2]).toFixed(2)}</strong>
        </div>
        <div>
          Experiment length<strong>8 weeks</strong>
        </div>
      </div>
      <h3>Extra night orders per 1,000 assigned users</h3>
      <p className="profile-caption">
        Free delivery minus the ₹25 group. The vertical ranges show 95% confidence intervals.
      </p>
      <svg
        className="fee-graph"
        viewBox="0 0 600 251"
        aria-label="Estimated additional orders fall from 29 per thousand in week one to approximately zero in week eight."
        role="img"
      >
        {[0, 10, 20, 30].map((v) => (
          <g key={v}>
            <path
              d={"M48 " + projectY(v / 1000) + "H590"}
              stroke={v ? "var(--line)" : "var(--muted)"}
            />
            <text
              x={30}
              y={projectY(v / 1000) + 6}
              textAnchor="end"
              fill="var(--muted)"
              fontSize={18}
            >
              {v}
            </text>
          </g>
        ))}
        <polyline
          points={weeks.map((w, i) => [78 + 68 * i, projectY(w[2])].join(",")).join(" ")}
          stroke="var(--blue)"
          strokeWidth="3"
          fill="none"
        />
        {weeks.map((w, i) => (
          <g
            key={i}
            transform={"translate(" + (78 + i * 68) + " 0)"}
            onClick={() => setActive(i)}
            style={{ cursor: "pointer" }}
          >
            <rect
              x={-31}
              width={62}
              y={6}
              height={216}
              fill="var(--blue)"
              fillOpacity={active === i ? 0.08 : 0}
              rx={9}
            />
            <path
              d={"M0 " + projectY(w[3]) + "V" + projectY(w[4])}
              stroke="var(--blue)"
              opacity=".3"
              strokeWidth="13"
              strokeLinecap="round"
            />
            <circle
              r={active === i ? 10 : 6}
              cy={projectY(w[2])}
              fill="var(--blue)"
              stroke="var(--panel)"
              strokeWidth="2"
            />
            <text x={0} y={243} textAnchor="middle" fontSize={19} fill="var(--muted)">
              W{i + 1}
            </text>
          </g>
        ))}
      </svg>
      <div className="week-switch" role="group" aria-label="Select a week">
        {weeks.map((_, i) => (
          <button
            key={i}
            aria-label={"Week " + (i + 1)}
            aria-pressed={active === i}
            onClick={() => setActive(i)}
          >
            W{i + 1}
          </button>
        ))}
      </div>
      <div className="profile-summary" aria-live="polite">
        <strong>
          Week {active + 1} ·{" "}
          {Math.abs(diff * 1000) < 0.05
            ? "Almost no difference"
            : signed(diff * 1000) + " extra orders per 1,000"}
        </strong>
        <p>
          Per 1,000 users, the free group placed {(free * 1000).toFixed(2)} orders and the paid
          group placed {(paid * 1000).toFixed(2)}. The interval runs from {signed(low * 1000)} to{" "}
          {signed(high * 1000)}.{" "}
          {low <= 0 && high >= 0
            ? "The interval includes zero, so this week alone is inconclusive."
            : "The estimate and its interval are both above zero."}
        </p>
      </div>
      <details>
        <summary>Check the eight-week averages</summary>
        <table>
          <thead>
            <tr>
              <th>Per user</th>
              <th>Free</th>
              <th>₹25 fee</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th>Orders</th>
              <td>{freq[0].toFixed(4)}</td>
              <td>{freq[1].toFixed(4)}</td>
            </tr>
            <tr>
              <th>Margin</th>
              <td>−₹{Math.abs(margin[0]).toFixed(2)}</td>
              <td>−₹{Math.abs(margin[1]).toFixed(2)}</td>
            </tr>
          </tbody>
        </table>
        <p>
          Both averages include customers with zero orders. The displayed values are rounded after
          computing differences.
        </p>
      </details>
    </>
  );
}
export function AttendanceExperiment() {
  const [mode, select] = useState(0);
  const { tp, fn, fp, tn } = attendance;
  const views = [
    {
      label: "Recall",
      all: tp + fn,
      other: fn,
      explanation: "Of the appointments that were missed, how many did the model flag?",
      otherLabel: "Missed and unflagged",
    },
    {
      label: "Precision",
      all: tp + fp,
      other: fp,
      explanation: "Of the appointments that were flagged, how many were missed?",
      otherLabel: "Attended despite flag",
    },
  ];
  const v = views[mode];
  return (
    <>
      <h2>What does 82% recall mean?</h2>
      <p>
        The test set covers {number(tp + fn + fp + tn)} historical appointments in Vitória, Brazil.
        Switch between recall and precision to see why the same predictions tell two different
        stories.
      </p>
      <div className="switch-metric" role="group" aria-label="Evaluation metric">
        {views.map((item, i) => (
          <button key={item.label} aria-pressed={i === mode} onClick={() => select(i)}>
            {item.label}
          </button>
        ))}
      </div>
      <div className="metric-readout" aria-live="polite">
        <strong>{percent(tp, v.all)}</strong>
        <p>{v.explanation}</p>
        <div className="ratio" aria-hidden="true">
          <span style={{ width: percent(tp, v.all) }} />
        </div>
        <div className="ratio-labels">
          <span>Flagged and missed · {number(tp)}</span>
          <span>
            {v.otherLabel} · {number(v.other)}
          </span>
        </div>
        <p>
          {number(tp)} ÷ {number(v.all)} = {percent(tp, v.all)}.{" "}
          {mode
            ? "More than seven in ten flags were for appointments that people attended."
            : "The remaining 556 missed appointments did not receive a flag."}
        </p>
      </div>
      <table className="outcomes">
        <caption>Reported test counts at the 0.210 threshold</caption>
        <thead>
          <tr>
            <th>Outcome</th>
            <th>Flagged</th>
            <th>Unflagged</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th>Missed</th>
            <td className="hit">{number(tp)}</td>
            <td className={mode === 0 ? "part" : ""}>{number(fn)}</td>
          </tr>
          <tr>
            <th>Attended</th>
            <td className={mode === 1 ? "part" : ""}>{number(fp)}</td>
            <td>{number(tn)}</td>
          </tr>
        </tbody>
      </table>
      <p className="profile-caption">
        The highlighted cells form the denominator. These calculations use published aggregate
        counts from June 2016. Performance in India remains unknown.
      </p>
    </>
  );
}
