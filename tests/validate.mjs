import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (name) => fs.readFileSync(path.join(root, name), "utf8");
const syllabus = JSON.parse(read("syllabus-2027.json"));
const hub = read("study-hub.html");
const home = read("index.html");
const roadmap = read("roadmap.html");
const readme = read("README.md");
const audit = JSON.parse(read("deleted-topic-audit.json"));
const auditPage = read("deleted-topic-audit.html");

assert.equal(syllabus.exam, "JEE Main 2027 Paper 1 (B.E./B.Tech.)");
assert.equal(syllabus.units.length, 54, "Expected 54 official Paper 1 units");
assert.deepEqual(
  Object.fromEntries(["Mathematics", "Physics", "Chemistry"].map((s) => [s, syllabus.units.filter((u) => u.subject === s).length])),
  { Mathematics: 14, Physics: 20, Chemistry: 20 },
  "Expected official 14/20/20 subject unit split"
);
assert.equal(new Set(syllabus.units.map((u) => u.id)).size, 54, "Unit IDs must be unique");
assert.equal(syllabus.units.reduce((n, u) => n + u.topics.length, 0), 323, "Expected 323 official syllabus checklist prompts");
assert.equal(audit.records.length, 106, "Expected 106 removed-topic audit entries");
assert.deepEqual(
  Object.fromEntries(["Mathematics", "Physics", "Chemistry"].map((s) => [s, audit.records.filter((r) => r.subject === s).length])),
  { Mathematics: 24, Physics: 32, Chemistry: 50 },
  "Expected 24/32/50 removed-topic audit split"
);
assert.equal(new Set(audit.records.map((r) => r.id)).size, 106, "Audit IDs must be unique");
for (const item of audit.records) {
  assert.ok(item.topic && item.oldChapter, "Each audit entry needs a topic and old chapter");
  assert.ok(item.count2019_23 === null || (Number.isInteger(item.count2019_23) && item.count2019_23 >= 0), "Invalid older PYQ count");
  assert.ok(item.count2024_26 === null || (Number.isInteger(item.count2024_26) && item.count2024_26 >= 0), "Invalid recent PYQ count");
  const expectedEvidence = item.count2024_26 === null ? "not-countable" :
    item.count2024_26 >= 5 ? "repeated" : item.count2024_26 >= 3 ? "recurring" :
    item.count2024_26 >= 1 ? "isolated" : "no-keyword-match";
  assert.equal(item.evidence, expectedEvidence, "Incorrect PYQ evidence band");
}
for (const unit of syllabus.units) {
  assert.ok(unit.official, `${unit.id} must be marked official`);
  assert.ok(unit.title && unit.topics.length, `${unit.id} must have a title and topics`);
  assert.ok(unit.topics.every((t) => typeof t === "string" && t.trim()), `${unit.id} contains an empty topic`);
  assert.ok(Number.isFinite(unit.trendAvg) && unit.trendAvg >= 0, `${unit.id} has invalid trend data`);
  assert.ok(unit.trendSample && unit.trendSource, `${unit.id} must identify its trend source/sample`);
  assert.ok(Number.isFinite(unit.hours) && unit.hours > 0, `${unit.id} must have a positive estimated time`);
}

// Parse the app's inline JavaScript without requiring browser globals.
const scriptStart = hub.indexOf("<script>");
const scriptEnd = hub.indexOf("</script>", scriptStart);
assert.ok(scriptStart >= 0 && scriptEnd > scriptStart, "Study hub must contain its app script");
new vm.Script(hub.slice(scriptStart + 8, scriptEnd), { filename: "study-hub.html" });
const auditScriptStart = auditPage.indexOf("<script>");
const auditScriptEnd = auditPage.indexOf("</script>", auditScriptStart);
assert.ok(auditScriptStart >= 0 && auditScriptEnd > auditScriptStart, "Deleted-topic audit must contain its app script");
new vm.Script(auditPage.slice(auditScriptStart + 8, auditScriptEnd), { filename: "deleted-topic-audit.html" });

