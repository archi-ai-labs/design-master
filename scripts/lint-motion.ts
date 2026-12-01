/**
 * motion-lint — kiểm code React + Motion theo luật của design-master.
 * Dùng cho: catalog/web/demos (luôn phải sạch) và code skill sinh ra trong dự án khác.
 *
 *   npx tsx scripts/lint-motion.ts <file|thư mục> [...] [--json]
 *
 * Quét .tsx .jsx .ts .js; thêm .css .scss .html .vue .svelte cho luật transition-all.
 * Mức: error (exit 1) | warn | info. Tắt 1 luật trên 1 dòng: // motion-lint-allow <rule-id>
 * Tắt cho cả file:                                           // motion-lint-allow-file <rule-id>
 */
import { existsSync, readFileSync, readdirSync, realpathSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join, relative, resolve } from "node:path";

type Level = "error" | "warn" | "info";
interface Finding { file: string; line: number; rule: string; level: Level; msg: string }

export const RULES: Record<string, { level: Level; desc: string }> = {
  "layout-prop": { level: "error", desc: "Animate thuộc tính layout (width/height/top/left/margin/padding) — gây reflow, giật. Dùng transform hoặc prop `layout`." },
  "infinite-no-reduce": { level: "error", desc: "Animation lặp vô hạn nhưng file không kiểm tra reduced motion (useReducedMotion / useReduced của demo-kit)." },
  "scroll-linked-no-reduce": { level: "error", desc: "Chuyển động gắn cuộn (useScroll/useTransform) nhưng không kiểm tra reduced motion." },
  "duration-too-long": { level: "error", desc: "duration > 0.5s cho UI. Chỉ cho phép ở hero/marketing với comment motion-lint-allow." },
  "magic-duration": { level: "warn", desc: "duration là số literal — dùng token (dur.*)." },
  "magic-ease": { level: "warn", desc: "ease là mảng cubic-bezier literal — dùng token (ease.*)." },
  "linear-ease": { level: "warn", desc: "ease linear cho transition không lặp — trông cứng, máy móc." },
  "bounce-high": { level: "warn", desc: "spring bounce > 0.3 — quá nảy cho hầu hết UI." },
  "stagger-slow": { level: "warn", desc: "stagger/staggerChildren > 0.1s — danh sách dài sẽ bắt người dùng chờ." },
  "animate-filter": { level: "warn", desc: "Animate filter/blur/backdropFilter — đắt trên mobile." },
  "animate-shadow": { level: "warn", desc: "Animate boxShadow — repaint mỗi frame. Animate opacity của lớp shadow thay thế." },
  "exit-without-presence": { level: "warn", desc: "Có prop `exit` nhưng file không dùng AnimatePresence — exit sẽ không chạy." },
  "presence-wraps-conditional": { level: "error", desc: "AnimatePresence nằm trong điều kiện (`cond && <AnimatePresence>` hoặc ternary): nó bị gỡ cùng con, exit không chạy. Để AnimatePresence luôn render, điều kiện đặt bên trong." },
  "tailwind-transition-on-motion": { level: "warn", desc: "motion.* có class Tailwind transition/duration-* hoặc style CSS `transition`: CSS transition giành thuộc tính với Motion, chuyển động giật hoặc trễ. Bỏ đi, để Motion lo." },
  "transition-all": { level: "warn", desc: "transition: all / transition-all — chuyển cả thuộc tính layout và màu ngoài ý muốn. Liệt kê thuộc tính cụ thể (transform, opacity…)." },
  "missing-use-client": { level: "info", desc: "File trong app/ (Next.js App Router) import motion/react mà không có \"use client\" ở đầu: Motion chỉ chạy ở client component." },
  "no-reduce-config": { level: "info", desc: "File dùng motion nhưng không thấy useReducedMotion/MotionConfig. Đảm bảo root app có <MotionConfig reducedMotion=\"user\">." },
};

const ANIM_PROPS = "(?:animate|initial|exit|whileHover|whileTap|whileInView|whileFocus|whileDrag)";
const LAYOUT_KEYS = "(?:width|height|top|left|right|bottom|margin\\w*|padding\\w*)";

