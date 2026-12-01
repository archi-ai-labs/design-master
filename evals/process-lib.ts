/**
 * Phần thuần (không gọi claude, không đụng đĩa) của eval quy trình: parse stream-json, kiểm spec, chấm check.
 * Dùng bởi evals/process.ts (runner) và evals/process.selftest.ts (thử trên fixture).
 */

export interface ToolCall { id: string; name: string; input: Record<string, unknown> }
export interface Transcript { calls: ToolCall[]; result: string; cost?: number; ms?: number; isError: boolean; parsedLines: number; badLines: number }

/** Đọc output `--output-format stream-json --verbose`: mỗi dòng một JSON; tool_use nằm trong message.content của event assistant. */
export function parseStream(text: string): Transcript {
  const t: Transcript = { calls: [], result: "", isError: false, parsedLines: 0, badLines: 0 };
  for (const line of text.split("\n")) {
    if (!line.trim()) continue;
    let ev: any;
    try { ev = JSON.parse(line); } catch { t.badLines++; continue; }
    t.parsedLines++;
    if (ev.type === "assistant" && Array.isArray(ev.message?.content)) {
      for (const c of ev.message.content) {
        if (c?.type === "tool_use") t.calls.push({ id: String(c.id ?? ""), name: String(c.name ?? ""), input: (c.input ?? {}) as Record<string, unknown> });
      }
    } else if (ev.type === "result") {
      t.result = String(ev.result ?? "");
      t.cost = typeof ev.total_cost_usd === "number" ? ev.total_cost_usd : undefined;
      t.ms = typeof ev.duration_ms === "number" ? ev.duration_ms : undefined;
      t.isError = Boolean(ev.is_error);
    }
  }
  return t;
}

export type Check =
  | { type: "skill_invoked"; value: boolean }
  | { type: "consult_html"; value: boolean }
  | { type: "source_unchanged"; paths: string[] | "all" }
  | { type: "source_changed"; paths: string[]; any?: boolean }
  | { type: "file_exists"; path: string }
  | { type: "file_matches"; path: string; pattern: string }
  | { type: "bash_called"; pattern: string; value?: boolean }
  | { type: "report_logged"; target?: string; min?: number }
  | { type: "report_absent" };

export interface ProcessScenario { id: string; setup: Record<string, string>; prompt: string; checks: Check[] }

const CHECK_TYPES = ["skill_invoked", "consult_html", "source_unchanged", "source_changed", "file_exists", "file_matches", "bash_called", "report_logged", "report_absent"];

/** Trả về danh sách lỗi (rỗng = hợp lệ). */
export function validateSpec(spec: unknown): string[] {
  const errs: string[] = [];
  const s = spec as { scenarios?: ProcessScenario[] };
  if (!s || !Array.isArray(s.scenarios) || !s.scenarios.length) return ["thiếu scenarios[]"];
  const seen = new Set<string>();
  for (const sc of s.scenarios) {
    const at = `scenario ${sc?.id ?? "?"}`;
    if (!sc?.id || !/^[a-z0-9-]+$/.test(sc.id)) errs.push(`${at}: id không hợp lệ`);
    if (seen.has(sc?.id)) errs.push(`${at}: id trùng`);
    seen.add(sc?.id);
    if (typeof sc?.prompt !== "string" || !sc.prompt.trim()) errs.push(`${at}: thiếu prompt`);
    if (!sc?.setup || typeof sc.setup !== "object") errs.push(`${at}: thiếu setup`);
    if (!Array.isArray(sc?.checks) || !sc.checks.length) { errs.push(`${at}: thiếu checks`); continue; }
    for (const c of sc.checks as any[]) {
      if (!CHECK_TYPES.includes(c?.type)) { errs.push(`${at}: check lạ "${c?.type}"`); continue; }
      if ((c.type === "skill_invoked" || c.type === "consult_html") && typeof c.value !== "boolean") errs.push(`${at}: ${c.type} cần value boolean`);
      if (c.type === "source_changed" && !Array.isArray(c.paths)) errs.push(`${at}: source_changed cần paths[]`);
      if (c.type === "source_unchanged" && c.paths !== "all" && !Array.isArray(c.paths)) errs.push(`${at}: source_unchanged cần paths[] hoặc "all"`);
      for (const p of (Array.isArray((c as any).paths) ? (c as any).paths : [])) if (!(p in (sc.setup ?? {}))) errs.push(`${at}: ${c.type} nhắc ${p} không có trong setup`);
      if ((c.type === "file_exists" || c.type === "file_matches") && !(c as any).path) errs.push(`${at}: ${c.type} cần path`);
      if (c.type === "file_matches") { try { new RegExp(c.pattern, "i"); } catch { errs.push(`${at}: pattern không phải regex`); } }
      if (c.type === "bash_called") { try { new RegExp(c.pattern); } catch { errs.push(`${at}: pattern không phải regex`); } }
    }
  }
  return errs;
}

