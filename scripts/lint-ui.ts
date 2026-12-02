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
  "entry-form-in-dialog": { severity: "error", desc: "Form tạo mới/nhập liệu bung tại chỗ trên trang. Mở nó trong dialog, drawer hoặc trang riêng; trang phía sau không xê dịch." },
  "image-dimensions": { severity: "warn", desc: "<img>/<video> thiếu width và height (hoặc khung aspect-ratio): trang nhảy khi ảnh tải xong." },
  "alt-text-for-meaning": { severity: "error", desc: "<img> thiếu thuộc tính alt: trình đọc màn hình đọc tên file. Ảnh trang trí thì alt=\"\"." },
  "link-vs-button": { severity: "error", desc: "Điều hướng phải là <a href> thật; hành động là <button>. Không dùng <a> không href, href=\"#\" hay javascript:." },
  "headings-in-order": { severity: "warn", desc: "Tiêu đề nhảy cấp khi đi xuống: lồng theo cấp, chỉnh cỡ chữ bằng CSS." },
  "right-input-type": { severity: "warn", desc: "Ô nhập sai type/inputMode: bàn phím điện thoại và tự điền không đúng." },
  "password-manager-friendly": { severity: "warn", desc: "Ô đăng nhập không hợp với trình quản lý mật khẩu." },
  "no-spellcheck-codes": { severity: "warn", desc: "Ô tên tài khoản/mã thiếu spellCheck={false} (kèm autoCorrect=\"off\" autoCapitalize=\"none\")." },
  "mobile-input-16px": { severity: "warn", desc: "Chữ trong ô nhập < 16px: Safari iOS tự phóng to khi chạm. Đặt ≥ 16px ở màn hẹp." },
  "no-default-gradient": { severity: "warn", desc: "Gradient trang trí: nền, thẻ, nút dùng màu phẳng từ token. Gradient kỹ thuật (mặt nạ mờ mép, skeleton) thì ghi lint-ui-allow." },
  "no-glow-affordance": { severity: "warn", desc: "Quầng sáng màu quanh phần tử: bóng chỉ để báo lớp, màu xám trung tính. Vòng focus là ngoại lệ." },
  "z-index-scale": { severity: "warn", desc: "z-index số lớn để đè cho chắc: dùng token của thang lớp (dropdown, sticky, overlay, modal, toast)." },
  "radius-scale": { severity: "warn", desc: "Bo góc lớn ngoài thang (sm/md/lg + full): thẻ bo lớn nhất, nút nhỏ hơn, nhãn nhỏ nhất." },
  "one-ui-language": { severity: "warn", desc: "Chữ giao diện tiếng Anh trong giao diện tiếng Việt." },
  "vi-number-date-format": { severity: "warn", desc: "Định dạng số/ngày không theo vi-VN: truyền locale \"vi-VN\" cho toLocale*/Intl." },
  "ellipsis-char": { severity: "warn", desc: "Ba dấu chấm \"...\" trong chữ giao diện: dùng một ký tự \"…\"." },
  "decorative-icons-hidden": { severity: "warn", desc: "<svg> không aria-hidden và không có tên: icon trang trí thì aria-hidden=\"true\", icon mang nghĩa thì role=\"img\" + aria-label." },
  "safe-area-insets": { severity: "warn", desc: "Thanh cố định dính đáy thiếu env(safe-area-inset-bottom)." },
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

  // entry-form-in-dialog: form nằm trong vùng bung tại chỗ (<details>, Disclosure/Accordion…, hoặc {open && (…)}) mà không có dialog bọc
  const FORM_RE = /<(?:form|(?:[A-Z][\w.]*)?Form)(?=[\s/>])/;
  const DIALOG_RE = /<dialog\b|\brole\s*=\s*\{?\s*["'](?:alert)?dialog["']|<(?:[A-Z][\w.]*)?(?:Dialog|Drawer|Sheet|Modal|Popover)(?=[\s/>])|\bshowModal\s*\(/;
  const formAt = (seg: string) => { const f = FORM_RE.exec(seg); return f && !DIALOG_RE.test(seg) ? f.index : -1; };
  // Đang nằm trong một <dialog>/Dialog/Drawer… mở phía trên (khung luôn render, chỉ nội dung có điều kiện)
  const SHELL = "dialog|(?:[A-Z][\\w.]*)?(?:Dialog|Drawer|Sheet|Modal|Popover)";
  const insideShell = (idx: number) => {
    const before = code.slice(0, idx);
    const opens = [...before.matchAll(new RegExp(`<(${SHELL})(?=[\\s>])`, "g"))].length;
    const closes = [...before.matchAll(new RegExp(`</(${SHELL})>`, "g"))].length;
    return opens > closes || /\brole\s*=\s*\{?\s*["'](?:alert)?dialog["']/.test(before.slice(-1500));
  };
  for (const m of code.matchAll(/<(details|(?:[A-Z][\w.]*)?(?:Disclosure|Collapsible|Accordion|Expander|Expandable))(?=[\s>])/g)) {
    const idx = m.index ?? 0;
    const head = scanTags(code.slice(idx), m[1].replace(/[.$]/g, "\\$&"))[0];
    if (!head || code.startsWith("/>", idx + head.end)) continue; // tự đóng: không bọc gì
    const close = code.indexOf(`</${m[1]}>`, idx);
    if (close < 0) continue;
    if (formAt(code.slice(idx + head.end, close)) >= 0) add(idx, "entry-form-in-dialog", `<${m[1]}> bọc form`);
  }
  for (const m of code.matchAll(/\{\s*([\w.$]+)\s*(?:&&|\?)\s*\(?\s*</g)) {
    if (!/open|show|expand|adding|creating|visible/i.test(m[1])) continue; // `editing`: sửa tại chỗ là ngoại lệ của quy tắc
    const idx = m.index ?? 0;
    const seg = code.slice(idx, skipBraces(code, idx));
    const at = formAt(seg);
    if (at >= 0 && !insideShell(idx)) add(idx + at, "entry-form-in-dialog", `form hiện bằng {${m[1]} && …}`, "warn");
  }

  lintMore({ kind, code, lines, lineOf, add });

  return out.sort((a, b) => a.line - b.line);
}

// ───────────── Nhóm check thứ hai: trợ năng thẻ, form, CSS, chữ ─────────────

type Add = (idx: number, rule: string, detail?: string, severity?: Severity, own?: string) => void;
interface Ctx { kind: Kind; code: string; lines: string[]; lineOf: (idx: number) => number; add: Add }

/** Chữ tiếng Việt có dấu: file có chữ này thì coi là giao diện tiếng Việt */
const VI_RE = /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i;
/** "userName", "user_name", "${id}-email" → ["user", "name"], ["id", "email"] */
const words = (s: string) => s.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
const escRe = (s: string) => s.replace(/[$.]/g, "\\$&");

/** Giá trị onClick={tên} → thân hàm cùng tên trong file; còn lại trả nguyên biểu thức */
function handlerText(code: string, v: string): string {
  const id = /^\s*(?:this\.)?([A-Za-z_$][\w$]*)\s*$/.exec(v)?.[1];
  if (!id) return v;
  const def = new RegExp(`(?:function\\s+${escRe(id)}\\s*\\(|(?:const|let|var)\\s+${escRe(id)}\\s*(?::[^=]+)?=)`).exec(code);
  if (!def) return v;
  const seg = code.slice(def.index + def[0].length, def.index + def[0].length + 800);
  const b = seg.indexOf("{"), semi = seg.search(/;|\n\s*\n/);
  return b >= 0 && (semi < 0 || b < semi) ? seg.slice(0, skipBraces(seg, b)) : seg.slice(0, semi < 0 ? seg.length : semi);
}

/** Vùng CSS: cả file .css; <style> trong HTML; <style>{`…`}</style>, css`…`, styled.x`…` trong JS */
function cssRegions(code: string, kind: Kind): { text: string; base: number }[] {
  if (kind === "css") return [{ text: code, base: 0 }];
  const re = kind === "html"
    ? /<style\b[^>]*>([\s\S]*?)<\/style>/gi
    : /(?:<style[^>]*>\s*\{\s*|\bcss\s*|\bstyled(?:\.\w+|\([^)]*\))\s*|\bcreateGlobalStyle\s*)`([^`]*)`/g;
  return [...code.matchAll(re)].map((m) => ({ text: m[1], base: (m.index ?? 0) + m[0].lastIndexOf(m[1]) }));
}

/** Khối CSS lá (không chứa khối con): selector, thân, vị trí đầu thân, các at-rule/selector bao ngoài */
function cssBlocks(text: string, base: number) {
  const out: { sel: string; body: string; at: number; parents: string[] }[] = [];
  const stack: { sel: string; start: number; child: boolean }[] = [];
  let p = 0;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === "{") {
      if (stack.length) stack[stack.length - 1].child = true;
      stack.push({ sel: text.slice(p, i).trim(), start: i + 1, child: false });
      p = i + 1;
    } else if (c === "}") {
      const b = stack.pop();
      if (b && !b.child) out.push({ sel: b.sel, body: text.slice(b.start, i), at: base + b.start, parents: stack.map((s) => s.sel) });
      p = i + 1;
    } else if (c === ";") p = i + 1;
  }
  return out;
}

/** Object {…} bao quanh vị trí idx (lùi tới "{" chưa đóng) */
function enclosingObject(code: string, idx: number): string {
  let d = 0;
  for (let j = idx; j >= Math.max(0, idx - 1500); j--) {
    if (code[j] === "}") d++;
    else if (code[j] === "{" && d-- === 0) return code.slice(j, skipBraces(code, j));
  }
  return code.slice(Math.max(0, idx - 200), idx + 200);
}

/** Tách theo dấu phẩy ngoài ngoặc: "0 0 4px a, 0 0 8px rgb(1,2,3)" → 2 phần */
function splitTop(v: string): string[] {
  const parts: string[] = [];
  let d = 0, from = 0;
  for (let i = 0; i < v.length; i++) {
    if (v[i] === "(") d++;
    else if (v[i] === ")") d--;
    else if (v[i] === "," && d === 0) { parts.push(v.slice(from, i)); from = i + 1; }
  }
  return [...parts, v.slice(from)];
}

/** true = xám/đen/trắng, false = có màu, null = không biết (var(), oklch…) */
function neutralColor(color: string): boolean | null {
  const c = color.trim().toLowerCase();
  if (/^(black|white|gray|grey|silver|transparent|currentcolor)$/.test(c)) return true;
  const hsl = /^hsla?\(\s*[\d.]+(?:deg)?[\s,]+([\d.]+)%/.exec(c);
  if (hsl) return Number(hsl[1]) <= 12;
  let rgb: number[] | null = null;
  const hex = /^#([0-9a-f]{3,8})$/.exec(c);
  if (hex) {
    const h = hex[1].length <= 4 ? hex[1].split("").map((x) => x + x).join("") : hex[1];
    rgb = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
  }
  const fn = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/.exec(c);
  if (fn) rgb = [fn[1], fn[2], fn[3]].map(Number);
  if (rgb) return Math.max(...rgb) - Math.min(...rgb) <= 24;
  if (/^[a-z]+$/.test(c)) return false; // red, indigo, hotpink…
  return null;
}

/** Bóng lệch 0, nhoè ≥ 8px, màu không trung tính → trả phần bóng đó */
function glowIn(value: string): string | null {
  for (const part of splitTop(value)) {
    if (/\binset\b|var\(|okl(?:ch|ab)|\blab\(|\blch\(|color-mix/i.test(part)) continue;
    const color = /rgba?\([^)]*\)|hsla?\([^)]*\)|#[0-9a-f]{3,8}\b|\b(?!px\b|rem\b|em\b|inset\b)[a-z]+\b/i.exec(part)?.[0];
    if (!color || neutralColor(color) !== false) continue;
    const nums = [...part.replace(color, " ").matchAll(/(-?\d*\.?\d+)(px|rem|em)?/g)].map((m) => Number(m[1]) * (m[2] === "rem" || m[2] === "em" ? 16 : 1));
    if (nums.length >= 3 && nums[0] === 0 && nums[1] === 0 && nums[2] >= 8) return part.trim();
  }
  return null;
}

/** Lấy giá trị class/className của một thẻ (cả chuỗi trong cn(…)) */
const classText = (t: Tag) => {
  const a = get(t, "classname", "class");
  if (!a?.value) return "";
  return a.literal ? a.value : [...a.value.matchAll(/(["'`])((?:(?!\1)[^\\]|\\.)*)\1/g)].map((q) => q[2]).join(" ");
};
const unprefixed = (cls: string) => cls.split(/\s+/).filter((c) => c && !c.includes(":"));