export function lintSource(file: string, src: string): Finding[] {
  const out: Finding[] = [];
  const lines = src.split("\n");
  const fileAllow = new Set([...src.matchAll(/motion-lint-allow-file\s+([\w-]+)/g)].map((m) => m[1]));
  const usesMotion = /from\s+["'](motion\/react|framer-motion|motion)["']/.test(src);
  const hasReduce = /useReducedMotion|useReduced\(|reducedMotion\s*=|MotionConfig/.test(src);

  const add = (i: number, rule: string, extra = "") => {
    const lineAllow = (lines[i] ?? "") + (lines[i - 1] ?? "");
    if (fileAllow.has(rule) || new RegExp(`motion-lint-allow\\s+[\\w\\s,-]*\\b${rule}\\b`).test(lineAllow)) return;
    out.push({ file, line: i + 1, rule, level: RULES[rule].level, msg: RULES[rule].desc + (extra ? ` (${extra})` : "") });
  };

  const lineOf = (idx: number) => src.slice(0, idx).split("\n").length - 1;

  /** Vị trí idx nằm sau //, trong /* … chưa đóng trên cùng dòng, hoặc trên dòng comment khối (* …): chữ minh hoạ, không phải code */
  const inComment = (idx: number) => {
    const before = src.slice(src.lastIndexOf("\n", idx - 1) + 1, idx);
    return /(?<!:)\/\/|^\s*\*/.test(before) || before.lastIndexOf("/*") > before.lastIndexOf("*/"); // (?<!:) — bỏ qua https://
  };

  // transition-all: áp cho mọi file quét được (cả CSS), không cần import motion
  for (const m of src.matchAll(/\btransition(?:-property)?\s*:\s*["'`]?\s*all\b|(?<![\w-])(?:[\w-]+:)*transition-all(?![\w-])/g)) {
    const idx = m.index ?? 0;
    if (!inComment(idx)) add(lineOf(idx), "transition-all", m[0].trim());
  }
  if (!usesMotion) return out;

  // presence-wraps-conditional: `cond && <AnimatePresence>`, `cond ? <AnimatePresence> : …`, `… : <AnimatePresence>`
  for (const m of src.matchAll(/(&&|\|\||\?\?|\?|:)\s*\(?\s*<AnimatePresence\b/g)) {
    if (!inComment(m.index ?? 0)) add(lineOf((m.index ?? 0) + m[0].indexOf("<AnimatePresence")), "presence-wraps-conditional", m[1] === "&&" ? "cond && <AnimatePresence>" : "ternary");
  }

  // tailwind-transition-on-motion: chỉ xét className và style của thẻ motion.*, không xét prop transition= của Motion
  for (const t of motionTags(src)) {
    const cls = t.attrs.get("className") ?? t.attrs.get("class");
    if (cls) {
      // className="…" hoặc className={cn("…", x && "…")}: lấy mọi chuỗi trong biểu thức
      const text = cls.quoted ? cls.value : [...cls.value.matchAll(/(["'`])((?:(?!\1)[^\\]|\\.)*)\1/g)].map((q) => q[2]).join(" ");
      const bad = text.split(/\s+/).filter((c) => /^(?:[\w-]+:)*(?:transition(?:-(?!none\b)[\w-]+)?|duration-[\w.[\]-]+)$/.test(c));
      if (bad.length) add(lineOf(t.start), "tailwind-transition-on-motion", bad.join(" "));
    }
    const style = t.attrs.get("style");
    if (style && !style.quoted && /^\{[\s\S]*\btransition\s*:/.test(style.value)) add(lineOf(t.start), "tailwind-transition-on-motion", "style transition");
  }

  // missing-use-client: Next.js App Router cần "use client" cho component dùng Motion
  if (/from\s+["'](motion\/react|framer-motion)["']/.test(src) && !/^(?:\s|\/\/[^\n]*\n|\/\*[\s\S]*?\*\/)*["']use client["']/.test(src) && inAppRouter(file))
    add(0, "missing-use-client");
  /** Lấy object {...} bắt đầu tại vị trí ngoặc mở (khớp ngoặc) */
  const objectAt = (open: number) => {
    let d = 0;
    for (let j = open; j < src.length; j++) { if (src[j] === "{") d++; else if (src[j] === "}" && --d === 0) return src.slice(open, j + 1); }
    return src.slice(open);
  };
  const scanObj = (obj: string, base: number, isTransition: boolean) => {
    const at = (re: RegExp, fn: (m: RegExpMatchArray, line: number) => void) => {
      for (const m of obj.matchAll(re)) fn(m, lineOf(base + (m.index ?? 0)));
    };
    if (!isTransition) {
      at(new RegExp(`\\b(${LAYOUT_KEYS})\\s*:`, "g"), (m, l) => add(l, "layout-prop", m[1]));
      at(/\b(filter|backdropFilter)\s*:/g, (_m, l) => add(l, "animate-filter"));
      at(/\bboxShadow\s*:/g, (_m, l) => add(l, "animate-shadow"));
    }
    // linear chỉ hợp lệ khi chính transition đó lặp
    at(/\bease\s*:\s*["']linear["']/g, (_m, l) => { if (!/repeat\s*:/.test(obj)) add(l, "linear-ease"); });
  };
  // Object của animation prop: animate={{...}}, initial, exit, while*
  for (const m of src.matchAll(new RegExp(`${ANIM_PROPS}=\\{\\{`, "g"))) {
    const open = (m.index ?? 0) + m[0].length - 1;
    const obj = objectAt(open);
    // Tách phần transition lồng trong để không báo layout-prop nhầm, nhưng vẫn quét ease
    scanObj(obj.replace(/transition\s*:\s*\{[^}]*\}/g, (t) => " ".repeat(t.length)), open, false);
    for (const t of obj.matchAll(/transition\s*:\s*\{/g)) { const o = open + (t.index ?? 0) + t[0].length - 1; scanObj(objectAt(o), o, true); }
  }
  // Variants khai báo bằng biến: const xxxVariants = {...}
  for (const m of src.matchAll(/const\s+\w*[vV]ariants\w*\s*(?::[^=]+)?=\s*\{/g)) {
    const open = (m.index ?? 0) + m[0].length - 1;
    scanObj(objectAt(open), open, false);
  }
  // transition={{...}} và transition: {...} đứng riêng
  for (const m of src.matchAll(/transition=\{\{/g)) { const open = (m.index ?? 0) + m[0].length - 1; scanObj(objectAt(open), open, true); }

  lines.forEach((ln, i) => {
    const d = ln.match(/\bduration\s*:\s*(\d*\.?\d+)\b/);
    if (d) { const v = parseFloat(d[1]); if (v > 0.5) add(i, "duration-too-long", `${v}s`); else add(i, "magic-duration", `${v}`); }
    if (/\bease\s*:\s*\[\s*[\d.]+/.test(ln)) add(i, "magic-ease");
    const b = ln.match(/\bbounce\s*:\s*(\d*\.?\d+)/); if (b && parseFloat(b[1]) > 0.3) add(i, "bounce-high", b[1]);
    const s = ln.match(/\b(?:staggerChildren\s*:\s*|stagger\(\s*)(\d*\.?\d+)/); if (s && parseFloat(s[1]) > 0.1) add(i, "stagger-slow", s[1]);
    if (/repeat\s*:\s*Infinity/.test(ln) && !hasReduce) add(i, "infinite-no-reduce");
    if (/\buseScroll\s*\(/.test(ln) && /useTransform/.test(src) && !hasReduce) add(i, "scroll-linked-no-reduce");
    if (/\bexit=\{/.test(ln) && !/AnimatePresence/.test(src)) add(i, "exit-without-presence");
  });
  if (!hasReduce) add(0, "no-reduce-config");
  return out;
}

/** Thẻ mở <motion.x …>: quét tới ">" đóng, bỏ qua ">" trong {…} và chuỗi. attrs: tên → giá trị (quoted = chuỗi thẳng) */
function motionTags(src: string) {
  const tags: { start: number; attrs: Map<string, { value: string; quoted: boolean }> }[] = [];
  const skip = (i: number) => { // src[i] === "{" → vị trí sau "}" khớp
    let d = 0;
    for (let j = i; j < src.length; j++) {
      const c = src[j];
      if (c === '"' || c === "'" || c === "`") { let k = j + 1; while (k < src.length && src[k] !== c) k += src[k] === "\\" ? 2 : 1; j = k; }
      else if (c === "{") d++;
      else if (c === "}" && --d === 0) return j + 1;
    }
    return src.length;
  };
  for (const m of src.matchAll(/<motion\.[\w]+(?=[\s/>])/g)) {
    const attrs = new Map<string, { value: string; quoted: boolean }>();
    let i = (m.index ?? 0) + m[0].length;
    const end = Math.min(src.length, i + 8000);
    while (i < end) {
      while (i < end && /\s/.test(src[i])) i++;
      if (src[i] === ">" || src.startsWith("/>", i)) break;
      if (src[i] === "{") { i = skip(i); continue; }
      const nm = /^[^\s=>/"'{}]+/.exec(src.slice(i, i + 100));
      if (!nm) { i++; continue; }
      i += nm[0].length;
      if (src[i] !== "=") continue;
      i++;
      if (src[i] === '"' || src[i] === "'") { const e = src.indexOf(src[i], i + 1); if (e < 0) break; attrs.set(nm[0], { value: src.slice(i + 1, e), quoted: true }); i = e + 1; }
      else if (src[i] === "{") { const e = skip(i); attrs.set(nm[0], { value: src.slice(i + 1, e - 1).trim(), quoted: false }); i = e; }
    }
    tags.push({ start: m.index ?? 0, attrs });
  }
  return tags;
}

/** File nằm trong thư mục app/ (hoặc src/app/) của một dự án Next.js. Không đọc được dự án thì xét theo đường dẫn. */
function inAppRouter(file: string): boolean {
  const abs = resolve(file);
  if (existsSync(abs)) {
    for (let d = dirname(abs); d !== dirname(d); d = dirname(d)) {
      const pkg = join(d, "package.json");
      if (!existsSync(pkg)) continue;
      if (!/"next"\s*:/.test(readFileSync(pkg, "utf8"))) return false;
      return /^(?:src\/)?app\//.test(relative(d, abs).split("\\").join("/"));
    }
  }
  return /(?:^|[\\/])app[\\/]/.test(file);
}

function walk(p: string): string[] {
  const st = statSync(p);
  if (st.isFile()) return /\.(tsx|jsx|ts|js|css|scss|html|vue|svelte)$/.test(p) && !/\.d\.ts$/.test(p) ? [p] : [];
  return readdirSync(p).filter((n) => !["node_modules", "dist", ".git"].includes(n)).flatMap((n) => walk(join(p, n)));
}

// realpath: vẫn chạy đúng khi gọi qua symlink (skill cài bằng ln -s)
const isMain = !!process.argv[1] && realpathSync(fileURLToPath(import.meta.url)) === realpathSync(process.argv[1]);
if (isMain) {
  const args = process.argv.slice(2);
  const json = args.includes("--json");
  const targets = args.filter((a) => !a.startsWith("--"));
  if (!targets.length) { console.error("Dùng: lint-motion <file|dir> [...] [--json]"); process.exit(2); }
  const findings = targets.flatMap(walk).flatMap((f) => lintSource(relative(process.cwd(), f), readFileSync(f, "utf8")));
  const errors = findings.filter((f) => f.level === "error").length;
  if (json) console.log(JSON.stringify({ errors, findings }, null, 2));
  else {
    const icon = { error: "✗", warn: "⚠", info: "ℹ" };
    findings.forEach((f) => console.log(`${icon[f.level]} ${f.file}:${f.line} [${f.rule}] ${f.msg}`));
    console.log(`\n${errors} error, ${findings.filter((f) => f.level === "warn").length} warn, ${findings.filter((f) => f.level === "info").length} info`);
  }
  process.exit(errors ? 1 : 0);
}
