type Pipeline = {
  paths: string[];
  tradeoffs: string[];
  examples: { label: string; trace: string[] }[];
};
export const pipelines: Record<string, Pipeline> = {
  "rural-healthcare": {
    paths: [
      "scripts/extraction/generate_all_datasets.py",
      "scripts/computation/build_sql_pipeline.py",
      "scripts/computation/build_sql_pipeline.py",
      "streamlit_app/app.py",
    ],
    tradeoffs: [
      "Modelled inputs make the example reproducible. Estimates still need checks against dated records.",
      "A shared district identifier keeps joins predictable. A missing code can drop a record.",
      "Common weights make comparison easy. A composite index can conceal an extreme component.",
      "A national overview helps narrow the search. Inspect each component before interpreting the rank.",
    ],
    examples: [
      {
        label: "Dhenkanal",
        trace: [
          "Odisha · District 21383",
          "Doctor gap 95.6 · Vacancy 71.2",
          "(0.30 × 95.6 + 0.15 × 71.2) / 0.45 ≈ 87.5 staffing gap",
          "Overall 52.7 · Staffing 87.5 · Infrastructure 24.3",
        ],
      },
      {
        label: "Sitapur",
        trace: [
          "Uttar Pradesh · District 9154",
          "Doctor gap 21.9 · Vacancy 45.1",
          "(0.30 × 21.9 + 0.15 × 45.1) / 0.45 ≈ 29.6 staffing gap",
          "Overall 54.3 · Staffing 29.6 · Infrastructure 74.4",
        ],
      },
    ],
  },
  "samvidhan-ai": {
    paths: [
      "server/ingestion/chunker.py",
      "server/retrieval/hybrid_retriever.py",
      "server/retrieval/hybrid_retriever.py",
      "client/src/components/Overlays/PrecedentGraph.jsx",
    ],
    tradeoffs: [
      "Small passages improve targeting but can split context across boundaries.",
      "Two indexes support wording and meaning. Both must stay aligned with the source revision.",
      "Reranking can refine the ordering at the cost of additional computation.",
      "A source link supports inspection. A quotation alone cannot establish relevance.",
    ],
    examples: [
      {
        label: "Article 368",
        trace: [
          "Guest passage · Kesavananda Bharati (1973)",
          "Tokens include “article” and “368” · Constitution concept",
          "The guest example matches both lists. Two rank contributions are added.",
          "Open the excerpt from line 16 of the guest graph.",
        ],
      },
      {
        label: "Digital proof",
        trace: [
          "Guest passage · Arjun Panditrao (2020)",
          "No exact tokens · “digital” maps to “electronic” and “proof” to “evidence”",
          "Only the concept list contributes a score in the local example.",
          "Open the excerpt from line 186 of the guest graph.",
        ],
      },
    ],
  },
  medinote: {
    paths: [
      "backend/audio_processor.py",
      "backend/rag_engine.py",
      "backend/llm_core.py",
      "medimate-frontend/src/pages/EncounterPage.jsx",
    ],
    tradeoffs: [
      "An incorrect transcription can propagate to the draft.",
      "A retrieved passage can still be irrelevant. Keep transcript facts separate.",
      "The full generator uses a hosted model. This walkthrough keeps the preset example local.",
      "An editable note supports correction. A review button alone cannot guarantee accuracy.",
    ],
    examples: [
      {
        label: "Calendar entry",
        trace: [
          "Synthetic text · “I wrote it down in my calendar on Tuesday.”",
          "A reference cannot establish when this speaker first noticed the symptom.",
          "Preset draft · “First noticed on Tuesday.”",
          "Correction · Onset unknown. Recorded in a calendar on Tuesday.",
        ],
      },
      {
        label: "Next visit",
        trace: [
          "Synthetic text · “I’ll bring the calendar next time.”",
          "No external source is needed to preserve this statement.",
          "Preset plan · “Patient will bring the calendar next time.”",
          "Check the speaker and compare the plan with the last sentence.",
        ],
      },
    ],
  },
};
