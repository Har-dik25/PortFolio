// Extracts from PrecedentGraph.jsx in the project's guest workspace (67edffe).
export const cases = [
  {
    line: 16,
    title: "Kesavananda Bharati (1973)",
    text: "…the basic structure or essential framework of the Constitution under Article 368.",
  },
  {
    line: 38,
    title: "Minerva Mills (1980)",
    text: "Harmonious balance between Fundamental Rights (Part III) and Directive Principles (Part IV) is part of Basic Structure.",
  },
  {
    line: 58,
    title: "Maneka Gandhi (1978)",
    text: "Procedure established by law under Article 21 must be fair, just, and reasonable…",
  },
  {
    line: 80,
    title: "I.R. Coelho (2007)",
    text: "Laws placed in the 9th Schedule after 24 April 1973 are open to judicial review if they violate Basic Structure.",
  },
  {
    line: 166,
    title: "Sharad Birdhichand (1984)",
    text: "Five golden principles for conviction on circumstantial evidence…",
  },
  {
    line: 186,
    title: "Arjun Panditrao (2020)",
    text: "Secondary electronic evidence requires mandatory statutory certification under S. 65B IEA / S. 63 BSA.",
  },
];
export const termsFor = (query: string) =>
  Array.from(new Set(query.toLowerCase().match(/[a-z0-9]+/g) ?? [])).sort(
    (a, b) => b.length - a.length,
  );
export function searchCases(query: string) {
  const terms = termsFor(query);
  if (query.trim() && !terms.length) return [];
  return cases.filter((item) => {
    const value = (item.title + " " + item.text).toLowerCase();
    return terms.every((term) => value.includes(term));
  });
}
