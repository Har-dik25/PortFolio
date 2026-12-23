"use client";

import { useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import { cases } from "@/content/cases";
import { queries } from "@/lib/case-tests";
import { retrieve } from "@/lib/experiments";

const checks = queries.map(([q, line]) => {
  const r = retrieve(cases, q);
  return { q, line, top: [r.lexical, r.semantic, r.hybrid].map((list) => list[0]?.line ?? null) };
});
export function LabSearch({ source }: { source: string }) {
  const [query, setQuery] = useState("digital proof");
  const result = retrieve(cases, query);
  const columns = [
    { name: "Keyword", method: "BM25", items: result.lexical, score: "bm" },
    { name: "Semantic", method: "Cosine similarity", items: result.semantic, score: "cos" },
    { name: "Hybrid", method: "Rank fusion", items: result.hybrid, score: "fusion" },
  ] as const;
  return (
    <div className="lab-pad">
      <label className="query-box">
        <Search size={19} />
        <input
          aria-label="Compare search modes"
          type="search"
          value={query}
          maxLength={110}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Type a phrase or case name"
        />
      </label>
      <div className="suggestions">
        {["digital proof", "Article 368", "basic structure", "fair trial"].map((s) => (
          <button key={s} onClick={() => setQuery(s)} aria-pressed={s === query}>
            {s}
          </button>
        ))}
      </div>
      <div className="rank-columns" aria-live="polite">
        {columns.map((c) => (
          <section key={c.name}>
            <h3>{c.name}</h3>
            <p className="small">{c.method}</p>
            {c.items.slice(0, 3).map((r, i) => (
              <details key={r.line} open={i === 0}>
                <summary>
                  <span>
                    {i + 1}. {r.title}
                  </span>
                  <b>{r[c.score].toFixed(c.score === "fusion" ? 4 : 2)}</b>
                </summary>
                <p>{r.text}</p>
                <a className="text-link" href={source + "#L" + r.line}>
                  Source <ArrowUpRight />
                </a>
              </details>
            ))}
            {!c.items.length && (
              <p className="empty-rank">
                {query.trim() ? "No match in these excerpts." : "Enter a query above."}
              </p>
            )}
          </section>
        ))}
      </div>
      <details className="method">
        <summary>Inspect nine retrieval checks</summary>
        <p>
          Each hand-picked query has one expected source line or an empty result. Select a query to
          replay it. Scores count matching first results on this small guest sample.
        </p>
        <div className="score-strip">
          {columns.map((c, i) => (
            <div key={c.name}>
              {c.name}
              <strong>
                {checks.filter((r) => r.top[i] === r.line).length} / {checks.length}
              </strong>
            </div>
          ))}
        </div>
        {checks.map((r) => (
          <button className="check-line" key={r.q} onClick={() => setQuery(r.q)}>
            <span>{r.q}</span>
            <small>
              Expected {r.line ?? "none"} · Returned {r.top.map((l) => l ?? "none").join(" / ")}
            </small>
          </button>
        ))}
      </details>
      <details className="method">
        <summary>How the three rankings work</summary>
        <p>
          BM25 scores shared words. The semantic example maps related words such as “digital” and
          “electronic” to the same hand-built concept and compares the vectors by cosine similarity.
          Hybrid search adds 1 / (60 + rank) for each list a passage appears in. Compare result
          order, since the scores use different scales.
        </p>
        <p>
          Only the top three matches appear in each column. This small teaching example uses a
          limited vocabulary. The full project uses a separate embedding model and reranker.
        </p>
      </details>
    </div>
  );
}
