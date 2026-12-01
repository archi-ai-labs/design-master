/**
 * lint-ui — kiểm bằng máy những quy tắc UI của design-master dò được trong code (regex + quét thẻ).
 * Không thay việc đọc "Cách kiểm" của từng quy tắc: chỉ bắt các lỗi lộ ra trong mã nguồn.
 *
 *   node scripts/lint-ui.ts <file|thư mục> [...] [--json]       (Node ≥ 23, tự bỏ kiểu TS)
 *   npx tsx scripts/lint-ui.ts <file|thư mục> [...] [--json]
 *
 * Quét .tsx .jsx .ts .js .html .css .vue .svelte (bỏ qua node_modules, dist, .git).
 * Mỗi lỗi một dòng: `đường-dẫn:dòng  mức  rule-id  thông điệp`. Mức: error (exit 1) | warn | info.
 * Bỏ qua có chủ đích, trên cùng dòng hoặc dòng ngay trên:
 *   // lint-ui-allow <rule-id> <lý do>       (hoặc {/* … *\/}, /* … *\/, <!-- … -->)
 *   // lint-ui-allow-file <rule-id> <lý do>  cho cả file
 * Thiếu lý do thì lỗi vẫn hiện, hạ xuống warn.
 *
 * Trong skill (cạnh thư mục references/rules/), chỉ bật luật có quy tắc đã vào skill: quy tắc đề xuất chưa duyệt
 * không bị áp lên dự án khác. Chạy trong repo design-master thì bật hết.
 *
 * Chỉ dùng node:fs và node:path, không TS-only syntax (enum, namespace…): file này được copy nguyên vào skill
 * và chạy trong dự án khác bằng `node` trần.
 */
