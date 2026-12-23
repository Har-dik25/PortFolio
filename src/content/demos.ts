export const demos: Record<
  string,
  {
    action: string;
    title: string;
    description: string;
    stages: string[];
  }
> = {
  "rural-healthcare": {
    action: "Compare districts",
    title: "Where do the gaps differ?",
    description:
      "Compare two of the 640 modelled district records. Choose a metric to recolor the map. Each dot marks an approximate location.",
    stages: [
      "Each row represents a district. Its code connects the project’s population, staffing, travel and facility records.",
      "SQLite joins the inputs by district code. Percentile ranks put measures like vacancies and travel minutes on a common scale.",
      "Five weighted scores produce the overall index. Separate staffing and infrastructure scores explain what drives it.",
      "The dashboard reads the calculated indices for the map and comparison views. The example here uses a fixed export from the same project.",
    ],
  },
  "samvidhan-ai": {
    action: "Try search",
    title: "Find a case by its wording",
    description:
      "Search the project’s guest case summaries by name, year or keyword. This local example highlights matching text and links to the original entry.",
    stages: [
      "The retrieval pipeline splits longer texts into passages and keeps the reference attached so the interface can show where a result came from.",
      "BM25 retrieves shared words. The vector index compares embeddings to retrieve passages with similar meaning.",
      "Reciprocal rank fusion rewards passages that appear near the top of either list. A cross-encoder then evaluates the query and each candidate together.",
      "The interface presents excerpts with their sources. I worked on the filters, precedent graph and provision comparison views.",
    ],
  },
  medinote: {
    action: "Review a draft",
    title: "From conversation to draft",
    description:
      "Create an editable practice note from a synthetic transcript. The draft is preset. Your edits stay in this page and disappear when you reload.",
    stages: [
      "Whisper converts the recording to text locally. Reviewing the transcript first makes it possible to catch a missing word before drafting.",
      "The retriever selects passages for the configured region. I updated the region handling so it could retrieve from different guideline collections.",
      "The application sends text to a hosted model to create a four-part draft. This browser example uses a fixed sample and makes no model request.",
      "A reviewer compares the note with the transcript and can correct individual sections. Those corrections belong to the review step.",
    ],
  },
};
