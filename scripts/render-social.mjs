import sharp from "sharp";
import { mkdir, readFile } from "node:fs/promises";
import { projectCoverPath, selectedWork } from "../src/content/projects.ts";

await mkdir("public/social", { recursive: true });
const cards = [
  {
    slug: "home",
    title: ["Hardik", "Choudhary"],
    subtitle: "AI & Data Engineering",
    image: "/figures/gap-distribution.svg",
  },
  ...[
    ["zippto-night-owl", "Zippto", "Night Owl", "Experiment design"],
    ["appointment-attendance", "Appointment", "attendance", "Model evaluation"],
    ["solar-forecasting", "Solar power", "Forecasting", "Time series"],
    ["fake-news-detection", "TruthLens AI", "Attention weights", "Sequence modelling"],
    ["ocr-studio", "OCR Studio", "Recovering text", "Document processing"],
    ["ai", "AI & ML", "Engineering", "Selected work"],
    ["analytics", "Data analytics", "", "Selected work"],
    ["engineering", "Data engineering", "", "Selected work"],
  ].map(([slug, line, extra, subtitle]) => ({
    slug,
    title: [line, extra],
    subtitle,
    image: ["ai", "analytics", "engineering"].includes(slug)
      ? "/portrait.webp"
      : projectCoverPath(slug, true),
  })),
  ...selectedWork.map((p) => ({
    slug: p.slug,
    title: p.slug === "rural-healthcare" ? ["Rural Healthcare", "Access Gap Mapper"] : [p.title],
    subtitle: p.discipline,
    image: projectCoverPath(p.slug, true),
  })),
  {
    slug: "playground",
    title: ["AI Playground"],
    subtitle: "Search, data and prediction",
    image: "/figures/gap-distribution.svg",
  },
  {
    slug: "dashboard",
    title: ["Engineering", "dashboard"],
    subtitle: "Code and evaluation",
    image: "/figures/rural-healthcare.svg",
  },
  {
    slug: "hire",
    title: ["Hardik", "Choudhary"],
    subtitle: "AI & Data Engineering",
    image: "/portrait.webp",
  },
];
const wave = await sharp("public/figures/graphite.webp")
  .resize(1200, 128, { fit: "fill" })
  .png()
  .toBuffer();
const mark = await sharp("public/favicon.svg", { density: 240 }).resize(40, 40).png().toBuffer();
const escape = (value) => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;");
for (const card of cards) {
  const label = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="sky" x2=".9" y2=".7"><stop stop-color="#101418"/><stop offset=".5" stop-color="#090b0c"/><stop offset="1" stop-color="#020304"/></linearGradient></defs>
 <rect width="1200" height="630" fill="url(#sky)"/>
 <g font-family="Arial,sans-serif"><text x="112" y="80" font-weight="bold" font-size="30" fill="white">Hardik Choudhary</text>
 <text x="62" y="207" font-size="20" letter-spacing="2" fill="#cdd6e1">${escape(card.subtitle.toUpperCase())}</text>
 ${card.title.map((line, i) => `<text x="58" y="${301 + i * 73}" font-size="58" letter-spacing="-1.5" fill="white">${escape(line)}</text>`).join("")}
 </g><rect x="665" y="95" width="480" height="340" rx="23" fill="#f5f5f5"/></svg>`;
  const figure = await sharp(await readFile("public" + card.image))
    .resize(454, 316, { fit: "contain", background: "#f5f5f5" })
    .png()
    .toBuffer();
  await sharp(Buffer.from(label))
    .composite([
      { input: mark, left: 58, top: 49 },
      { input: figure, left: 678, top: 107 },
      { input: wave, left: 0, top: 502 },
    ])
    .png({ palette: true })
    .toFile("public/social/" + card.slug + ".png");
}
