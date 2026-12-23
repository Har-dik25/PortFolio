import assert from "node:assert/strict";
import rows from "../src/content/districts.json" with { type: "json" };
import samples from "../src/content/highlights.json" with { type: "json" };

// Weights from build_sql_pipeline.py at 0fe1e1a, before one-decimal rounding.
assert.equal(rows.length, 640);
assert.equal(new Set(rows.map((r) => r[0])).size, 640);
let maxError = 0;
for (const [
  code,
  name,
  state,
  lat,
  lon,
  overall,
  staff,
  infra,
  doctor,
  phc,
  travel,
  vacancy,
  quality,
] of rows) {
  assert(name && state && lat > 0 && lat < 40 && lon > 60 && lon < 102, String(code));
  const workforce = 0.3 * doctor + 0.15 * vacancy;
  const facilities = 0.25 * phc + 0.2 * travel + 0.1 * quality;
  for (const [actual, expected] of [
    [overall, workforce + facilities],
    [staff, workforce / 0.45],
    [infra, facilities / 0.55],
  ]) {
    const error = Math.abs(actual - expected);
    maxError = Math.max(error, maxError);
    assert(actual >= 0 && actual <= 100 && error <= 0.050001, name + " has an unexpected score");
  }
}
for (const point of samples) {
  const row = rows.find((r) => r[0] === point.code);
  assert.deepEqual([point.score, point.staff, point.infra], row.slice(5, 8));
}
console.log(
  rows.length * 3 +
    " scores checked across " +
    rows.length +
    " records. Largest absolute rounding difference " +
    maxError.toFixed(3) +
    ".",
);
