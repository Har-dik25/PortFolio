// Pure calculations shared by the playground, the dashboard and the build checks.
type Excerpt = { title: string; text: string; line: number };
const tokens = (s: string): string[] => s.toLowerCase().match(/[a-z0-9]+/g) ?? [];
// Small, explicit concept vectors. Each axis is a group of related terms.
// This local index does not use the upstream model or send a query to a server.
const concepts = [
  "structure basic framework foundations core essential doctrine principles",
  "constitution constitutional charter amendment amending amend change parliament article 368",
  "rights directive balance harmony fundamental liberties directives",
  "procedure fairness fair due process reasonable arbitrary liberty 21",
  "judicial review laws courts scrutiny schedule ninth 9th",
  "electronic digital file files computer documents records certification certificate 65b",
  "evidence proof witness testimony",
  "circumstantial chain conviction inference indirect",
].map((words) => new Set(words.split(" ")));
const vector = (words: string[]) => concepts.map((axis) => Number(words.some((w) => axis.has(w))));
export function retrieve(excerpts: Excerpt[], query: string) {
  const terms = [...new Set(tokens(query))];
  const docs = excerpts.map((d) => tokens(d.title + " " + d.text));
  const meanLength = docs.reduce((n, d) => n + d.length, 0) / docs.length;
  const q = vector(terms);
  const results = docs.map((words, i) => {
    const bm = terms.reduce((acc, t) => {
      const freq = words.filter((w) => w === t).length;
      const df = docs.filter((d) => d.includes(t)).length;
      const idf = Math.log(1 + (docs.length - df + 0.5) / (df + 0.5));
      return acc + (idf * freq * 2.2) / (freq + 1.2 * (0.25 + (0.75 * words.length) / meanLength));
    }, 0);
    const v = vector(words);
    const cos = v.reduce((n, d, j) => n + d * q[j], 0) / (Math.hypot(...v) * Math.hypot(...q) || 1);
    return { ...excerpts[i], bm, cos, fusion: 0 };
  });
  function rank(key: "bm" | "cos" | "fusion") {
    return results.filter((r) => r[key] > 0).sort((a, b) => b[key] - a[key] || a.line - b.line);
  }
  const lexical = rank("bm"),
    semantic = rank("cos");
  for (const list of [lexical, semantic])
    list.forEach((item, i) => {
      item.fusion += 1 / (61 + i);
    });
  return { lexical, semantic, hybrid: rank("fusion") };
}

export const weightNames = [
  "Doctor gap",
  "Facility density",
  "Travel time",
  "Vacancies",
  "Facility quality",
];
export const defaults = [30, 25, 20, 15, 10];
export function districtRanks(rows: (number | string)[][], weights: number[]) {
  const total = weights.reduce((s, w) => s + w, 0);
  if (!total) return [];
  return rows
    .map((r) => ({
      code: +r[0],
      name: String(r[1]),
      state: String(r[2]),
      score: weights.reduce((s, w, i) => s + w * Number(r[8 + i]), 0) / total,
    }))
    .sort((a, b) => b.score - a.score || a.code - b.code);
}
export function trainTravel(data: number[][], fold = 0) {
  // Split by published row order before fitting anything or choosing neighbors.
  const train = data.filter((_, i) => i % 5 !== fold),
    test = data.filter((_, i) => i % 5 === fold);
  const mean = (values: number[]) => values.reduce((a, b) => a + b, 0) / values.length;
  const x = mean(train.map((r) => r[1])),
    y = mean(train.map((r) => r[2]));
  const slope =
    train.reduce((s, r) => s + (r[1] - x) * (r[2] - y), 0) /
    train.reduce((s, r) => s + (r[1] - x) ** 2, 0);
  const predict = (distance: number) => {
    const neighbors = train
      .slice()
      .sort((a, b) => Math.abs(a[1] - distance) - Math.abs(b[1] - distance) || a[0] - b[0])
      .slice(0, 7);
    return [y, y + slope * (distance - x), mean(neighbors.map((r) => r[2]))];
  };
  const points = test.map(([code, km, minutes]) => ({ code, km, minutes, estimates: predict(km) }));
  const models = ["Mean baseline", "Linear regression", "7 nearest neighbors"].map((name, i) => {
    const errors = points.map((p) => Math.abs(p.minutes - p.estimates[i]));
    return { name, mae: mean(errors), rmse: Math.sqrt(mean(errors.map((e) => e ** 2))) };
  });
  return { models, points, predict, trainingSize: train.length };
}