/** s[i] === "(" → vị trí sau ")" khớp */
function skipParens(s: string, i: number): number {
  let d = 0;
  for (let j = i; j < s.length; j++) { if (s[j] === "(") d++; else if (s[j] === ")" && --d === 0) return j + 1; }
  return s.length;
}

function lintMore({ kind, code, lines, lineOf, add }: Ctx): void {
  const isVi = VI_RE.test(code);
  const tagsAll = kind === "css" ? [] : scanTags(code, "[A-Za-z][\\w.]*");
  const tags = (re: RegExp) => tagsAll.filter((t) => re.test(t.name));

  // alt-text-for-meaning: <img> thiếu alt (alt="" là hợp lệ cho ảnh trang trí); alt là tên file / "ảnh" / "icon"
  for (const t of tags(/^img$/)) {
    if (t.spread) continue;
    const alt = get(t, "alt");
    if (!alt) add(t.start, "alt-text-for-meaning");
    else if (alt.literal && alt.value?.trim() && /^\s*(?:image|img|ảnh|hình|hình ảnh|icon|photo|picture)\s*$|\.(?:png|jpe?g|gif|svg|webp|avif)\s*$/i.test(alt.value))
      add(t.start, "alt-text-for-meaning", `alt="${alt.value.trim()}"`, "warn", "alt là tên file hoặc chữ chung chung (image, ảnh, icon): nói điều ảnh cho thấy, hoặc alt=\"\" nếu trang trí.");
  }

  // link-vs-button: <a> không href mà có onClick, href="#"/javascript:; <button> chỉ để điều hướng
  for (const t of tags(/^a$/)) {
    if (t.spread) continue;
    const href = get(t, "href");
    const click = get(t, "onclick", "@click", "v-on:click", "on:click");
    if (!href) { if (click) add(t.start, "link-vs-button", "<a> có onClick, không có href"); }
    else if (href.literal && /^\s*(?:#\s*$|javascript:)/i.test(href.value ?? "")) add(t.start, "link-vs-button", `href="${href.value}"`);
  }
  const NAV = /\b(?:router|history)\.(?:push|replace)\s*\(|\bnavigate\s*\(|\blocation(?:\.href)?\s*=(?!=)|\blocation\.(?:assign|replace)\s*\(/;
  for (const t of tags(/^(?:button|Button)$/)) {
    const click = get(t, "onclick", "@click", "v-on:click", "on:click");
    if (click?.value && NAV.test(handlerText(code, click.value)))
      add(t.start, "link-vs-button", "", "warn", "<button> dùng để điều hướng (router.push/navigate/location): dùng <a href> hoặc Link để mở tab mới, xem đường dẫn được.");
  }

  // headings-in-order: trong một component, tiêu đề đi xuống nhảy cấp (h2 → h4). Sang component/dialog mới thì tính lại.
  let prev = 0;
  for (const m of code.matchAll(/<h([1-6])(?=[\s>])|^(?:export\s+)?(?:default\s+)?(?:async\s+)?function\s+[A-Z]|^(?:export\s+)?const\s+[A-Z]\w*\s*[:=]|<dialog\b|\brole\s*=\s*\{?\s*["'](?:alert)?dialog/gm)) {
    if (!m[1]) { prev = 0; continue; }
    const lv = Number(m[1]);
    if (prev && lv > prev + 1) add(m.index ?? 0, "headings-in-order", `h${prev} → h${lv}`);
    prev = lv;
  }

  // Ô nhập: right-input-type, password-manager-friendly, no-spellcheck-codes, mobile-input-16px
  const CODE_WORDS = new Set(["username", "code", "otp", "slug", "coupon", "token", "voucher", "referral", "promo", "handle"]);
  for (const t of tags(/^(?:input|textarea|[A-Za-z]*(?:Input|TextField|Textarea|TextArea))$/)) {
    if (t.spread) continue;
    const type = get(t, "type");
    const tv = !type ? "" : type.literal ? (type.value ?? "").trim().toLowerCase() : null;
    const ac = get(t, "autocomplete");
    const acv = (ac?.value ?? "").trim().toLowerCase();
    const w = words([get(t, "name")?.value ?? "", get(t, "id")?.value ?? ""].join(" "));
    const isTextInput = t.name !== "textarea" && !/Textarea|TextArea/.test(t.name) && (tv === "" || tv === "text");

    if (tv === "number") add(t.start, "right-input-type", "", "warn", "type=\"number\": dễ tăng giảm nhầm khi cuộn, không báo ký tự sai. Tiền/số lượng: type=\"text\" inputMode=\"numeric\"; giữ thì ghi lý do.");
    else if (isTextInput) {
      let want = "";
      if (w.includes("email") || acv === "email") want = "email";
      else if (w.some((x) => ["phone", "tel", "sdt", "mobile"].includes(x)) || acv.startsWith("tel")) want = "tel";
      else if (w.some((x) => ["url", "website", "homepage"].includes(x)) || acv === "url") want = "url";
      if (want) add(t.start, "right-input-type", `ô ${want} cần type="${want}"`);
      else if ((w.includes("otp") || acv === "one-time-code") && !get(t, "inputmode")) add(t.start, "right-input-type", "ô mã xác nhận cần inputMode=\"numeric\" autoComplete=\"one-time-code\"");
    }

    if (tv === "password" && !ac) add(t.start, "password-manager-friendly", "", "warn", "Ô mật khẩu thiếu autoComplete: current-password (đăng nhập) hoặc new-password (đăng ký, đổi mật khẩu).");
    else if ((tv === "password" || w.includes("username") || acv === "username") && acv === "off") add(t.start, "password-manager-friendly", "", "warn", "autoComplete=\"off\" trên ô tài khoản/mật khẩu chặn trình quản lý mật khẩu.");

    if (isTextInput && (w.some((x) => CODE_WORDS.has(x)) || w.join("-").includes("user-name"))) {
      const sp = get(t, "spellcheck");
      if (!sp || !/^false$/.test((sp.value ?? "").trim())) add(t.start, "no-spellcheck-codes", `name/id "${w.join("-")}"`);
    }

    // mobile-input-16px (JSX): chữ trong ô < 16px qua style hoặc Tailwind không tiền tố màn
    if (tv !== null && /^(?:|text|email|tel|url|search|password|number)$/.test(tv)) {
      const style = get(t, "style")?.value ?? "";
      const fs = /\bfontSize\s*:\s*["'`]?(\d*\.?\d+)(px|rem|em)?/.exec(style);
      const px = fs ? Number(fs[1]) * (fs[2] === "rem" || fs[2] === "em" ? 16 : 1) : 16;
      const twSmall = unprefixed(classText(t)).find((c) => /^text-(?:xs|sm)$/.test(c) || Number(/^text-\[(\d+)px\]$/.exec(c)?.[1] ?? 16) < 16);
      if (px < 16) add(t.start, "mobile-input-16px", `fontSize ${fs?.[1]}${fs?.[2] ?? "px"}`);
      else if (twSmall) add(t.start, "mobile-input-16px", twSmall);
    }
  }

  // CSS: mobile-input-16px, safe-area-insets
  const blocks = cssRegions(code, kind).flatMap((r) => cssBlocks(r.text, r.base));
  const INPUT_SEL = /(?<![\w-])(?:input|textarea|select)(?![\w-])/;
  const inputBlocks = blocks.filter((b) => INPUT_SEL.test(b.sel) && !/::?placeholder|\[type=["']?(?:checkbox|radio|range|color|file|submit|button)/.test(b.sel));
  const sizeOf = (body: string) => {
    const m = /\bfont-size\s*:\s*(\d*\.?\d+)(px|rem|em)\b/.exec(body) ?? /\bfont\s*:[^;]*?(\d*\.?\d+)(px|rem)\b/.exec(body);
    return m ? { px: Number(m[1]) * (m[2] === "px" ? 1 : 16), at: m.index, text: `${m[1]}${m[2]}` } : null;
  };
  // Đã có khối nâng ô lên ≥ 16px ở màn hẹp (media max-width) thì cỡ nhỏ ở màn rộng là hợp lệ
  const hasMobileOverride = inputBlocks.some((b) => b.parents.some((p) => /max-width/.test(p)) && (sizeOf(b.body)?.px ?? 0) >= 16);
  if (!hasMobileOverride) for (const b of inputBlocks) {
    if (b.parents.some((p) => /@media[^{]*min-width/.test(p))) continue; // chỉ màn rộng
    const s = sizeOf(b.body);
    if (s && s.px < 16) add(b.at + s.at, "mobile-input-16px", `${b.sel.replace(/\s+/g, " ").slice(0, 40)} { font-size: ${s.text} }`);
  }
  const SAFE_MSG = "Thanh cố định dính đáy thiếu env(safe-area-inset-bottom): với viewport-fit=cover, nút chạm thanh home của iPhone. Trang không dùng viewport-fit=cover thì bỏ qua.";
  for (const b of blocks) {
    if (/\bposition\s*:\s*fixed\b/.test(b.body) && /\bbottom\s*:\s*0(?:px)?\s*(?:;|!|$)/.test(b.body) && !/safe-area-inset|\btop\s*:|\binset\s*:/.test(b.body)) // có top: là cột/lớp phủ cao hết màn, không phải thanh đáy
      add(b.at, "safe-area-insets", "", "warn", SAFE_MSG);
  }
  if (kind !== "css") {
    for (const m of code.matchAll(/\bposition\s*:\s*["'`]fixed["'`]/g)) {
      const obj = enclosingObject(code, m.index ?? 0);
      if (/\bbottom\s*:\s*["'`]?0(?:px)?["'`]?\s*[,}]/.test(obj) && !/safe-area-inset|\btop\s*:|\binset\s*:/.test(obj)) add(m.index ?? 0, "safe-area-insets", "", "warn", SAFE_MSG);
    }
    for (const t of tagsAll) {
      const cls = classText(t);
      if (!cls) continue;
      const u = unprefixed(cls);
      if (u.includes("fixed") && u.includes("bottom-0") && !u.some((c) => /^(?:top-|inset-0|inset-y-)/.test(c)) && !/safe/.test(cls))
        add(t.start, "safe-area-insets", "", "warn", SAFE_MSG);
    }
  }

  // no-default-gradient: gradient trang trí (trừ mặt nạ mờ mép, skeleton, bóng báo cuộn — các stop trong suốt)
  for (const m of code.matchAll(/(?:repeating-)?(?:linear|radial|conic)-gradient\s*\(/g)) {
    const idx = m.index ?? 0;
    const l = lineOf(idx);
    const ctx = lines.slice(Math.max(0, l - 3), l + 1).join("\n");
    const decl = code.slice(Math.max(code.lastIndexOf(";", idx), code.lastIndexOf("{", idx), code.lastIndexOf("\n", idx), 0), idx);
    const args = code.slice(idx, skipParens(code, idx + m[0].length - 1));
    if (/mask/i.test(decl) || /skeleton|shimmer|scroll-?shadow/i.test(ctx) || /transparent|rgba?\([^)]*[,/]\s*0(?:\.0+)?\s*\)/.test(args)) continue;
    add(idx, "no-default-gradient", m[0].replace(/\s*\($/, ""));
  }
  for (const m of code.matchAll(/(?<![\w-])(?:[\w-]+:)*bg-(?:gradient-to|linear-to|linear|radial|conic)(?:-[\w[\]]+)?(?![\w-])/g)) {
    if (!/skeleton|shimmer/i.test(lines[lineOf(m.index ?? 0)])) add(m.index ?? 0, "no-default-gradient", m[0]);
  }
  for (const m of code.matchAll(/background-clip\s*:\s*text|backgroundClip\s*:\s*["']text|(?<![\w-])bg-clip-text(?![\w-])/gi))
    add(m.index ?? 0, "no-default-gradient", "", "warn", "Chữ tô gradient (background-clip: text): chữ dùng một màu phẳng.");

  // no-glow-affordance: quầng sáng màu (lệch 0, nhoè lớn); bỏ qua quy tắc focus (vòng focus là ngoại lệ)
  const nearFocus = (idx: number) => { const l = lineOf(idx); return /focus/i.test(lines.slice(Math.max(0, l - 4), l + 1).join("\n")); };
  for (const m of code.matchAll(/\b(?:box-shadow|boxShadow)\s*:\s*["'`]?([^;"'`}\n]+)|drop-shadow\(((?:[^()]|\([^()]*\))*)\)/g)) {
    const g = glowIn(m[1] ?? m[2] ?? "");
    if (g && !nearFocus(m.index ?? 0)) add(m.index ?? 0, "no-glow-affordance", g);
  }
  for (const m of code.matchAll(/(?<![\w-])((?:[\w-]+:)*)(?:drop-)?shadow-(?:\[([^\]]+)\]|(?!(?:sm|md|lg|xl|2xl|inner|none|black|white|gray|grey|slate|zinc|neutral|stone)\b)([a-z]+)-(\d{2,3})(?:\/\d+)?)(?![\w-])/g)) {
    if (/focus/.test(m[1])) continue;
    const g = m[2] ? glowIn(m[2].replace(/_/g, " ")) : m[3] ? m[0] : null;
    if (g && !nearFocus(m.index ?? 0)) add(m.index ?? 0, "no-glow-affordance", m[0].slice(m[1].length));
  }

  // z-index-scale: số lớn "đè cho chắc"; trong file có z-index thì 9999… đứng riêng cũng tính (Cách kiểm: tìm 9999)
  const zLines = new Set<number>();
  for (const m of code.matchAll(/\b(?:z-index|zIndex)\s*:\s*["'`]?(\d+)|(?<![\w-])(?:[\w-]+:)*z-\[(\d+)\]/g)) {
    const n = Number(m[1] ?? m[2]);
    if (n >= 1000) { add(m.index ?? 0, "z-index-scale", `${n}`); zLines.add(lineOf(m.index ?? 0)); }
  }
  if (/\bz-index\b|\bzIndex\b|(?<![\w-])z-\[/.test(code)) for (const m of code.matchAll(/(?<![\w.#-])9{4,}(?![\w.])/g)) {
    if (!zLines.has(lineOf(m.index ?? 0))) add(m.index ?? 0, "z-index-scale", `${m[0]} trong file có z-index`);
  }

  // radius-scale: bo góc ≥ 20px (trừ pill/tròn: %, ≥ 999, hay bằng nửa cạnh), Tailwind rounded-2xl/3xl/[≥20px]
  for (const m of code.matchAll(/\b(?:border(?:-(?:top|bottom)-(?:left|right))?-radius|border(?:Top|Bottom)?(?:Left|Right)?Radius)\s*:\s*["'`]?([^;"'`}\n,]+)/g)) {
    const v = m[1];
    if (/%|var\(|calc\(/.test(v)) continue;
    const vals = [...v.matchAll(/(\d*\.?\d+)(px|rem|em)?/g)].map((x) => Number(x[1]) * (x[2] === "rem" || x[2] === "em" ? 16 : 1));
    const big = Math.max(0, ...vals);
    if (big < 20 || big >= 999) continue;
    const l = lineOf(m.index ?? 0);
    const sides = [...lines[l].matchAll(/\b(?:width|height)\s*:\s*["'`]?(\d+)/g)].map((x) => Number(x[1]));
    if (sides.length && Math.min(...sides) <= big * 2) continue; // tròn hoặc pill
    if (/avatar|pill|chip|switch|toggle|dot|circle|fab|knob|thumb/i.test(lines.slice(Math.max(0, l - 2), l + 1).join("\n"))) continue;
    add(m.index ?? 0, "radius-scale", `${big}px`);
  }
  for (const m of code.matchAll(/(?<![\w-])(?:[\w-]+:)*rounded(?:-(?:t|b|l|r|s|e|tl|tr|bl|br|ss|se|es|ee))?-(2xl|3xl|\[(\d+)px\])(?![\w-])/g)) {
    if (m[2] && Number(m[2]) < 20) continue;
    add(m.index ?? 0, "radius-scale", m[0]);
  }

  // one-ui-language + vi-number-date-format: chỉ trong file có chữ tiếng Việt
  if (isVi && kind !== "css") {
    const EN = /^(?:Submit|Cancel|Save|Delete|Edit|Loading|Search|Close|Back|Next|Settings|Error|Copy)\b[A-Za-z .!…]*$/;
    const english = (s: string) => { const x = s.replace(/^[^A-Za-z]+/, "").trim(); return x && EN.test(x) && !VI_RE.test(x) ? x : ""; };
    for (const m of code.matchAll(/>([^<>{}\n]+)</g)) {
      const x = english(m[1]);
      if (x) add((m.index ?? 0) + 1 + m[1].indexOf(x), "one-ui-language", `"${x}"`);
    }
    for (const m of code.matchAll(/>\s*\{\s*(["'])([^"'\n]+)\1\s*\}\s*</g)) {
      const x = english(m[2]);
      if (x) add(m.index ?? 0, "one-ui-language", `"${x}"`);
    }
    // Bảng chữ khai bằng object: { save: "Save", copy: "Copy" }
    for (const m of code.matchAll(/\b\w+\s*:\s*(["'])(Submit|Cancel|Save|Delete|Edit|Loading|Search|Close|Back|Next|Settings|Copy)\1/g))
      add(m.index ?? 0, "one-ui-language", `"${m[2]}"`);
    for (const t of tagsAll) for (const n of ["aria-label", "title", "placeholder", "label"]) {
      const a = t.attrs.get(n);
      const x = a?.literal && a.value ? english(a.value) : "";
      if (x) add(t.start, "one-ui-language", `${n}="${x}"`);
    }
    for (const m of code.matchAll(/\.(toLocale(?:Date|Time)?String)\s*\(\s*(?:\)|undefined\b|(["'`])([^"'`]*)\2)|\bIntl\.(NumberFormat|DateTimeFormat)\s*\(\s*(?:\)|undefined\b|(["'`])([^"'`]*)\5)/g)) {
      const locale = m[3] ?? m[6];
      if (locale === undefined || !/^vi\b/i.test(locale)) add(m.index ?? 0, "vi-number-date-format", `${m[1] ?? `Intl.${m[4]}`}(${locale ? `"${locale}"` : ""})`);
    }
    for (const m of code.matchAll(/\bdateStyle\s*:\s*["']short["']/g))
      add(m.index ?? 0, "vi-number-date-format", "", "warn", "dateStyle: \"short\" với vi-VN ra 5/12/26: dùng { day: \"2-digit\", month: \"2-digit\", year: \"numeric\" }.");
  }

  // ellipsis-char: "..." trong chữ giao diện (không phải spread/rest, không phải placeholder)
  if (kind !== "css") for (const m of code.matchAll(/(?<!\.)\.\.\.(?!\.)/g)) {
    const idx = m.index ?? 0;
    const prevC = code[idx - 1] ?? "", nextC = code[idx + 3] ?? "";
    if (/[\s{(\[,<|&?:=]/.test(prevC) && /[A-Za-z_$({\[]/.test(nextC)) continue; // spread, rest
    if (nextC === "/") continue;
    const prefix = code.slice(code.lastIndexOf("\n", idx - 1) + 1, idx);
    if (/console\.|^\s*import\b|\bthrow\b|Error\(/.test(lines[lineOf(idx)]) || /placeholder\s*=\s*\{?\s*["'`][^"'`]*$/.test(prefix)) continue;
    add(idx, "ellipsis-char");
  }

  // decorative-icons-hidden (ký tự): icon Unicode/emoji đứng cạnh chữ trong nút, link, tiêu đề mà không bọc aria-hidden;
  // nút/link chỉ có icon mà không có aria-label
  const ICON = "(?:(?:\\p{Extended_Pictographic}|[\\u2190-\\u21FF\\u2295-\\u23FF\\u2600-\\u27BF\\u29C9\\u2B00-\\u2BFF\\uFF0B\\u203A\\u2039\\u00AB\\u00BB])\\uFE0F?)";
  const LEAD = new RegExp(`^${ICON}+\\s+\\p{L}`, "u"), TRAIL = new RegExp(`\\p{L}[^<>]*\\s${ICON}+$`, "u"), ONLY = new RegExp(`^(?:${ICON}|\\s)+$`, "u");
  if (kind !== "css") for (const m of code.matchAll(/>([^<>{}\n]+)</g)) {
    const text = m[1].trim();
    if (!text) continue;
    const open = code.lastIndexOf("<", m.index ?? 0);
    const tag = /^<([A-Za-z][\w.]*)/.exec(code.slice(open, open + 40))?.[1] ?? "";
    if (!/^(?:button|a|h[1-6]|label|li|summary|th|Button|Link)$/.test(tag)) continue;
    const head = code.slice(open, (m.index ?? 0) + 1);
    if (ONLY.test(text)) { if (!/aria-label(?:ledby)?\s*=/.test(head)) add(open, "decorative-icons-hidden", `<${tag}>${text}</${tag}>`, "warn", "Nút/link chỉ có icon mà không có aria-label: ký tự icon thành tên truy cập."); }
    else if ((LEAD.test(text) || TRAIL.test(text)) && !/aria-label(?:ledby)?\s*=/.test(head)) add((m.index ?? 0) + 1, "decorative-icons-hidden", `"${text.slice(0, 30)}"`, "warn", "Icon cạnh chữ không bọc <span aria-hidden=\"true\">: trình đọc màn hình đọc cả tên ký tự.");
  }

  // decorative-icons-hidden: <svg> không aria-hidden, không tên (aria-label/labelledby, role="img", <title>)
  if (kind !== "css") for (const t of tags(/^svg$/)) {
    if (t.spread || get(t, "aria-hidden", "aria-label", "aria-labelledby", "role")) continue;
    if (/^\s*>?\s*<title\b/.test(code.slice(t.end, t.end + 300))) continue;
    if (/aria-hidden\s*=\s*\{?\s*["']?true["']?\s*\}?[^<>]*>\s*$/.test(code.slice(Math.max(0, t.start - 300), t.start))) continue; // bọc trong <span aria-hidden>
    add(t.start, "decorative-icons-hidden");
  }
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
