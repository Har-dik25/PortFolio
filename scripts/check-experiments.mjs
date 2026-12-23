import assert from "node:assert/strict";
import { retrieve, trainTravel, districtRanks, defaults } from "../src/lib/experiments.ts";
import { cases } from "../src/content/cases.ts";
import rows from "../src/content/districts.json" with { type: "json" };
import travel from "../src/content/travel.json" with { type: "json" };
import activity from "../src/content/activity.json" with { type: "json" };
import { studies } from "../src/content/studies.ts";
import { notes } from "../src/content/notes.ts";
import { pipelines } from "../src/content/pipelines.ts";
assert.equal(travel.length, 640);
assert(travel.every(([code, d, t], i) => code === rows[i][0] && d > 0 && t > 0));
import { queries, tokenWeights, solarDay } from "../src/lib/case-tests.ts";
import { tracks, details, skills, order } from "../src/content/portfolio.ts";
import solar from "../src/content/sunlight.json" with { type: "json" };
import fixtures from "../src/content/ocr.json" with { type: "json" };
import { caseStudies, selectedWork } from "../src/content/projects.ts";
import { readFileSync, statSync } from "node:fs";
import experiments from "../src/content/experiments.json" with { type: "json" };
const {
  weeks,
  freq,
  margin,
  attendance: { tp, fn, fp, tn },
} = experiments;
assert.equal(weeks.length, 8);
for (const [index, [free, paid, difference, low, high]] of weeks.entries()) {
  assert(Math.abs(free - paid - difference) < 1e-10);
  assert(low <= difference && difference <= high);
  assert.equal(low <= 0 && high >= 0, index >= 6);
}
for (const [i, total] of freq.entries())
  assert(Math.abs(weeks.reduce((sum, week) => sum + week[i], 0) - total) < 1e-10);
assert.equal(((100 * freq[2]) / freq[1]).toFixed(1), "14.9");
assert(Math.abs(margin[0] - margin[1] - margin[2]) < 1e-10);
assert.equal(margin[2].toFixed(2), "-12.48");
assert.equal(tp + fn + fp + tn, 16579);
assert.equal(((100 * tp) / (tp + fn)).toFixed(2), "81.99");
assert.equal(((100 * tp) / (tp + fp)).toFixed(2), "28.25");
assert.deepEqual([...order].sort(), caseStudies.map((p) => p.slug).sort());
for (const t of tracks) {
  assert(
    t.projects.every((p) => order.includes(p)) &&
      t.skills.every((name) => skills.some((s) => s.name === name)),
  );
  assert(statSync("public/social/" + t.slug + ".png").size > 1000);
}
for (const d of Object.values(details)) {
  assert.match(d.revision, /^[a-f0-9]{40}$/);
  if (d.contribution) assert.match(d.contribution.sha, /^[a-f0-9]{40}$/);
}
for (const p of selectedWork) {
  const path = "public/tours/" + p.slug;
  assert(statSync(path + ".webm").size > 10000);
  const text = readFileSync(path + ".vtt", "utf8");
  assert.equal(text.split("-->").length, 11);
  assert(text.includes("00:01:00.000"));
}
assert(statSync("public/Hardik-Choudhary-Portfolio.pdf").size > 10000);
assert.equal(solar.length, 168);
assert(solar.every((v) => Number.isFinite(v) && v >= -2 && v < 2500000));
assert.deepEqual(
  solar.flatMap((v, i) => (v < 0 ? [[i, v]] : [])),
  [
    [111, -2],
    [159, -2],
  ],
);
for (let i = 1; i < 7; i++) {
  const d = solarDay(solar, i, 1);
  assert.deepEqual(
    d.points.map((p) => p.predicted),
    solar.slice(24 * (i - 1), 24 * i),
  );
  const avg = solarDay(solar, i, 6);
  assert.deepEqual(avg, solarDay(solar.slice(0, (i + 1) * 24), i, 6));
}
assert.deepEqual(tokenWeights([1, 1, 1, 1]), [0.25, 0.25, 0.25, 0.25]);
for (const f of fixtures)
  for (const [i, r] of f.runs.entries())
    assert.equal(
      r.text,
      f.lines
        .slice(0, i + 1)
        .join("\n")
        .replace(/ +/g, " "),
    );
console.log(
  "Retrieval first matches out of nine",
  ["lexical", "semantic", "hybrid"].map(
    (mode) => queries.filter(([q, l]) => (retrieve(cases, q)[mode][0]?.line ?? null) === l).length,
  ),
);
const ids = new Set();
for (let fold = 0; fold < 5; fold++) {
  const { models, points, trainingSize } = trainTravel(travel, fold);
  assert.equal(trainingSize, 512);
  assert.equal(points.length, 128);
  points.forEach((p) => ids.add(p.code));
  assert(models.every((m) => Number.isFinite(m.rmse) && m.rmse >= m.mae));
  if (!fold) console.table(models);
}
assert.equal(ids.size, 640);
const ranked = districtRanks(rows, defaults);
const original = new Map(rows.map((r) => [r[0], r[5]]));
assert(ranked.every((d) => Math.abs(d.score - original.get(d.code)) <= 0.050001));
assert.equal(districtRanks(rows, [0, 0, 0, 0, 0]).length, 0);
assert.equal(retrieve(cases, "digital proof").lexical.length, 0);
assert.equal(retrieve(cases, "digital proof").semantic[0].line, 186);
assert.equal(retrieve(cases, "368").hybrid[0].line, 16);
assert.equal(retrieve(cases, "zzzz").hybrid.length, 0);
for (const note of notes) {
  if (!studies[note.project]) continue;
  const repo = activity[note.project];
  const pipeline = pipelines[note.project];
  assert.equal(pipeline.paths.length, studies[note.project].steps.length);
  assert.equal(pipeline.tradeoffs.length, pipeline.paths.length);
  assert(pipeline.examples.every((example) => example.trace.length === pipeline.paths.length));
  assert.equal(repo.commits[0][1], studies[note.project].revision);
  assert.equal(repo.commits.length, new Set(repo.commits.map((c) => c[1])).size);
}
console.log("Search modes, index weights, activity snapshots and five travel splits passed.");
