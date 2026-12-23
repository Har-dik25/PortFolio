import rows from "../src/content/districts.json" with { type: "json" };
import { writeFileSync } from "node:fs";

// Both dimensions run from 0 to 100. Height is relative observation density.
// Render one strip at a time from back to front so nearer ridges hide farther ones.
const n = 44;
const density = (u, v) =>
  rows.reduce(
    (sum, r) => sum + Math.exp(-((r[7] - 100 * u) ** 2 + (r[6] - 100 * v) ** 2) / (2 * 6 ** 2)),
    0,
  );
const grid = Array.from({ length: n + 1 }, (_, i) =>
  Array.from({ length: n + 1 }, (_, j) => density(i / n, j / n)),
);
const peak = Math.max(...grid.flat());
const project = (u, v, z) => [
  +(280 + (u - v) * 232).toFixed(1),
  +(102 + (u + v) * 86 - (129 * z) / peak).toFixed(1),
];
const points = grid.map((row, i) => row.map((z, j) => project(i / n, j / n, z).join(" ")));
let svg =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 310" fill="none"><defs><linearGradient id="wash" x1="0" x2="0" y1="0" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#b2d3ff"/><stop offset="1" stop-color="#ecf4ff"/></linearGradient></defs>';
svg += '<path d="M48 188L280 274L512 188V197L280 283L48 197Z" fill="#d9e6fc" stroke="#99b5ed"/>';
for (let j = 0; j < n; j++) {
  const back = points.map((row) => row[j]),
    front = points.map((row) => row[j + 1]);
  const lines = back.map((pt, i) => "M" + pt + "L" + front[i]).join("");
  svg +=
    '<path d="M' +
    back.join("L") +
    "L" +
    front.slice().reverse().join("L") +
    'Z" fill="url(#wash)" stroke="#215ac2" stroke-width=".86"/>';
  svg += '<path d="' + lines + '" stroke="#1655bd" stroke-width=".78"/>';
}
svg +=
  '<g font-family="monospace" font-size="12" fill="#384f76"><text x="90" y="231" transform="rotate(20.35 90 231)">Infrastructure gap</text><text x="352" y="275" transform="rotate(-20.35 352 275)">Staffing gap</text></g></svg>';
writeFileSync("public/figures/gap-distribution.svg", svg);
const samples = [21383, 23439, 9154].map((id) => {
  const [code, name, , , , score, staff, infra] = rows.find((r) => r[0] === id);
  const u = infra / 100,
    v = staff / 100;
  const [x, y] = project(u, v, density(u, v));
  return { code, name, score, staff, infra, x, y };
});
writeFileSync("src/content/highlights.json", JSON.stringify(samples, null, 2) + "\n");
console.log(samples);
