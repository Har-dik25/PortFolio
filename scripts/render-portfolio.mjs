import { createRequire } from "node:module";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { profile, experience, resumes, credentials } from "../src/content/profile.ts";
import { order, details } from "../src/content/portfolio.ts";
import { studies } from "../src/content/studies.ts";
import { projects } from "../src/content/projects.ts";
import { readFile } from "node:fs/promises";
const require = createRequire(resolve(process.env.BROWSER_TOOLS || ".", "package.json"));
const { chromium } = require("playwright-core");
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH, headless: true });
const link = (url, label) => '<a href="' + url + '">' + label + " ↗</a>";
const home = new URL("../", import.meta.url);
try {
  const page = await browser.newPage();
  const portrait = (await readFile(new URL("public/portrait.webp", home))).toString("base64");
  const html = `<!doctype html><html lang="en"><head><title>Hardik Choudhary — Selected work</title><style>
 @page{size:A4;margin:0}*{box-sizing:border-box}body{margin:0;font:14px/1.45 Arial;color:#121e33}article{height:296mm;padding:15mm 16mm;position:relative;break-after:page}article:last-child{break-after:auto}img{float:right;width:93px;height:102px;object-fit:cover;border-radius:10px}h1{font-size:39px;letter-spacing:-1.6px;line-height:1.1;margin:18px 0 8px}h2{font-size:16px;margin:24px 0 10px;color:#194dae}p{margin:5px 0;color:#40526b}a{color:#194dae;text-decoration:none;font-weight:bold}header,footer{font-size:11px;color:#194dae;letter-spacing:1.5px;text-transform:uppercase;font-weight:bold}header{border-bottom:2px solid #194dae;padding-bottom:12px;margin-bottom:20px}footer{position:absolute;bottom:14mm;left:16mm;right:16mm;border-top:1px solid #cad5e8;padding-top:12px;display:flex;justify-content:space-between}section{border-top:1px solid #dae2ec;padding:9px 0}article:last-child section{padding:7px 0}article:last-child p{font-size:13px}section b{font-size:16px;letter-spacing:-.25px}small{float:right;color:#495973}aside{background:#eff4ff;padding:14px;margin-top:20px;border-radius:8px}.repo{font-size:12px}.links{margin-top:13px}strong{font-size:15px}</style></head>
 <body>${[1, 2]
   .map(
     (
       n,
     ) => `<article><header>HC &nbsp; / &nbsp; Hardik Choudhary &nbsp; · &nbsp; AI & data engineering</header>
 ${
   n === 1
     ? `<img src="data:image/webp;base64,${portrait}" alt="Hardik Choudhary"><h1>${profile.name}</h1><strong>${profile.availability}</strong><p>${profile.degree}<br>${profile.school} · ${profile.graduation}</p>
 <p class="links">${link("mailto:" + profile.email, profile.email)} &nbsp; ${link(profile.github, "GitHub")} &nbsp; ${link(profile.linkedin, "LinkedIn")} &nbsp; ${link("https://har-dik25.github.io/PortFolio/", "Portfolio")}</p><aside>${profile.bio}</aside>
 <h2>Internships at Futurense Technologies</h2>${experience.map((j) => `<section><small>${j.period}</small><b>${j.role}</b><p>${j.work}</p><div class="repo">${j.stack.join(" · ")} &nbsp; / &nbsp; ${link(j.record ?? j.href, "LinkedIn post")}</div></section>`).join("")}
 <h2>Selected credentials</h2>${credentials
   .slice(0, 3)
   .map((c) => `<p>${c.issuer} · ${link(c.url, c.title)}</p>`)
   .join("")}
 <h2>Role-specific résumés</h2><p>${resumes.map((r) => link(r.href, r.title + " PDF")).join(" &nbsp;&nbsp; ")}</p>`
     : `<h1>Selected projects</h1><p>Eight projects in applied AI and data engineering.</p><br>${order
         .map((slug) => {
           const p = projects.find((x) => x.slug === slug),
             s = studies[slug],
             d = details[slug];
           return `<section><small>${s?.period ?? d.date}</small><b>${link("https://har-dik25.github.io/PortFolio/work/" + slug + "/", p.title)}</b><p>${s?.contribution ?? p.summary}</p><div class="repo">${link(p.repository + "/tree/" + (s?.revision ?? d.revision), s?.role ?? d.role)} &nbsp; / &nbsp; ${p.stack.slice(0, 3).join(" · ")}</div></section>`;
         })
         .join("")}`
 }
 <footer><span>Selected work · December 2026</span><span>0${n} / 02</span></footer></article>`,
   )
   .join("")}</body></html>`;
  await page.setContent(html);
  const heights = await page
    .locator("article")
    .evaluateAll((items) =>
      items.map(
        (el) =>
          el.querySelector("footer").getBoundingClientRect().top -
          el.querySelector("footer").previousElementSibling.getBoundingClientRect().bottom,
      ),
    );
  if (Math.min(...heights) < 0) throw Error("Overlapping PDF content: " + heights);
  const pdf = await page.pdf({
    path: fileURLToPath(new URL("public/Hardik-Choudhary-Portfolio.pdf", home)),
    preferCSSPageSize: true,
    printBackground: true,
    tagged: true,
  });
  const pages = pdf.toString("latin1").match(/\/Type\s*\/Page\b/g)?.length;
  if (pages !== 2) throw Error("PDF pages: " + pages);
  console.log({ pages, heights, bytes: pdf.length });
} finally {
  await browser.close();
}
