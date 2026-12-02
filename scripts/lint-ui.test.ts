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
  // Các demo dưới dựng Sai/Đúng từ cùng một component, khác nhau ở giá trị prop: muốn thấy phải chạy code, regex không thấy
  "alt-text-for-meaning": "alt lấy từ prop `alt={alts.logo}`: giá trị Sai (tên file, \"ảnh\") nằm trong object truyền vào",
  "headings-in-order": "cấp tiêu đề là prop `as={plan.section}`: thẻ h4/h2 chỉ có khi render",
  "right-input-type": "type/autoComplete trải vào bằng `{...f.attrs}`",
  "password-manager-friendly": "type/autoComplete trải vào bằng `{...passAttrs}`",
  "no-spellcheck-codes": "spellCheck trải vào bằng `{...attrs}`",
  "mobile-input-16px": "cỡ chữ là prop `fontSize: inputFont` (14 ở Sai, 16 ở Đúng)",
  "radius-scale": "bo góc là prop `borderRadius: r.card` (24 ở Sai)",
  "safe-area-insets": "khung điện thoại mô phỏng bằng position: absolute, phần đệm là prop",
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
  { rule: "entry-form-in-dialog", bad: [`<Disclosure label="Thêm việc" wide>\n  <ActionForm action={add}>…</ActionForm>\n</Disclosure>`, `<details><summary>Thêm kênh</summary><form>…</form></details>`, `{open && (\n  <form onSubmit={save}>…</form>\n)}`, `{showForm ? <NewTaskForm /> : null}`], good: [`{open && (\n  <dialog open>\n    <form method="dialog">…</form>\n  </dialog>\n)}`, `{open && <UpdateDialog onClose={close} />}`, `<dialog ref={ref}>\n  {open && (\n    <ActionForm action={save}>…</ActionForm>\n  )}\n</dialog>`, `{open && <Drawer><ActionForm action={a} /></Drawer>}`, `{editing && <form onSubmit={rename}><input /></form>}`, `<Disclosure label="Chi tiết"><p>Mô tả</p></Disclosure>`, `<Accordion title="Hỏi đáp" />`, `<FormGrid cols={2}>…</FormGrid>`, `{open && <ul role="listbox">…</ul>}`] },
  { rule: "image-dimensions", bad: [`<img src="a.png" alt="" />`, `<img src="a.png" alt="" width={640} />`, `<img src="a.png" className="w-full h-auto" alt="" />`, `<img src="a.png" alt="" style={{ width: "100%", height: "auto" }} />`, `<video src="a.mp4" controls />`], good: [`<img src="a.png" alt="" width={640} height={360} />`, `<img src="a.png" className="aspect-video w-full" alt="" />`, `<img src="a.png" style={{ aspectRatio: "16 / 9" }} alt="" />`, `<img {...props} />`, `<img src="a.png" className="w-8 h-8" alt="" />`, `<img src="i.svg" alt="" style={{ width: 16, height: 16 }} />`, `<div style={{ aspectRatio: "16 / 9" }}>\n  <img src="a.png" alt="" style={{ width: "100%" }} />\n</div>`, `<video src="a.mp4" width="1280" height="720" />`] },
  { rule: "alt-text-for-meaning", bad: [`<img src="a.png" width={1} height={1} />`, `<img src="a.png" alt="cover.png" />`, `<img src="a.png" alt="ảnh" />`], good: [`<img src="a.png" alt="" />`, `<img src="a.png" alt="Bìa khoá IELTS" />`, `<img src="a.png" alt={t.cover} />`, `<img {...props} />`, `<Image src="a.png" />`] },
  { rule: "link-vs-button", bad: [`<a onClick={open}>Xem</a>`, `<a href="#" onClick={open}>Xem</a>`, `<a href="javascript:void(0)">Xem</a>`, `<button onClick={() => router.push("/bai")}>Mở</button>`, `const go = () => { navigate("/bai"); };\nconst x = <button onClick={go}>Mở</button>;`, `<button onClick={() => (window.location.href = "/x")}>Mở</button>`], good: [`<a href="/bai">Xem</a>`, `<a href="#noi-dung">Bỏ qua</a>`, `<a name="top"></a>`, `<button onClick={save}>Lưu</button>`, `<button onClick={() => setOpen(true)}>Mở</button>`, `<a {...linkProps} />`] },
  { rule: "headings-in-order", bad: [`function Page() {\n  return <><h1>A</h1><h3>B</h3></>;\n}`, `<h2>Phần</h2>\n<p>x</p>\n<h4>Con</h4>`], good: [`<h1>A</h1><h2>B</h2><h3>C</h3><h2>D</h2>`, `function A() { return <h2>x</h2>; }\nfunction Card() { return <h4>y</h4>; }`, `<h2>Trang</h2>\n<div role="dialog"><h4>Hỏi</h4></div>`, `<h3>Thẻ</h3>`] },
  { rule: "right-input-type", bad: [`<input name="email" />`, `<input type="text" name="phone" />`, `<input id="sdt" />`, `<input name="website" type="text" />`, `<input name="otp" />`, `<input type="number" name="qty" />`], good: [`<input type="email" name="email" />`, `<input type="tel" name="phone" />`, `<input type="url" name="website" />`, `<input name="otp" inputMode="numeric" autoComplete="one-time-code" />`, `<input name="telegram" />`, `<input type={f.type} name="email" />`, `<input type="checkbox" name="emailOptIn" />`, `<textarea name="email-body"></textarea>`] },
  { rule: "password-manager-friendly", bad: [`<input type="password" name="password" />`, `<input type="password" autoComplete="off" />`, `<input name="username" autoComplete="off" />`], good: [`<input type="password" autoComplete="current-password" />`, `<input type="password" autocomplete="new-password">`, `<input name="note" autoComplete="off" />`] },
  { rule: "no-spellcheck-codes", bad: [`<input name="username" />`, `<input name="coupon_code" type="text" />`, `<input id="userName" />`, `<input name="slug" spellCheck />`], good: [`<input name="username" spellCheck={false} autoCapitalize="none" autoCorrect="off" />`, `<input name="coupon" spellcheck="false">`, `<input name="title" />`, `<input type="email" name="username" />`, `<textarea name="code"></textarea>`] },
  { rule: "mobile-input-16px", file: "a.css", bad: [`input { font-size: 14px; }`, `.form textarea, .x { font: 600 13px/1.4 sans-serif; }`, `input { font-size: .875rem }`], good: [`input { font-size: 16px; }`, `input { font-size: 14px; }\n@media (max-width: 640px) { input, textarea { font-size: 16px } }`, `@media (min-width: 1024px) { input { font-size: 14px } }`, `input::placeholder { font-size: 13px }`, `input[type="checkbox"] { font-size: 12px }`, `label { font-size: 13px }`] },
  { rule: "mobile-input-16px", bad: [`<input style={{ fontSize: 14 }} />`, `<input className="text-sm px-2" />`, `<textarea className="text-[13px]" />`], good: [`<input style={{ fontSize: 16 }} />`, `<input className="text-base sm:text-sm" />`, `<input type="checkbox" className="text-sm" />`] },
  { rule: "no-default-gradient", file: "a.css", bad: [`.hero { background: linear-gradient(135deg, #6366f1, #ec4899); }`, `.btn { background-image: radial-gradient(circle, #a855f7, #3b82f6) }`, `.t { background-clip: text; }`], good: [`.fade { mask-image: linear-gradient(to bottom, #000 80%, transparent); }`, `.skeleton { background: linear-gradient(90deg, #eee, #f5f5f5, #eee); }`, `.edge { background: linear-gradient(to right, #fff, transparent); }`, `.hero { background: #f4f4f5; }`] },
  { rule: "no-default-gradient", bad: [`<div className="bg-gradient-to-r from-indigo-500 to-pink-500" />`, `<div style={{ background: "linear-gradient(90deg, #6366f1, #a855f7)" }} />`, `<h1 className="bg-clip-text text-transparent">x</h1>`], good: [`<div className="bg-zinc-100" />`, `<div className="skeleton bg-gradient-to-r from-zinc-100 to-zinc-200" />`, `<div style={{ WebkitMaskImage: "linear-gradient(#000, transparent)" }} />`] },
  { rule: "no-glow-affordance", file: "a.css", bad: [`.btn { box-shadow: 0 0 20px rgba(99, 102, 241, .6); }`, `.dot { box-shadow: 0 0 12px #22c55e, 0 1px 2px #0002; }`, `.b { filter: drop-shadow(0 0 10px hotpink); }`], good: [`.card { box-shadow: 0 4px 12px rgb(16 24 40 / .12); }`, `.pop { box-shadow: 0 0 24px rgba(0,0,0,.2); }`, `.btn:focus-visible { box-shadow: 0 0 0 3px #6366f1; }`, `.i:focus-visible {\n  outline: 0;\n  box-shadow: 0 0 12px #6366f1;\n}`, `.x { box-shadow: 0 0 16px var(--accent); }`, `.y { box-shadow: inset 0 0 12px #f00; }`] },
  { rule: "no-glow-affordance", bad: [`<button className="shadow-lg shadow-indigo-500/50">Tạo</button>`, `<div className="shadow-[0_0_20px_rgba(99,102,241,.6)]" />`, `<span style={{ boxShadow: "0 0 10px #ec4899" }} />`], good: [`<div className="shadow-md" />`, `<div className="shadow-black/20" />`, `<button className="focus-visible:shadow-indigo-500/50">x</button>`] },
  { rule: "z-index-scale", file: "a.css", bad: [`.h { z-index: 9999; }`, `.t { z-index: 1000 }`], good: [`.h { z-index: var(--z-sticky); }`, `.i { z-index: 2; }`, `.m { z-index: 400 }`] },
  { rule: "z-index-scale", bad: [`<div className="z-[9999]" />`, `<div style={{ zIndex: 99999 }} />`, `const Z = { header: 9999 };\nconst s = { zIndex: Z.header };`], good: [`<div className="z-50" />`, `<div style={{ zIndex: Z.modal }} />`, `const price = 9999;`] },
  { rule: "radius-scale", file: "a.css", bad: [`.card { border-radius: 24px; }`, `.sheet { border-radius: 20px 20px 0 0 }`, `.b { border-radius: 1.5rem }`], good: [`.card { border-radius: 12px; }`, `.pill { border-radius: 999px; }`, `.av { border-radius: 50%; }`, `.c { border-radius: var(--r-lg); }`] },
  { rule: "radius-scale", bad: [`<div className="rounded-3xl p-4" />`, `<div className="rounded-2xl" />`, `<div className="rounded-t-[24px]" />`, `<div style={{ borderRadius: 24, padding: 12 }} />`], good: [`<div className="rounded-lg" />`, `<img className="rounded-full" />`, `<div className="rounded-[12px]" />`, `<span style={{ width: 40, height: 40, borderRadius: 20 }} />`, `<span style={{ borderRadius: 999 }} />`] },
  { rule: "one-ui-language", bad: [`<p>Bài đăng</p>\n<button>Save</button>`, `<p>Bài đăng</p>\n<button aria-label="Close">✕</button>`, `<p>Bài đăng</p>\n<button>✕ Cancel</button>`, `const L = { title: "Thêm kênh", save: "Save" };`, `<p>Đăng</p><input placeholder="Search" />`], good: [`<p>Post</p>\n<button>Save</button>`, `<p>Bài đăng</p>\n<button>Lưu</button>`, `<p>Bài đăng trên TikTok</p>\n<span>YouTube</span>`] },
  { rule: "vi-number-date-format", bad: [`<p>Doanh số</p>\n{n.toLocaleString()}`, `<p>Ngày đăng</p>\n{d.toLocaleDateString("en-US")}`, `const t = "Doanh số";\nconst f = new Intl.NumberFormat();`, `const t = "Ngày đăng";\nconst fmt = new Intl.DateTimeFormat("vi-VN", { dateStyle: "short" });`], good: [`<p>Doanh số</p>\n{n.toLocaleString("vi-VN")}`, `<p>Revenue</p>\n{n.toLocaleString()}`, `<p>Ngày</p>\n{new Intl.DateTimeFormat("vi-VN", { day: "2-digit" }).format(d)}`, `<p>Ngày</p>\n{d.toLocaleDateString(locale)}`] },
  { rule: "ellipsis-char", bad: [`<button>Đang lưu...</button>`, `const label = "Đổi tên...";`, `<span>{"..."}</span>`, `<p>Chờ ...</p>`], good: [`<button>Đang lưu…</button>`, `<Comp {...props} />`, `const a = [...xs, ...ys];`, `function f(...args) { return g(...args); }`, `import x from "../a";`, `<input placeholder="Tìm..." />`, `console.log("loading...");`, `type T = [...A, B];`] },
  { rule: "decorative-icons-hidden", bad: [`<button><svg viewBox="0 0 16 16"><path d="M0" /></svg> Lưu</button>`, `<button>＋ Tạo bài</button>`, `<a href="/r">Xem báo cáo →</a>`, `<h2>📅 Lịch đăng</h2>`, `<button>✎</button>`], good: [`<svg aria-hidden="true" viewBox="0 0 1 1" />`, `<svg role="img" aria-label="Facebook" />`, `<svg viewBox="0 0 1 1"><title>Biểu đồ</title></svg>`, `<span aria-hidden="true"><svg viewBox="0 0 1 1" /></span>`, `<button><span aria-hidden="true">＋ </span>Tạo bài</button>`, `<button aria-label="Sửa bài">✎</button>`, `<p>✓ Đã lưu</p>`, `<button>Lưu</button>`] },
  { rule: "safe-area-insets", file: "a.css", bad: [`.bar { position: fixed; bottom: 0; left: 0; right: 0; padding: 12px; }`], good: [`.bar { position: fixed; bottom: 0; padding-bottom: calc(12px + env(safe-area-inset-bottom)); }`, `.overlay { position: fixed; top: 0; bottom: 0; }`, `.fab { position: fixed; bottom: 16px; }`, `.x { position: sticky; bottom: 0; }`] },
  { rule: "safe-area-insets", bad: [`<nav className="fixed bottom-0 inset-x-0 p-3" />`, `<div style={{ position: "fixed", bottom: 0, left: 0, right: 0 }} />`], good: [`<nav className="fixed bottom-0 inset-x-0 pb-[env(safe-area-inset-bottom)]" />`, `<div className="fixed inset-0 bg-black/40" />`, `<div style={{ position: "fixed", inset: 0 }} />`, `<div style={{ position: "absolute", bottom: 0 }} />`] },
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
const fileAllow = lintUiSource("a.tsx", `// lint-ui-allow-file image-dimensions ảnh đại diện có khung cố định ở CSS\n<img src="a" alt="" />\n<img src="b" alt="" />`);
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
