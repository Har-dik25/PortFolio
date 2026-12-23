"use client";

import { useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import { cases, termsFor, searchCases } from "@/content/cases";

function Highlight({ text, terms }: { text: string; terms: string[] }) {
  if (!terms.length) return text;
  // Terms are normalized to letters and numbers before constructing the pattern.
  const regex = new RegExp("(" + terms.join("|") + ")", "ig");
  return text.split(regex).map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part));
}

export function LegalSearch({ source }: { source: string }) {
  const [query, setQuery] = useState("basic structure");
  const terms = termsFor(query);
  const results = searchCases(query);
  return (
    <div className="search-demo">
      <div className="demo-inputs">
        <label className="query-box">
          <Search size={20} />
          <input
            type="search"
            aria-label="Search guest case summaries"
            placeholder="Case name, year or words"
            maxLength={100}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <div className="suggestions">
          {["Basic structure", "Article 368", "Electronic evidence", "1978"].map((q) => (
            <button
              key={q}
              aria-pressed={query.toLowerCase() === q.toLowerCase()}
              onClick={() => setQuery(q)}
            >
              {q}
            </button>
          ))}
          <button onClick={() => setQuery("")}>Show all</button>
        </div>
        <p className="demo-hint">
          Keyword search over {cases.length} guest examples. The full hybrid search runs in the
          original project. These summaries are for demonstration only.
        </p>
      </div>
      <div className="case-results">
        <span className="kicker" role="status">
          {results.length} matching {results.length === 1 ? "case" : "cases"}
        </span>
        {results.map((r) => (
          <article key={r.title}>
            <h3>
              <Highlight text={r.title} terms={terms} />
            </h3>
            <p>
              <Highlight text={r.text} terms={terms} />
            </p>
            <a href={source + "#L" + r.line} className="text-link">
              View guest source <ArrowUpRight />
            </a>
          </article>
        ))}
        {!results.length && (
          <p>No matching summaries. Try a shorter phrase or choose “Show all”.</p>
        )}
      </div>
    </div>
  );
}
