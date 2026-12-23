// Optional offline fixture generator. See the README for the separate OCR tooling.
import { createRequire } from "node:module";
import { resolve } from "node:path";
import { writeFile } from "node:fs/promises";
import sharp from "sharp";
const root = resolve(process.env.OCR_TOOLS || ".");
const require = createRequire(resolve(root, "package.json"));
const { createWorker } = require("tesseract.js");
const worker = await createWorker("eng", 1, {
  langPath: resolve(root, "node_modules/@tesseract.js-data/eng/4.0.0_best_int"),
  cacheMethod: "none",
});
const samples = [];
try {
  for (const [name, lines] of [
    ["Packing slip", ["Dispatch 0784", "Blue pens   12", "Paper clips   40"]],
    ["Library receipt", ["Reading room B", "Item 0056", "Shelf 8   Row 4"]],
  ]) {
    const runs = [];
    for (const threshold of [100, 150, 200]) {
      const svg =
        '<svg width="640" height="270" xmlns="http://www.w3.org/2000/svg"><rect width="640" height="270" fill="white"/>' +
        lines
          .map(
            (t, i) =>
              '<text x="40" y="' +
              (64 + i * 81) +
              '" font-size="42" font-family="Arial" fill="' +
              ["#161616", "#808080", "#ababab"][i] +
              '">' +
              t +
              "</text>",
          )
          .join("") +
        "</svg>";
      const img = await sharp(Buffer.from(svg))
        .greyscale()
        .threshold(threshold + 1)
        .png()
        .toBuffer();
      const result = await worker.recognize(img);
      runs.push({ threshold, text: result.data.text.trim() });
    }
    samples.push({ name, lines, runs });
  }
} finally {
  await worker.terminate();
}
await writeFile("src/content/ocr.json", JSON.stringify(samples, null, 2) + "\n");
console.log(samples.map((s) => s.runs));
