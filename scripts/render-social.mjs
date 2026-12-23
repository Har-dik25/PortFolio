import sharp from "sharp";
import { mkdir, readFile } from "node:fs/promises";
import { selectedWork } from "../src/content/projects.ts";

await mkdir("public/social", { recursive: true });
const cards = [
  {
    slug: "home",
    title: ["Hi, I’m Hardik.", "AI & data tools."],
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
      : "/figures/" + slug + ".svg",
  })),
  ...selectedWork.map((p) => ({
    slug: p.slug,
    title: p.slug === "rural-healthcare" ? ["Rural Healthcare", "Access Gap Mapper"] : [p.title],
    subtitle: p.discipline,
    image: p.cover.src,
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
for (const card of cards) {
  const escape = (value) => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;");
  const label = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg"><rect width="1200" height="630" fill="#fafaf8"/><text x="58" y="84" font-family="sans-serif" font-weight="bold" font-size="30" fill="#17191c">Hardik Choudhary.</text><path d="M58 111H1142" stroke="#cbd1d6"/><text x="60" y="225" font-size="20" font-family="monospace" fill="#2458c6">${escape(card.subtitle.toUpperCase())}</text>${card.title.map((line, i) => `<text x="56" y="${322 + i * 72}" font-family="sans-serif" font-weight="bold" font-size="58" fill="${i ? "#2458c6" : "#17191c"}">${escape(line)}</text>`).join("")}</svg>`;
  const figure = await sharp(await readFile("public" + card.image))
    .resize(490, 350, { fit: "contain", background: "#fafaf8" })
    .png()
    .toBuffer();
  await sharp(Buffer.from(label))
    .composite([{ input: figure, left: 660, top: 180 }])
    .png({ palette: true })
    .toFile("public/social/" + card.slug + ".png");
}
