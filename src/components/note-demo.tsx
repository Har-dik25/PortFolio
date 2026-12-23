"use client";

import { useState } from "react";
import { FilePenLine, RotateCcw, Check } from "lucide-react";

const lines = [
  ["Clinician", "When did you first notice the headache?"],
  ["Patient", "I don’t remember the exact day. I wrote it down in my calendar on Tuesday."],
  ["Clinician", "So Tuesday was the day you recorded it?"],
  ["Patient", "Yes. I’ll bring the calendar next time."],
];
const fields = ["Subjective", "Objective", "Assessment", "Plan"];
const preset = [
  "First noticed on Tuesday.",
  "No observations recorded.",
  "No assessment documented.",
  "Patient will bring the calendar next time.",
];

export function NoteDemo() {
  const [draft, setDraft] = useState<string[] | null>(null);
  const [reviewed, setReviewed] = useState(false);
  const [hint, setHint] = useState(false);
  function reset() {
    setDraft(null);
    setReviewed(false);
    setHint(false);
  }
  const mismatch = draft?.[0].trim() === preset[0];
  return (
    <div className="draft-demo">
      <div className="transcript">
        <span className="kicker">Synthetic transcript</span>
        {lines.map(([speaker, line], i) => (
          <div key={i}>
            <strong>{speaker}</strong>
            <p>{i === 1 && hint ? <mark>{line}</mark> : line}</p>
          </div>
        ))}
        {draft && (
          <button className="text-link" aria-pressed={hint} onClick={() => setHint(!hint)}>
            {hint ? "Hide" : "Show"} review hint
          </button>
        )}
        {hint && (
          <p className="demo-hint">
            Tuesday was the date of the calendar entry. The speaker never confirmed when the symptom
            started.
          </p>
        )}
      </div>
      <div className="draft-panel">
        <div className="demo-bar">
          <span className="kicker">SOAP draft</span>
          {draft && (
            <button className="inline-control" onClick={reset}>
              <RotateCcw size={14} /> Reset
            </button>
          )}
        </div>
        {!draft ? (
          <div className="draft-start">
            <FilePenLine size={32} />
            <h3>Can you spot the date error?</h3>
            <p>
              Compare the four sections with the transcript and correct the deliberately misplaced
              date.
            </p>
            <button className="primary-action" onClick={() => setDraft(preset)}>
              Create sample draft
            </button>
          </div>
        ) : (
          <>
            {draft.map((value, i) => (
              <label key={fields[i]}>
                {fields[i]}
                <textarea
                  className={hint && mismatch && !i ? "review-flag" : undefined}
                  rows={2}
                  maxLength={400}
                  spellCheck={false}
                  autoComplete="off"
                  value={value}
                  onChange={(e) => {
                    setDraft(draft.map((text, j) => (j === i ? e.target.value : text)));
                    setReviewed(false);
                  }}
                />
              </label>
            ))}
            {hint && mismatch && (
              <p className="demo-hint">
                Check the highlighted date in Subjective against the patient’s second sentence.
              </p>
            )}
            <div role="status">
              {reviewed ? (
                <p className="reviewed">
                  <Check size={16} /> Marked as reviewed in this session
                </p>
              ) : (
                <button className="primary-action" onClick={() => setReviewed(true)}>
                  Mark as reviewed
                </button>
              )}
            </div>
          </>
        )}
        <p className="demo-hint">
          Practice only. Use fictional details and keep personal information out of this example.
        </p>
      </div>
    </div>
  );
}
