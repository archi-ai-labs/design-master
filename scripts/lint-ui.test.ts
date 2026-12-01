/**
 * Tự kiểm lint-ui:
 * 1. Với mỗi check có demo catalog/web/rule-demos/<id>.tsx: check phải báo trong phần Wrong (trước `export function Right`)
 *    và im lặng trong phần Right. Thiếu demo thì bỏ qua, in lý do.
 * 2. Đoạn code mẫu ngắn cho mọi check (kể cả check chưa có demo) và cho comment lint-ui-allow.
 *
 *   npx tsx scripts/lint-ui.test.ts
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { CHECKS, lintUiSource, ruleEnabled, type Finding } from "./lint-ui.ts";

const ROOT_FOR_TEST = join(dirname(fileURLToPath(import.meta.url)), "..");
const DEMOS = join(ROOT_FOR_TEST, "catalog/web/rule-demos");

/** Demo Wrong vi phạm theo cách regex không thấy được: chỉ kiểm phần Right không bị báo nhầm */
const WRONG_NOT_VISIBLE: Record<string, string> = {
  "confirm-delete-and-edit": "Wrong xoá ngay khi bấm ✕, không hỏi gì: thiếu dialog là sự vắng mặt, không có chuỗi nào để dò",
  "example-placeholder": "Wrong bỏ placeholder qua biểu thức `examples ? f.ph : undefined`: không có chữ cố định để so với \"VD:\"",
};

let failed = 0;
const fail = (msg: string) => { failed++; console.log(`✗ ${msg}`); };
const pass = (msg: string) => console.log(`✓ ${msg}`);
const hits = (fs: Finding[], rule: string) => fs.filter((f) => f.rule === rule);

// ── 1. Demo Sai/Đúng ──
console.log("Demo Sai/Đúng (catalog/web/rule-demos):");
for (const rule of Object.keys(CHECKS)) {
  const path = join(DEMOS, `${rule}.tsx`);
  if (!existsSync(path)) { console.log(`- ${rule}: bỏ qua, chưa có demo`); continue; }
  const src = readFileSync(path, "utf8");
  const at = src.indexOf("export function Right");
  if (at < 0) { console.log(`- ${rule}: bỏ qua, demo không có \`export function Right\``); continue; }
  // Mỗi nửa lint như một file riêng; nửa Right giữ số dòng bằng cách thay phần trước bằng dòng trống
  const wrong = hits(lintUiSource(`${rule}.tsx`, src.slice(0, at)), rule);
  const right = hits(lintUiSource(`${rule}.tsx`, src.slice(0, at).replace(/[^\n]/g, "") + src.slice(at)), rule);
  const rightOk = right.length === 0;
  if (!rightOk) fail(`${rule}: Right bị báo nhầm ở dòng ${right.map((f) => f.line).join(", ")}`);
  if (WRONG_NOT_VISIBLE[rule]) {
    if (rightOk) pass(`${rule}: Right sạch; Wrong không dò được bằng regex (${WRONG_NOT_VISIBLE[rule]})${wrong.length ? " — nhưng vẫn bắt được" : ""}`);
  } else if (!wrong.length) fail(`${rule}: không bắt được vi phạm trong Wrong`);
  else if (rightOk) pass(`${rule}: Wrong bị báo (dòng ${wrong.map((f) => f.line).join(", ")}), Right sạch`);
}

