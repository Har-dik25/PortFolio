export type Study = {
  status: string;
  period: string;
  role: string;
  contribution: string;
  problem: string;
  steps: string[];
  decisions: { title: string; body: string }[];
  evidence: string;
  limitation: string;
  next: string;
  caption: string;
  walkthrough?: {
    src: string;
    alt: string;
    caption: string;
    architecture: string;
    diagramAlt: string;
  };
  revision: string;
  sources: { label: string; path: string }[];
};

export const studies: Record<string, Study> = {
  "rural-healthcare": {
    status: "Planning prototype",
    period: "September 2026",
    role: "Data pipeline & dashboard",
    contribution:
      "I built the Streamlit dashboard and its data pipeline. I then moved the correlation views and what-if calculations into SQL so the dashboard could reuse the same calculations across views.",
    problem:
      "A district can have enough buildings and still lack the staff to deliver care. The mapper brings staffing, facility and travel indicators into one view so a planner can investigate which constraint deserves a closer look.",
    steps: [
      "Prepare district records",
      "Join indicators in SQLite",
      "Calculate access gaps",
      "Compare districts in Streamlit",
    ],
    decisions: [
      {
        title: "Keep the calculation close to the data",
        body: "SQL views give the map, district table and what-if controls a shared definition of the index. Changing a calculation means updating one query, with the trade-off of a more involved database build.",
      },
      {
        title: "Show the components behind the index",
        body: "A composite score makes districts easy to scan. Separate infrastructure and staffing measures let a planner inspect why two districts with similar totals might need different interventions.",
      },
    ],
    evidence:
      "The checked-in district summary contains 640 data rows. The atlas plots their supplied centroids and Access Gap Index values. The homepage surface shows the smoothed distribution of their infrastructure and staffing gap scores. Using the September 2026 snapshot, I recalculated all 1,920 scores from the five component columns. Every value agreed with the export to within 0.05 points, the rounding tolerance for one decimal place. This checks the calculations only.",
    limitation:
      "The repository includes generated estimates, approximate centroids and projected populations alongside census inputs. A point describes a modelled district record. It cannot establish individual travel times or health outcomes.",
    next: "Validate a small district sample against dated facility and staffing registers, then test how rankings change when travel assumptions change.",
    caption:
      "Modelled district data, September 2026. Each point represents one record. Darker green indicates a larger access gap.",
    revision: "0fe1e1a0a071dfbd6b3588aa5fdf0eef85dc5538",
    sources: [
      { label: "District dataset", path: "data/processed/district_summary.csv" },
      { label: "Dataset generation", path: "scripts/extraction/generate_all_datasets.py" },
      { label: "SQL pipeline", path: "scripts/computation/build_sql_pipeline.py" },
    ],
  },
  "samvidhan-ai": {
    status: "Retrieval prototype",
    period: "February – August 2026",
    role: "Search interface & visualisation",
    contribution:
      "I added search filters, built a graph for exploring precedents and worked on the interface that connects related provisions across statutes.",
    problem:
      "A reader may know the wording of a section, or only the idea behind it. The project explores how both kinds of query can lead back to a specific passage in an Indian legal text.",
    steps: [
      "Chunk statutory text",
      "Search dense and BM25 indexes",
      "Fuse and rerank results",
      "Display excerpts with sources",
    ],
    decisions: [
      {
        title: "Combine wording and meaning",
        body: "BM25 rewards exact terms and section identifiers. Dense retrieval can surface related phrasing. Fusing their ranks combines those signals and adds a second index to maintain.",
      },
      {
        title: "Keep the source passage visible",
        body: "Extractive output preserves the wording of the retrieved passage. The reader still needs the citation and surrounding section to decide whether the result answers the question.",
      },
    ],
    evidence:
      "The repository documents hybrid retrieval, reciprocal rank fusion and a cross-encoder reranker. A reproducible accuracy or latency benchmark has yet to be established for this case study.",
    limitation:
      "A precisely quoted passage can still be irrelevant, incomplete or out of date. This prototype is for exploring legal information. A qualified lawyer should review questions about an actual case.",
    next: "Evaluate exact-section and paraphrased queries separately against a dated set of expected citations, including questions with no relevant source.",
    caption:
      "Guest workspace. Select a case in the graph to inspect the relationship between decisions and read its summary below.",
    walkthrough: {
      src: "/screens/comparison.webp",
      alt: "The Evidence filter narrows the comparison list to two provision pairs, with the selected pair shown side by side.",
      caption:
        "The Evidence filter narrows the list on the left. Selecting a pair opens both summaries together. These guest examples come from the interface’s built-in collection.",
      architecture: "/figures/samvidhan-ai.svg",
      diagramAlt: "Keyword and semantic search converge on a ranked list of source excerpts.",
    },
    revision: "67edffeea1f833790e924605a4db6040ddc3479e",
    sources: [
      { label: "Retrieval architecture", path: "README.md" },
      { label: "Client implementation", path: "client/src/App.jsx" },
      { label: "Guest case summaries", path: "client/src/components/Overlays/PrecedentGraph.jsx" },
    ],
  },
  medinote: {
    status: "Internship prototype",
    period: "June – July 2026",
    role: "Applied AI intern",
    contribution:
      "During my applied AI internship, I fixed an issue with SOAP note generation, updated how the system retrieves guidelines for different regions and connected the frontend to the API.",
    problem:
      "Writing a structured note requires turning a conversation into a document a clinician can check. MediNote explores a draft-and-review workflow. The application inside the repository is named MediMate.",
    steps: [
      "Transcribe audio with Whisper",
      "Retrieve guideline passages",
      "Draft a SOAP note",
      "Review and correct the draft",
    ],
    decisions: [
      {
        title: "Separate transcription from drafting",
        body: "Whisper processes audio locally. The text-generation step calls a hosted model via Groq, so deployment requires a separate decision about where transcript text may be sent.",
      },
      {
        title: "Retrieve reference material before drafting",
        body: "The retriever supplies guideline passages alongside the transcript. A structured draft is easier to review, but a missing or irrelevant passage can affect multiple sections of the note.",
      },
    ],
    evidence:
      "The repository separates transcription, retrieval and generation into inspectable modules and includes integration tests. Clinical accuracy, transcription error rates and time savings have not been independently evaluated here.",
    limitation:
      "Transcription and drafting errors can change the meaning of a note. This is a documentation prototype for demonstration with synthetic inputs. It provides no medical advice and requires clinician review.",
    next: "Test with synthetic consultations and track omitted statements, incorrect attribution and corrections made during review.",
    caption:
      "Synthetic example in MediMate, the interface in the MediNote repository. The demo uses a preset draft to show the review workflow.",
    walkthrough: {
      src: "/screens/edit-note.webp",
      alt: "The same synthetic note in edit mode, with separate fields for each part of the draft.",
      caption:
        "Edit mode keeps the transcript in view while the reviewer corrects each section. The four SOAP headings stand for subjective, objective, assessment and plan.",
      architecture: "/figures/medinote.svg",
      diagramAlt: "The transcript and retrieved references feed a draft that a clinician reviews.",
    },
    revision: "d534e524a42b033ae98628abee4cb6fd7535dde9",
    sources: [
      { label: "Transcription module", path: "backend/audio_processor.py" },
      { label: "Guideline retrieval", path: "backend/rag_engine.py" },
      { label: "Note generator", path: "backend/llm_core.py" },
    ],
  },
};
