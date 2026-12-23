import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { projects, selectedWork, caseStudies, categories } from "../src/content/projects.ts";
import { studies } from "../src/content/studies.ts";
import { resumes, credentials } from "../src/content/profile.ts";

import { notes } from "../src/content/notes.ts";
import { demos } from "../src/content/demos.ts";
import { cases, searchCases } from "../src/content/cases.ts";

assert.equal(new Set(notes.map((n) => n.slug)).size, notes.length);
assert.deepEqual(notes.map((n) => n.project).sort(), caseStudies.map((p) => p.slug).sort());
for (const note of notes) {
  assert.match(note.slug, /^[a-z0-9-]+$/);
  assert(note.sections.length >= 2);
  if (studies[note.project])
    assert.equal(demos[note.project].stages.length, studies[note.project].steps.length);
}
assert.equal(searchCases("ARTICLE 368")[0].line, 16);
assert.equal(searchCases("basic structure").length, 3);
assert.equal(searchCases("1978")[0].line, 58);
assert.equal(searchCases("electronic evidence")[0].line, 186);
assert.equal(searchCases("no results").length, 0);
assert.equal(searchCases("").length, cases.length);
assert(existsSync("public/portrait.webp"));
assert.equal(
  new Set(projects.map((p) => p.slug)).size,
  projects.length,
  "Project slugs must be unique",
);
assert.deepEqual(
  selectedWork.map((p) => p.featuredOrder),
  [1, 2, 3],
);
for (const project of projects) {
  assert.match(project.slug, /^[a-z0-9-]+$/);
  assert(project.summary.trim() && project.title.trim() && project.stack.length);
  assert(
    project.categories.length && project.categories.every((c) => Object.hasOwn(categories, c)),
  );
  assert.equal(new URL(project.repository).protocol, "https:");
  if (project.featuredOrder) assert(studies[project.slug] && project.cover, project.slug);
  if (project.cover) {
    assert(existsSync("public" + project.cover.src), project.cover.src);
    if (project.cover.small)
      assert(existsSync("public" + project.cover.small), project.cover.small);
    const detail = studies[project.slug]?.walkthrough;
    if (detail) {
      assert(existsSync("public" + detail.src), detail.src);
      assert(existsSync("public" + detail.architecture), detail.architecture);
    }
    assert(project.cover.alt && project.cover.width > 0 && project.cover.height > 0);
  }
}
for (const url of [...resumes.map((r) => r.href), ...credentials.map((c) => c.url)])
  assert.equal(new URL(url).protocol, "https:");
for (const figure of ["home", "playground", "dashboard", "hire", ...caseStudies.map((p) => p.slug)])
  assert(existsSync("public/social/" + figure + ".png"), figure);
console.log(`Checked ${projects.length} projects and ${caseStudies.length} case studies.`);