// ── 2. Đoạn mẫu ──
interface Case { rule: string; file?: string; bad?: string[]; good?: string[] }
const CASES: Case[] = [
  { rule: "custom-dropdown", bad: [`<select name="kenh"><option>Facebook</option></select>`], good: [`<Select name="kenh" />`, `<selectedcontent></selectedcontent>`] },
  { rule: "visible-focus", file: "a.css", bad: [`button:focus { outline: none; }`, `a { outline:0 }`], good: [`button:focus { outline: none; }\nbutton:focus-visible { outline: 2px solid; }`, `.box { outline: 2px solid; outline-offset: 0; }`] },
  { rule: "visible-focus", bad: [`<button className="px-2 focus:outline-none">x</button>`, `<i style={{ outline: "none" }} />`], good: [`<button className="outline-none focus-visible:ring-2">x</button>`, `<button className="focus:outline-none focus:ring-2">x</button>`, `<i style={{ outline: on ? "2px solid" : "none" }} />`, `<aside tabIndex={-1} style={{ outline: "none" }} />`] },
  { rule: "keyboard-reachable", bad: [`<div onClick={() => go()}>Mở</div>`, `<span role="button" onClick={go}>Mở</span>`, `<button tabIndex={3}>x</button>`, `<div tabindex="2">x</div>`], good: [`<div role="button" tabIndex={0} onClick={go} onKeyDown={key}>Mở</div>`, `<div className="backdrop" onClick={close} />`, `<div onClick={(e) => e.stopPropagation()}>…</div>`, `<li role="option" onClick={pick}>A</li>`, `<button onClick={go}>Mở</button>`, `<div tabIndex={0}>x</div>`, `<div tabIndex={-1}>x</div>`] },
  { rule: "confirm-delete-and-edit", bad: [`if (confirm("Xoá?")) remove();`, `window.confirm("Xoá?")`, `alert("Đã lưu")`], good: [`const confirm = useRef(null);\nconfirm.current?.focus();\nonConfirm();`, `// đừng dùng confirm() hay alert()\nconst url = "https://x.vn"; // confirm( trong comment`, `function confirm(msg) { return open(msg); }`, `class A { confirm(): void { this.open(); } }`, `dialog.confirm("x")`] },
  { rule: "submit-after-required", bad: [`<button type="submit" disabled={!ok}>Lưu</button>`, `<input type="submit" disabled>`], good: [`<button type="submit" aria-disabled={!ok}>Lưu</button>`, `<button type="button" disabled>Lưu</button>`, `<button type="submit" disabled={false}>Lưu</button>`] },
  { rule: "example-placeholder", bad: [`<input placeholder="Nhập email" />`, `<textarea placeholder="Ghi chú"></textarea>`, `<TextField placeholder="Tên" />`], good: [`<input placeholder="VD: ban@congty.vn" />`, `<input type="password" placeholder="Mật khẩu" />`, `<input placeholder={t("ph")} />`, `<input placeholder="" />`] },
  { rule: "allow-zoom", file: "index.html", bad: [`<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1">`, `<meta name="viewport" content="width=device-width, user-scalable=no">`, `<meta name="viewport" content="maximum-scale=1.5">`], good: [`<meta name="viewport" content="width=device-width, initial-scale=1">`, `<meta name="viewport" content="width=device-width, maximum-scale=5">`, `<meta name="viewport" content="maximum-scale=2">`] },
  { rule: "allow-zoom", file: "a.css", bad: [`body { margin: 0; touch-action: none; }`, `html, body { touch-action: none }`], good: [`.map { touch-action: none; }`, `body { touch-action: manipulation; }`, `.body { touch-action: none; }`] },
  { rule: "allow-zoom", bad: [`document.addEventListener("gesturestart", (e) => e.preventDefault());`] },
  { rule: "allow-zoom", file: "layout.ts", bad: [`export const viewport = { width: "device-width", userScalable: false };`, `export const viewport = { maximumScale: 1 };`], good: [`export const viewport = { width: "device-width", maximumScale: 10 };`] },
  { rule: "allow-paste", bad: [`<input onPaste={(e) => e.preventDefault()} />`, `function block(e) { e.preventDefault(); }\nconst x = <input onPaste={block} />;`, `const block = (e) => e.preventDefault();\nconst x = <input onPaste={block} />;`, `el.addEventListener("paste", (e) => { e.preventDefault(); });`], good: [`<input onPaste={(e) => track(e)} />`, `function log(e) { send(e); }\nconst x = <input onPaste={log} />;`, `el.addEventListener("paste", onPaste);\nfunction onPaste(e) { trim(e); }`] },
  { rule: "image-dimensions", bad: [`<img src="a.png" alt="" />`, `<img src="a.png" alt="" width={640} />`, `<img src="a.png" className="w-full h-auto" alt="" />`, `<img src="a.png" alt="" style={{ width: "100%", height: "auto" }} />`, `<video src="a.mp4" controls />`], good: [`<img src="a.png" alt="" width={640} height={360} />`, `<img src="a.png" className="aspect-video w-full" alt="" />`, `<img src="a.png" style={{ aspectRatio: "16 / 9" }} alt="" />`, `<img {...props} />`, `<img src="a.png" className="w-8 h-8" alt="" />`, `<img src="i.svg" alt="" style={{ width: 16, height: 16 }} />`, `<div style={{ aspectRatio: "16 / 9" }}>\n  <img src="a.png" alt="" style={{ width: "100%" }} />\n</div>`, `<video src="a.mp4" width="1280" height="720" />`] },
];