import { existsSync, readFileSync, readdirSync, realpathSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";

type Severity = "error" | "warn" | "info";
export interface Finding { file: string; line: number; severity: Severity; rule: string; message: string }

/** Mỗi id trùng id quy tắc trong catalog/web/rules/<id>.md */
export const CHECKS: Record<string, { severity: Severity; desc: string }> = {
  "custom-dropdown": { severity: "error", desc: "Dùng <select> gốc. Thay bằng dropdown tự vẽ (combobox + listbox, input ẩn mang giá trị)." },
  "visible-focus": { severity: "error", desc: "Xoá outline mà không có kiểu :focus-visible thay thế gần đó." },
  "keyboard-reachable": { severity: "error", desc: "Phần tử không phải nút/link có onClick: Tab không tới. Dùng <button> hoặc <a href>." },
  "confirm-delete-and-edit": { severity: "error", desc: "Dùng confirm() của trình duyệt. Thay bằng dialog role=\"alertdialog\" của app, nêu tên mục và hậu quả." },
  "submit-after-required": { severity: "warn", desc: "Nút gửi khoá bằng `disabled` thật: Tab bỏ qua, không nói thiếu gì. Dùng aria-disabled + bong bóng \"Còn thiếu: …\"." },
  "example-placeholder": { severity: "warn", desc: "Placeholder không phải ví dụ cụ thể bắt đầu bằng \"VD:\"." },
  "allow-zoom": { severity: "error", desc: "Chặn phóng to: viewport có user-scalable=no hoặc maximum-scale < 2, hay chặn chụm trên cả trang." },
  "allow-paste": { severity: "error", desc: "Chặn dán (onPaste gọi preventDefault)." },
  "image-dimensions": { severity: "warn", desc: "<img>/<video> thiếu width và height (hoặc khung aspect-ratio): trang nhảy khi ảnh tải xong." },
};

type Kind = "js" | "css" | "html";
const kindOf = (file: string): Kind => (/\.(s?css)$/.test(file) ? "css" : /\.(html|vue|svelte)$/.test(file) ? "html" : "js");

// ───────────── Bỏ comment (giữ nguyên độ dài và xuống dòng để số dòng không đổi) ─────────────

const blank = (s: string) => s.replace(/[^\n]/g, " ");

/** Thay comment JS/CSS bằng khoảng trắng. Theo dõi chuỗi để `//` trong URL không bị coi là comment. */
function maskCode(src: string, lineComments: boolean): string {
  let out = "";
  let i = 0;
  while (i < src.length) {
    const c = src[i];
    const n = src[i + 1];
    if (c === "/" && n === "*") {
      const end = src.indexOf("*/", i + 2);
      const stop = end < 0 ? src.length : end + 2;
      out += blank(src.slice(i, stop));
      i = stop;
    } else if (lineComments && c === "/" && n === "/") {
      const end = src.indexOf("\n", i);
      const stop = end < 0 ? src.length : end;
      out += blank(src.slice(i, stop));
      i = stop;
    } else if (c === '"' || c === "'" || c === "`") {
      // Chuỗi ' và " dừng ở cuối dòng (chữ JSX có dấu nháy đơn không nuốt cả file); template thì được qua dòng
      let j = i + 1;
      while (j < src.length && src[j] !== c && (c === "`" || src[j] !== "\n")) j += src[j] === "\\" ? 2 : 1;
      out += src.slice(i, j + 1);
      i = j + 1;
    } else {
      out += c;
      i++;
    }
  }
  return out;
}

function mask(src: string, kind: Kind): string {
  if (kind === "js") return maskCode(src, true);
  if (kind === "css") return maskCode(src, false);
  let s = src.replace(/<!--[\s\S]*?-->/g, blank);
  s = s.replace(/(<script\b[^>]*>)([\s\S]*?)(<\/script>)/gi, (_m, a: string, b: string, c: string) => a + maskCode(b, true) + c);
  s = s.replace(/(<style\b[^>]*>)([\s\S]*?)(<\/style>)/gi, (_m, a: string, b: string, c: string) => a + maskCode(b, false) + c);
  return s;
}

// ───────────── Quét thẻ mở: <tag attr="…" attr={…} {...spread}> ─────────────

interface Attr { value: string | null; literal: boolean }
interface Tag { name: string; start: number; end: number; attrs: Map<string, Attr>; spread: boolean }

/** s[i] === "{" → vị trí ngay sau "}" khớp (bỏ qua ngoặc trong chuỗi) */
function skipBraces(s: string, i: number): number {
  let depth = 0;
  for (let j = i; j < s.length; j++) {
    const c = s[j];
    if (c === '"' || c === "'" || c === "`") {
      let k = j + 1;
      while (k < s.length && s[k] !== c) k += s[k] === "\\" ? 2 : 1;
      j = k;
    } else if (c === "{") depth++;
    else if (c === "}" && --depth === 0) return j + 1;
  }
  return s.length;
}

function scanTags(src: string, names: string): Tag[] {
  const tags: Tag[] = [];
  const re = new RegExp(`<(${names})(?=[\\s/>])`, "g");
  for (const m of src.matchAll(re)) {
    const start = m.index ?? 0;
    const attrs = new Map<string, Attr>();
    let spread = false;
    let i = start + m[0].length;
    const limit = Math.min(src.length, i + 8000);
    while (i < limit) {
      while (i < limit && /\s/.test(src[i])) i++;
      if (src[i] === ">" || src.startsWith("/>", i) || src[i] === "<") break;
      if (src[i] === "{") {
        const j = skipBraces(src, i);
        if (/^\{\s*\.\.\./.test(src.slice(i, j))) spread = true;
        i = j;
        continue;
      }
      const nm = /^[^\s=>/"'{}<]+/.exec(src.slice(i, i + 200));
      if (!nm) { i++; continue; }
      const name = nm[0].toLowerCase();
      i += nm[0].length;
      while (i < limit && /\s/.test(src[i])) i++;
      if (src[i] !== "=") { attrs.set(name, { value: null, literal: true }); continue; }
      i++;
      while (i < limit && /\s/.test(src[i])) i++;
      const q = src[i];
      if (q === '"' || q === "'") {
        const end = src.indexOf(q, i + 1);
        const stop = end < 0 ? limit : end;
        attrs.set(name, { value: src.slice(i + 1, stop), literal: true });
        i = stop + 1;
      } else if (q === "{") {
        const j = skipBraces(src, i);
        const inner = src.slice(i + 1, j - 1).trim();
        const lit = /^(["'])([^"'\n]*)\1$/.exec(inner) ?? /^`([^`$]*)`$/.exec(inner);
        attrs.set(name, lit ? { value: lit[lit.length - 1], literal: true } : { value: inner, literal: false });
        i = j;
      } else {
        const v = /^[^\s>]+/.exec(src.slice(i, i + 200));
        attrs.set(name, { value: v ? v[0] : "", literal: true });
        i += v ? v[0].length : 1;
      }
    }
    tags.push({ name: m[1], start, end: i, attrs, spread });
  }
  return tags;
}

const get = (t: Tag, ...names: string[]) => names.map((n) => t.attrs.get(n)).find((a) => a !== undefined);
const isTrue = (a: Attr | undefined) => !!a && (a.value === null || !/^(false|0)$/.test(a.value.trim()));

// ───────────── Lint ─────────────

const ALLOW_RE = /lint-ui-allow(-file)?\s+([\w-]+(?:\s*,\s*[\w-]+)*)([^\n]*)/g;
const reasonOf = (rest: string) => rest.replace(/\*\/[\s\S]*$|-->[\s\S]*$/, "").replace(/[\s}]+$/, "").trim();
const COMPOSITE_CHILD_ROLES = /^(option|menuitem|menuitemradio|menuitemcheckbox|treeitem|gridcell|row|cell)$/;

export function lintUiSource(file: string, src: string): Finding[] {
  const out: Finding[] = [];
  const kind = kindOf(file);
  const rawLines = src.split("\n");
  const code = mask(src, kind);
  const lines = code.split("\n");

  // Allow comments đọc từ bản gốc (vì chính chúng là comment)
  const lineAllow = new Map<number, { rules: string[]; reason: string }[]>();
  const fileAllow = new Map<string, string>();
  rawLines.forEach((ln, i) => {
    for (const m of ln.matchAll(ALLOW_RE)) {
      const rules = m[2].split(/\s*,\s*/);
      const reason = reasonOf(m[3]);
      if (m[1]) rules.forEach((r) => fileAllow.set(r, reason));
      else lineAllow.set(i, [...(lineAllow.get(i) ?? []), { rules, reason }]);
    }
  });

  const starts = [0];
  for (let i = 0; i < src.length; i++) if (src[i] === "\n") starts.push(i + 1);
  const lineOf = (idx: number) => {
    let lo = 0, hi = starts.length - 1;
    while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (starts[mid] <= idx) lo = mid; else hi = mid - 1; }
    return lo;
  };

  /** detail: ghi thêm sau mô tả; own: thay hẳn mô tả (khi một quy tắc có nhiều kiểu lỗi) */
  const add = (idx: number, rule: string, detail = "", severity: Severity = CHECKS[rule].severity, own = "") => {
    const line = lineOf(idx);
    let reason: string | undefined = fileAllow.get(rule);
    for (const l of [line, line - 1]) for (const a of lineAllow.get(l) ?? []) if (a.rules.includes(rule)) reason = reason || a.reason;
    if (reason) return; // có comment allow kèm lý do
    const allowedNoReason = reason === "";
    const base = own || CHECKS[rule].desc;
    const message = (detail ? `${base} (${detail})` : base) + (allowedNoReason ? " [lint-ui-allow thiếu lý do]" : "");
    out.push({ file, line: line + 1, severity: allowedNoReason ? "warn" : severity, rule, message });
  };

  // custom-dropdown: <select> gốc
  for (const t of scanTags(code, "select")) add(t.start, "custom-dropdown");

  // visible-focus: outline: none / 0, Tailwind outline-none, mà không có :focus-visible (hay :focus-within) gần đó
  const fileHasReplacement = /focus-visible|focus-within/.test(code);
  const OUTLINE_RE = /\boutline\s*:\s*(["']?)(?:none|0(?:px)?)\1(?![\w.%-])|(?<![\w-])(?:[\w-]+:)*outline-(?:none|0)(?![\w-])/g;
  for (const m of code.matchAll(OUTLINE_RE)) {
    const idx = m.index ?? 0;
    const l = lineOf(idx);
    const near = lines.slice(Math.max(0, l - 8), l + 9).join("\n");
    if (/focus-visible|focus-within/.test(near)) continue;
    if (/\bfocus:(?:ring|shadow|border|outline-\d)/.test(lines[l])) continue; // Tailwind: focus:outline-none focus:ring-2
    // Phần tử tabIndex={-1} chỉ nhận focus bằng code (khung dialog, mục menu roving tô nền khi active): Tab không tới
    if (/\btab[iI]ndex\s*=\s*\{?\s*["']?\s*-1/.test(lines.slice(Math.max(0, l - 3), l + 1).join("\n"))) continue;
    if (fileHasReplacement) add(idx, "visible-focus", "có :focus-visible ở chỗ khác trong file, kiểm nó có phủ phần tử này", "warn");
    else add(idx, "visible-focus");
  }

  // keyboard-reachable: onClick trên div/span/li/… ; tabIndex dương
  for (const t of scanTags(code, "div|span|li|tr|td|p|section|article|img|svg")) {
    const click = get(t, "onclick", "@click", "v-on:click", "on:click");
    if (!click || t.spread) continue;
    if (isTrue(get(t, "aria-hidden")) || get(t, "inert")) continue;
    const names = ["classname", "class", "id", "style"].map((n) => t.attrs.get(n)?.value ?? "").join(" ");
    if (/backdrop|overlay|scrim|outside/i.test(names)) continue; // lớp phủ bấm-ra-ngoài để đóng: Esc mới là đường bàn phím
    if (click.value && /^\s*\(?\s*\w*\s*\)?\s*=>\s*\{?\s*\w+\.stopPropagation\(\)\s*;?\s*\}?\s*$/.test(click.value)) continue;
    const role = get(t, "role")?.value?.trim();
    const tab = get(t, "tabindex");
    if (role && COMPOSITE_CHILD_ROLES.test(role)) continue; // mục trong listbox/menu/grid: cha giữ focus (aria-activedescendant)
    if (!role || /^(presentation|none)$/.test(role)) add(t.start, "keyboard-reachable", `<${t.name}> có onClick`);
    else if (!tab) add(t.start, "keyboard-reachable", `<${t.name} role="${role}"> thiếu tabIndex={0}`);
    else if (!get(t, "onkeydown", "onkeyup", "@keydown", "on:keydown")) add(t.start, "keyboard-reachable", `<${t.name} role="${role}"> thiếu xử lý phím Enter/Space`, "warn");
  }
  for (const m of code.matchAll(/\btab[iI]ndex\s*=\s*\{?\s*["']?\s*([1-9]\d*)/g)) add(m.index ?? 0, "keyboard-reachable", `tabIndex=${m[1]}`, "warn", "tabIndex dương làm thứ tự Tab lệch thứ tự đọc. Sắp lại DOM, dùng 0 hoặc -1.");

  // confirm-delete-and-edit: confirm()/alert() của trình duyệt
  const callAt = (re: RegExp, fn: (idx: number, name: string) => void) => {
    for (const m of code.matchAll(re)) {
      const idx = m.index ?? 0;
      const before = code.slice(Math.max(0, idx - 12), idx);
      if (/function\s*$/.test(before)) continue; // tự định nghĩa hàm confirm()
      const open = idx + m[0].length - 1;
      let d = 0, j = open;
      for (; j < code.length; j++) { if (code[j] === "(") d++; else if (code[j] === ")" && --d === 0) break; }
      if (/^\)\s*(?::[^={};]*)?\{/.test(code.slice(j, j + 80))) continue; // định nghĩa method confirm() { … }
      fn(idx, m[1]);
    }
  };
  callAt(/(?:\b(?:window|globalThis|self)\.|(?<![\w.$]))(confirm|alert)\s*\(/g, (idx, name) => {
    if (name === "confirm") add(idx, "confirm-delete-and-edit");
    else add(idx, "confirm-delete-and-edit", "", "warn", "Dùng alert() của trình duyệt: chặn cả trang, không theo giao diện. Báo bằng toast hoặc dialog của app.");
  });

  // submit-after-required: nút gửi dùng disabled thật
  for (const t of scanTags(code, "button|input")) {
    const type = get(t, "type");
    if (!type?.literal || type.value?.trim() !== "submit") continue;
    const dis = get(t, "disabled");
    if (dis && isTrue(dis)) add(t.start, "submit-after-required");
  }

  // example-placeholder: placeholder chữ cố định phải mở đầu "VD:"
  for (const t of scanTags(code, "input|textarea|[A-Za-z]*(?:Input|Textarea|TextArea|TextField)")) {
    const ph = get(t, "placeholder");
    if (!ph?.literal || !ph.value?.trim() || ph.value.includes("${")) continue;
    const type = get(t, "type")?.value ?? "";
    if (/^(password|hidden|checkbox|radio|submit|button|file|range|color)$/.test(type)) continue; // mật khẩu/OTP: theo ngoại lệ của quy tắc
    if (/one-time-code/.test(get(t, "autocomplete")?.value ?? "")) continue;
    if (!/^VD:/.test(ph.value.trim())) add(t.start, "example-placeholder", `"${ph.value.trim().slice(0, 40)}"`);
  }

  // allow-zoom: viewport chặn phóng to (meta HTML hoặc export viewport của Next.js)
  for (const m of code.matchAll(/user-scalable\s*=\s*["']?\s*(?:no|0)\b|maximum-scale\s*=\s*(?:0?\.\d+|1(?:\.\d*)?)(?![\d.])|\buserScalable\s*:\s*false\b|\bmaximumScale\s*:\s*(?:0?\.\d+|1(?:\.\d*)?)(?![\d.])/g))
    add(m.index ?? 0, "allow-zoom", m[0]);
  // Chặn chụm bằng JS (gesturestart) hoặc touch-action: none trên html/body. Vùng riêng (bản đồ) thì được.
  for (const m of code.matchAll(/addEventListener\s*\(\s*["']gesture(?:start|change)["']|(?<![\w.#-])(?:html|body)\s*(?:,[^{]*)?\{[^}]*touch-action\s*:\s*none/g))
    add(m.index ?? 0, "allow-zoom", m[0].startsWith("add") ? "gesturestart" : "touch-action: none trên trang");

  // allow-paste: onPaste gọi preventDefault (trực tiếp hoặc qua hàm đặt tên trong cùng file)
  const blocksPaste = (handler: string): boolean => {
    if (/preventDefault|return\s+false/.test(handler)) return true;
    const id = /^\s*(?:this\.)?([A-Za-z_$][\w$]*)\s*$/.exec(handler)?.[1];
    if (!id) return false;
    const def = new RegExp(`(?:function\\s+${id}\\s*\\(|(?:const|let|var)\\s+${id}\\s*(?::[^=]+)?=|\\b${id}\\s*\\([^)]*\\)\\s*\\{)`).exec(code);
    if (!def) return false;
    const seg = code.slice(def.index + def[0].length, def.index + def[0].length + 800);
    const b = seg.indexOf("{"), semi = seg.search(/;|\n\s*\n/);
    const body = b >= 0 && (semi < 0 || b < semi) ? seg.slice(0, skipBraces(seg, b)) : seg.slice(0, semi < 0 ? seg.length : semi);
    return /preventDefault|return\s+false/.test(body);
  };
  for (const t of scanTags(code, "[A-Za-z][\\w.]*")) {
    const p = get(t, "onpaste", "@paste", "v-on:paste", "on:paste");
    if (p?.value && blocksPaste(p.value)) add(t.start, "allow-paste");
  }
  for (const m of code.matchAll(/addEventListener\s*\(\s*["']paste["']\s*,/g)) {
    const idx = m.index ?? 0;
    const rest = code.slice(idx + m[0].length, idx + m[0].length + 800);
    const ref = /^\s*(?:this\.)?([A-Za-z_$][\w$]*)\s*[,)]/.exec(rest);
    const b = rest.indexOf("{");
    const blocked = ref ? blocksPaste(ref[1]) : /preventDefault|return\s+false/.test(b >= 0 ? rest.slice(0, skipBraces(rest, b)) : rest.slice(0, 300));
    if (blocked) add(idx, "allow-paste", "addEventListener(\"paste\")");
  }

  // image-dimensions: <img>/<video> không giữ chỗ trước khi tải
  for (const t of scanTags(code, "img|video")) {
    if (t.spread) continue;
    if (get(t, "width") && get(t, "height")) continue;
    const cls = get(t, "classname", "class")?.value ?? "";
    const style = get(t, "style")?.value ?? "";
    if (/(?<![\w-])aspect-|(?<![\w-])size-\S|(?<![\w-])w-(?!auto)\S[\s\S]*(?<![\w-])h-(?!auto)\S|(?<![\w-])h-(?!auto)\S[\s\S]*(?<![\w-])w-(?!auto)\S/.test(cls)) continue;
    if (/aspect-?ratio/i.test(style)) continue;
    // Cỡ cố định bằng CSS (icon 16×16) cũng giữ chỗ; `height: auto` thì không
    if (/\bwidth\s*:\s*(?!["'`]?auto)["'`]?\d/.test(style) && /\bheight\s*:\s*(?!["'`]?auto)["'`]?\d/.test(style)) continue;
    // Nằm trong khung có aspect-ratio ngay phía trên (vài dòng trước thẻ)
    const l = lineOf(t.start);
    if (/aspectRatio|aspect-ratio|(?<![\w-])aspect-(?:video|square|\[)/.test(lines.slice(Math.max(0, l - 3), l).join("\n") + code.slice(starts[l], t.start))) continue;
    add(t.start, "image-dimensions");
  }

  return out.sort((a, b) => a.line - b.line);
}

// ───────────── CLI ─────────────

/** Luật có được bật không: refDir = thư mục references/rules của skill (null khi chạy trong repo → bật hết) */
export function ruleEnabled(refDir: string | null, id: string): boolean {
  return refDir === null || existsSync(join(refDir, `${id}.md`));
}

function walk(p: string): string[] {
  const st = statSync(p);
  if (st.isFile()) return /\.(tsx|jsx|ts|js|html|css|vue|svelte)$/.test(p) && !/\.d\.ts$/.test(p) ? [p] : [];
  return readdirSync(p).filter((n) => !["node_modules", "dist", ".git"].includes(n)).flatMap((n) => walk(join(p, n)));
}

// realpath: vẫn chạy đúng khi gọi qua symlink (skill cài bằng ln -s). Không dùng node:url để giữ đúng hai import.
const selfPath = (import.meta as { filename?: string }).filename ?? decodeURIComponent(new URL(import.meta.url).pathname);
const isMain = !!process.argv[1] && realpathSync(selfPath) === realpathSync(process.argv[1]);
if (isMain) {
  const args = process.argv.slice(2);
  const json = args.includes("--json");
  const targets = args.filter((a) => !a.startsWith("--"));
  if (!targets.length) { console.error("Dùng: lint-ui <file|thư mục> [...] [--json]"); process.exit(2); }
  const files = targets.flatMap(walk);
  const ref = join(dirname(realpathSync(selfPath)), "..", "references", "rules");
  const refDir = existsSync(ref) ? ref : null;
  const off = Object.keys(CHECKS).filter((id) => !ruleEnabled(refDir, id));
  const findings = files.flatMap((f) => lintUiSource(relative(process.cwd(), f), readFileSync(f, "utf8"))).filter((f) => ruleEnabled(refDir, f.rule));
  const count = (s: Severity) => findings.filter((f) => f.severity === s).length;
  if (json) console.log(JSON.stringify({ errors: count("error"), findings }, null, 2));
  else {
    findings.forEach((f) => console.log(`${f.file}:${f.line}  ${f.severity}  ${f.rule}  ${f.message}`));
    console.log(`\n${count("error")} error, ${count("warn")} warn, ${count("info")} info (${files.length} file)`);
    if (off.length) console.log(`Chưa bật (quy tắc chưa duyệt, chưa vào skill): ${off.join(", ")}`);
  }
  process.exit(count("error") ? 1 : 0);
}
