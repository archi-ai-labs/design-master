/**
 * motion-lint — kiểm code React + Motion theo luật của design-master.
 * Dùng cho: catalog/web/demos (luôn phải sạch) và code skill sinh ra trong dự án khác.
 *
 *   npx tsx scripts/lint-motion.ts <file|thư mục> [...] [--json]
 *
 * Mức: error (exit 1) | warn | info. Tắt 1 luật trên 1 dòng: // motion-lint-allow <rule-id>
 * Tắt cho cả file:                                           // motion-lint-allow-file <rule-id>
 */
import { readFileSync, readdirSync, realpathSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join, relative } from "node:path";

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
  "no-reduce-config": { level: "info", desc: "File dùng motion nhưng không thấy useReducedMotion/MotionConfig. Đảm bảo root app có <MotionConfig reducedMotion=\"user\">." },
};

const ANIM_PROPS = "(?:animate|initial|exit|whileHover|whileTap|whileInView|whileFocus|whileDrag)";
const LAYOUT_KEYS = "(?:width|height|top|left|right|bottom|margin\\w*|padding\\w*)";

export function lintSource(file: string, src: string): Finding[] {
  const out: Finding[] = [];
  const lines = src.split("\n");
  const fileAllow = new Set([...src.matchAll(/motion-lint-allow-file\s+([\w-]+)/g)].map((m) => m[1]));
  const usesMotion = /from\s+["'](motion\/react|framer-motion|motion)["']/.test(src);
  if (!usesMotion) return out;
  const hasReduce = /useReducedMotion|useReduced\(|reducedMotion\s*=|MotionConfig/.test(src);

  const add = (i: number, rule: string, extra = "") => {
    const lineAllow = (lines[i] ?? "") + (lines[i - 1] ?? "");
    if (fileAllow.has(rule) || new RegExp(`motion-lint-allow\\s+[\\w\\s,-]*\\b${rule}\\b`).test(lineAllow)) return;
    out.push({ file, line: i + 1, rule, level: RULES[rule].level, msg: RULES[rule].desc + (extra ? ` (${extra})` : "") });
  };

  const lineOf = (idx: number) => src.slice(0, idx).split("\n").length - 1;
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

function walk(p: string): string[] {
  const st = statSync(p);
  if (st.isFile()) return /\.(tsx|jsx|ts|js)$/.test(p) ? [p] : [];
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