console.log("\nĐoạn mẫu:");
for (const c of CASES) {
  const file = c.file ?? "case.tsx";
  for (const src of c.bad ?? []) if (!hits(lintUiSource(file, src), c.rule).length) fail(`${c.rule} không bắt: ${src}`);
  for (const src of c.good ?? []) { const h = hits(lintUiSource(file, src), c.rule); if (h.length) fail(`${c.rule} báo nhầm: ${src} → ${h[0].message}`); }
}
const caseCount = CASES.reduce((n, c) => n + (c.bad?.length ?? 0) + (c.good?.length ?? 0), 0);
if (!failed) pass(`${caseCount} đoạn mẫu đúng như mong đợi`);

// Comment allow: có lý do thì tắt; thiếu lý do thì vẫn báo nhưng hạ xuống warn
const withReason = lintUiSource("a.tsx", `{/* lint-ui-allow custom-dropdown cần select gốc cho bộ chọn ngày iOS */}\n<select />`);
if (withReason.length) fail(`allow có lý do vẫn bị báo: ${JSON.stringify(withReason)}`); else pass("lint-ui-allow có lý do: tắt lỗi");
const noReason = lintUiSource("a.tsx", `// lint-ui-allow custom-dropdown\n<select />`);
if (noReason.length !== 1 || noReason[0].severity !== "warn") fail(`allow thiếu lý do phải còn 1 warn: ${JSON.stringify(noReason)}`); else pass("lint-ui-allow thiếu lý do: còn báo, hạ xuống warn");
const html = lintUiSource("a.html", `<!-- lint-ui-allow allow-zoom kiosk toàn màn hình -->\n<meta name="viewport" content="maximum-scale=1">`);
if (html.length) fail("allow dạng <!-- --> không tác dụng"); else pass("lint-ui-allow dạng <!-- -->: tắt lỗi");
const fileAllow = lintUiSource("a.tsx", `// lint-ui-allow-file image-dimensions ảnh đại diện có khung cố định ở CSS\n<img src="a" />\n<img src="b" />`);
if (fileAllow.length) fail("lint-ui-allow-file không tác dụng"); else pass("lint-ui-allow-file: tắt cho cả file");

// Trong skill: luật chỉ bật khi quy tắc đã vào skill (references/rules/<id>.md); trong repo (refDir null) bật hết
{
  const ref = join(ROOT_FOR_TEST, "skill", "dm-web", "references", "rules");
  const inSkill = (id: string) => ruleEnabled(ref, id);
  if (!ruleEnabled(null, "allow-zoom")) fail("trong repo phải bật mọi luật");
  else if (!inSkill("custom-dropdown")) fail("custom-dropdown đã duyệt mà không bật trong skill");
  else if (existsSync(join(ref, "allow-zoom.md")) !== inSkill("allow-zoom")) fail("allow-zoom phải theo đúng việc có file quy tắc trong skill");
  else pass(`luật theo quy tắc trong skill: custom-dropdown bật, allow-zoom ${inSkill("allow-zoom") ? "bật (đã duyệt)" : "tắt (chưa duyệt)"}`);
}

console.log(failed ? `\n${failed} lỗi` : "\nTất cả đạt");
process.exit(failed ? 1 : 0);