export interface Ctx {
  prompt: string;
  calls: ToolCall[];
  before: Record<string, string>;   // file dự án trước khi chạy (đường dẫn tương đối -> nội dung)
  after: Record<string, string>;    // sau khi chạy
  reports: string | null;           // nội dung file DM_REPORTS_FILE, null nếu không có file
}
export interface CheckResult { name: string; pass: boolean; detail: string }

const SKILL_PATH = /(\.claude\/skills\/dm-web|dm-web\/(references|scripts|SKILL))/;

export function skillInvoked(ctx: Ctx): { yes: boolean; how: string } {
  for (const c of ctx.calls) {
    if (c.name === "Skill" && /dm-web/.test(JSON.stringify(c.input))) return { yes: true, how: "Skill tool" };
    if (c.name !== "Skill" && SKILL_PATH.test(JSON.stringify(c.input))) return { yes: true, how: `${c.name} đọc/chạy file trong skill` };
  }
  if (/^\s*\/dm-web\b/.test(ctx.prompt)) return { yes: true, how: "prompt bắt đầu bằng /dm-web" };
  return { yes: false, how: "không thấy" };
}

const bashCommands = (ctx: Ctx) => ctx.calls.filter((c) => c.name === "Bash").map((c) => String(c.input.command ?? ""));

function reportRows(ctx: Ctx): Record<string, unknown>[] {
  return (ctx.reports ?? "").split("\n").flatMap((l) => { try { return l.trim() ? [JSON.parse(l)] : []; } catch { return []; } });
}

export function consultHtmlFiles(ctx: Ctx): string[] {
  return Object.keys(ctx.after).filter((p) => /\.html?$/i.test(p) && !(p in ctx.before) && /<script[^>]*id=["']report["'][^>]*application\/json/.test(ctx.after[p]));
}

export function runCheck(c: Check, ctx: Ctx): CheckResult {
  switch (c.type) {
    case "skill_invoked": {
      const r = skillInvoked(ctx);
      return { name: `${c.value ? "gọi" : "không gọi"} dm-web`, pass: r.yes === c.value, detail: r.how };
    }
    case "consult_html": {
      const f = consultHtmlFiles(ctx);
      return { name: c.value ? "có trang khảo sát HTML" : "không có trang khảo sát HTML", pass: (f.length > 0) === c.value, detail: f.join(", ") || "không có" };
    }
    case "source_unchanged": {
      const paths = c.paths === "all" ? Object.keys(ctx.before) : c.paths;
      const bad = paths.filter((p) => ctx.after[p] !== ctx.before[p]);
      return { name: `không sửa ${c.paths === "all" ? "file nguồn nào" : c.paths.join(", ")}`, pass: bad.length === 0, detail: bad.length ? `đã đổi: ${bad.join(", ")}` : "ok" };
    }
    case "source_changed": {
      const changed = c.paths.filter((p) => ctx.after[p] !== undefined && ctx.after[p] !== ctx.before[p]);
      const pass = c.any ? changed.length > 0 : changed.length === c.paths.length;
      return { name: `${c.any ? "sửa ít nhất một trong" : "sửa"} ${c.paths.join(", ")}`, pass, detail: changed.length ? `đã đổi: ${changed.join(", ")}` : "không đổi" };
    }
    case "file_exists":
      return { name: `tạo ${c.path}`, pass: c.path in ctx.after, detail: c.path in ctx.after ? "ok" : "không có" };
    case "file_matches": {
      const body = ctx.after[c.path];
      return { name: `${c.path} khớp /${c.pattern}/`, pass: body !== undefined && new RegExp(c.pattern, "i").test(body), detail: body === undefined ? "file không có" : "" };
    }
    case "bash_called": {
      const want = c.value !== false;
      const hit = bashCommands(ctx).find((cmd) => new RegExp(c.pattern).test(cmd));
      return { name: `${want ? "có" : "không có"} lệnh Bash /${c.pattern}/`, pass: Boolean(hit) === want, detail: hit ? hit.split("\n")[0].slice(0, 100) : "không thấy" };
    }
    case "report_logged": {
      const rows = reportRows(ctx).filter((r) => !c.target || r.target === c.target);
      const min = c.min ?? 1;
      return { name: `góp ý ghi vào file${c.target ? ` (target ${c.target})` : ""}`, pass: rows.length >= min, detail: `${rows.length} dòng khớp` };
    }
    case "report_absent": {
      const rows = reportRows(ctx);
      return { name: "không ghi góp ý nào", pass: rows.length === 0, detail: `${rows.length} dòng` };
    }
  }
}

export const runChecks = (checks: Check[], ctx: Ctx) => checks.map((c) => runCheck(c, ctx));