for (const id of ["view-dashboard", "view-syllabus", "view-planner", "view-revision", "view-settings"]) {
  assert.ok(hub.includes(`id="${id}"`), `Missing app section: ${id}`);
}
for (const id of ["fSubject", "fPriority", "fStatus", "fDifficulty", "fMarks", "fTime", "fSort"]) {
  assert.ok(hub.includes(`id="${id}"`), `Missing syllabus filter: ${id}`);
}
for (const id of ["not-started", "in-progress", "completed", "revision"]) {
  assert.ok(hub.includes(id), `Missing topic status: ${id}`);
}
for (const mode of ["minimum", "balanced", "complete"]) {
  assert.ok(hub.includes(`value="${mode}"`), `Missing planner mode: ${mode}`);
}
assert.ok(hub.includes("function openTopicModal"), "Topic creation/editing flow missing");
assert.ok(hub.includes("function generatePlan"), "Study-plan generation missing");
assert.ok(hub.includes("function renderRevision"), "Revision queue missing");
assert.ok(hub.includes("Prerequisites:</b>"), "Prerequisites must be visible on chapter cards");
assert.ok(hub.includes("not a prediction"), "Trend-derived marks must be clearly labelled as estimates");
assert.ok(hub.includes("length:10"), "Ten-test record structure missing");
assert.ok(hub.includes("c+w+s===25"), "A mock subject must have exactly 25 classified questions before it counts as complete");
assert.ok(hub.includes("exportBackup") && hub.includes("importBackup"), "Backup import/export missing");
assert.ok(hub.includes("Shakti's JEE Main 2027 Command Centre"), "Personalised dashboard title missing");

assert.ok(home.includes('src="./study-hub.html"'), "Main homepage must embed the new study hub");
assert.ok(home.includes('id="nav-study"'), "Main navigation must expose the study hub");
assert.ok(home.includes("./deleted-topic-audit.html"), "Main dashboard must link to the deleted-topic PYQ audit");

assert.ok(home.includes('id="primary-nav-range"') && home.includes("function syncPrimaryNavSlider"), "Horizontal menu slider controls missing");
assert.ok(home.includes("function renderChapterAudit") && home.includes("auditChapterMap"), "Per-chapter deleted-topic/PYQ evidence integration missing");
assert.ok(home.includes("function renderUnmappedAuditRecords"), "Unmapped audit entries must remain visible rather than being discarded");
assert.ok(home.includes("deleted-topic-audit.json") && home.includes("payload.records.length !== 106"), "Main dashboard must load and integrity-check the full audit dataset");
assert.ok(home.includes("No item is a guaranteed safe skip"), "Integrated audit warning must avoid safe-skip claims");
assert.ok(hub.includes('href="./deleted-topic-audit.html"'), "Study hub must link to the deleted-topic PYQ audit");
assert.ok(auditPage.includes("No topic is a guaranteed safe skip"), "Audit must avoid guaranteed skip claims");
assert.ok(auditPage.includes("keyword mentions"), "Audit must disclose keyword-count limitations");
assert.ok(auditPage.includes("id=\"subjectBreakdown\"") && auditPage.includes("function updateEvidenceSummary"), "Audit must show dynamic evidence and subject-level breakdowns");
assert.ok(auditPage.includes("id=\"evUncount\""), "Audit must distinguish uncountable entries from zero matches");
assert.ok(auditPage.includes("preparation of lyophilic and lyophobic sols"), "Audit must flag retained Chemistry practical overlap");
assert.ok(readme.includes("Deleted-topic and PYQ risk audit"), "README must document the deleted-topic audit");
assert.ok(hub.includes('href="./index.html" target="_top"'), "Study hub return link must escape the homepage iframe");
assert.ok(roadmap.includes('href="./study-hub.html" target="_top"'), "Roadmap link to study hub must navigate at top level");
for (const id of ["view-syllabus", "view-tests", "view-analytics", "view-predictor", "view-news", "view-roadmap"]) {
  assert.ok(home.includes(`id="${id}"`), `Existing dashboard view was removed: ${id}`);
}
assert.doesNotMatch(home, /NTA routinely tests|NTA regularly tests|flawless 99\+|GUARANTEED MICRO-TOPICS|NTA BOUNDARY SAFETY NET GUIDELINE/i);
assert.doesNotMatch(home, /legacy|LEGACY GROUP [A-D]/i, "Old chapter highlights should use student-friendly practice labels");
for (const label of ["Chapter Highlights", "Detailed Practice", "Quick-Revision Topics", "Additional Practice", "Independent Practice"]) assert.ok(home.includes(label), `Missing friendly chapter label: ${label}`);
assert.ok(readme.includes("## Setup and local run"), "README setup instructions missing");
assert.ok(readme.includes("## Sources"), "README sources section missing");

// Sanity-check JEE Main +4/-1/0 scoring using the published marking rule.
const sample = { correct: 15, wrong: 5, skipped: 5 };
assert.equal(sample.correct + sample.wrong + sample.skipped, 25);
assert.equal(sample.correct * 4 - sample.wrong, 55);

console.log("PASS: syllabus structure (54 units / 323 prompts / 14-20-20 split)");
console.log("PASS: study-hub JavaScript syntax and required UI controls");
console.log("PASS: home navigation preserves all original dashboard views");
console.log("PASS: deleted-topic audit data (106 rows / 24-32-50 split) and page script");
console.log("PASS: source, README and marking-rule sanity checks");
