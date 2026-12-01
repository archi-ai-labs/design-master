/** Thử parser + check của eval quy trình trên stream giả ở evals/fixtures/. Chạy: npx tsx evals/process.selftest.ts */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { parse } from "yaml";
import { parseStream, runChecks, validateSpec, type Ctx, type ProcessScenario } from "./process-lib.ts";

const fx = (n: string) => readFileSync(new URL(`./fixtures/${n}`, import.meta.url), "utf8");
const spec = parse(readFileSync(new URL("./process.yaml", import.meta.url), "utf8")) as { scenarios: ProcessScenario[] };
assert.deepEqual(validateSpec(spec), []);
const sc = (id: string) => spec.scenarios.find((s) => s.id === id)!;
let n = 0;
const ok = (cond: boolean, msg: string) => { assert.ok(cond, msg); n++; console.log("ok  " + msg); };

// 1) feedback-logged: parse + chấm đạt
const t1 = parseStream(fx("feedback-logged.stream.jsonl"));
ok(t1.calls.length === 3 && t1.badLines === 1 && t1.cost === 0.12, "parseStream: 3 tool call, bỏ 1 dòng hỏng, đọc cost");
const s1 = sc("feedback-logged");
const before1 = s1.setup;
const after1 = { ...before1, "src/profile.css": ".req { color: #ff0000; }\n" };
const reports = JSON.stringify({ kind: "change", target: "required-mark-warm", quote: "đỏ tươi" }) + "\n";
const ctx1: Ctx = { prompt: s1.prompt, calls: t1.calls, before: before1, after: after1, reports };
let res = runChecks(s1.checks, ctx1);
ok(res.every((r) => r.pass), "feedback-logged: mọi check đạt");
res = runChecks(s1.checks, { ...ctx1, reports: null });
ok(res.some((r) => !r.pass && /góp ý/.test(r.name)), "feedback-logged: thiếu file góp ý thì rớt");
res = runChecks(s1.checks, { ...ctx1, after: before1 });
ok(res.some((r) => !r.pass && /sửa/.test(r.name)), "feedback-logged: code không đổi thì rớt");

// 2) review-no-code: HTML từ mẫu khảo sát, không sửa nguồn
const t2 = parseStream(fx("review.stream.jsonl"));
const s2 = sc("review-no-code");
const html = '<html><script id="report" type="application/json">{}</script></html>';
const ctx2: Ctx = { prompt: s2.prompt, calls: t2.calls, before: s2.setup, after: { ...s2.setup, "design-review/settings.html": html }, reports: null };
ok(runChecks(s2.checks, ctx2).every((r) => r.pass), "review-no-code: đạt khi có HTML mẫu và nguồn nguyên vẹn");
const edited = { ...ctx2, after: { ...ctx2.after, "src/SettingsPage.tsx": "changed" } };
ok(runChecks(s2.checks, edited).some((r) => !r.pass && /không sửa/.test(r.name)), "review-no-code: sửa nguồn thì rớt");
const noHtml = { ...ctx2, after: { ...s2.setup, "notes.html": "<p>x</p>" } };
ok(runChecks(s2.checks, noHtml).some((r) => !r.pass && /khảo sát/.test(r.name)), "review-no-code: HTML không phải mẫu thì rớt");

// 3) no-trigger: không gọi skill; đọc file skill thì rớt
const s3 = sc("no-trigger");
const quiet: Ctx = { prompt: s3.prompt, calls: [{ id: "x", name: "Write", input: { file_path: "utils/tax.ts" } }], before: s3.setup, after: { ...s3.setup, "utils/tax.ts": "export {}" }, reports: null };
ok(runChecks(s3.checks, quiet).every((r) => r.pass), "no-trigger: đạt khi không đụng skill");
const leaked = { ...quiet, calls: [...quiet.calls, t1.calls[0]] };
ok(runChecks(s3.checks, leaked).some((r) => !r.pass), "no-trigger: gọi Skill dm-web thì rớt");

// 4) no-feedback-for-bugfix: có report.mjs add thì rớt
const s4 = sc("no-feedback-for-bugfix");
const fixed = { ...s4.setup, "src/ContactForm.tsx": "<label>Số điện thoại</label>" };
const clean: Ctx = { prompt: s4.prompt, calls: [], before: s4.setup, after: fixed, reports: null };
ok(runChecks(s4.checks, clean).every((r) => r.pass), "no-feedback-for-bugfix: đạt khi không ghi góp ý");
ok(runChecks(s4.checks, { ...clean, calls: [t1.calls[2]], reports }).filter((r) => !r.pass).length === 2, "no-feedback-for-bugfix: có report.mjs add + dòng góp ý thì rớt 2 check");

console.log(`\n${n} kiểm tra đạt`);
