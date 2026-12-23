export const labs = [
  {
    key: "search",
    project: "samvidhan-ai",
    name: "Search",
    title: "Which search finds the source?",
    summary:
      "Compare keyword, semantic and hybrid rankings across six guest excerpts from Samvidhan AI.",
  },
  {
    key: "weights",
    project: "rural-healthcare",
    name: "District rankings",
    title: "Change the weights. Watch the ranking.",
    summary:
      "See how five indicators affect the ordering of 640 modelled districts. Higher scores mean larger gaps.",
  },
  {
    key: "models",
    project: "rural-healthcare",
    name: "Model comparison",
    title: "How much can distance explain?",
    summary:
      "Estimate travel time from road distance. Compare three models on rows they never saw during fitting.",
  },
  {
    key: "review",
    project: "medinote",
    name: "Note review",
    title: "Can you catch a misplaced date?",
    summary:
      "Use a synthetic conversation to check a preset draft. Changes stay in this page until you reset or reload.",
  },
];
export const labPath = (key: string) => "/playground/?lab=" + key + "#experiment";
