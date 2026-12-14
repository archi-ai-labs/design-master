#!/usr/bin/env node
/**
 * Cổng lint của skill dm-web: hook khai trong frontmatter SKILL.md, chạy từ lúc skill được gọi tới hết cuộc trò chuyện.
 *   node gate.mjs post   PostToolUse (Edit|Write|MultiEdit): lint ngay file vừa sửa; có error thì báo Claude sửa liền
 *   node gate.mjs mark   PreToolUse (Bash): ghi giờ bắt đầu lệnh (và mốc đầu phiên)
 *   node gate.mjs post   PostToolUse (Bash): file giao diện git thấy đổi trong lúc lệnh chạy được tính là Claude đã sửa
 *                        (không lint ngay, Stop lint); ghi nhận lệnh report.mjs add
 *   node gate.mjs stop   Stop: lint lại mọi file giao diện Claude đã sửa trong phiên, kể cả bằng lệnh; còn error thì
 *                        chưa cho kết thúc. DESIGN.md đổi mà chưa gửi góp ý: nhắc một lần.
 * File người dùng hay công cụ khác sửa ngoài lúc Claude chạy lệnh không bị tính.
 * Biến quy tắc từ lời dặn thành cổng: Claude không thể "quên" chạy lint.
 * - Chỉ dùng lint-ui.ts và lint-motion.ts nằm cạnh file này (bản trong skill chỉ bật luật của quy tắc đã duyệt).
 * - Bỏ qua có chủ đích: comment `lint-ui-allow <rule> <lý do>` / `motion-lint-allow <rule> <lý do>` trong code.
 * - Stop chặn tối đa MAX_ROUNDS lần liền; sau đó cho qua và nhắc người dùng còn lỗi, tránh vòng lặp.
 * - Lỗi gì của chính hook thì thoát 0 và im lặng: không bao giờ làm hỏng phiên làm việc.
 * build-skill chép file này vào skill/dm-web/scripts/.
 */
import { spawnSync } from "node:child_process";
import { appendFileSync, existsSync, readFileSync, realpathSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(realpathSync(fileURLToPath(import.meta.url)));
const UI_FILE = /\.(tsx|jsx|ts|js|mjs|html|css|scss|vue|svelte)$/;
const SKIP_PATH = /(^|\/)(node_modules|dist|build|\.next|\.git|design-review)\//;
const MAX_ROUNDS = 3;
const MAX_LINES = 15;
const MAX_SCAN = 40; // số file tối đa ghi nhận sau một lệnh Bash

// lint-*.ts là TypeScript: Node ≥ 23.6 tự bỏ kiểu; 22.6–23.5 cần cờ; cũ hơn thì không chạy được bằng node trần
function nodeArgs() {
  const [maj, min] = process.versions.node.split(".").map(Number);
  if (maj > 23 || (maj === 23 && min >= 6)) return [];
  if (maj > 22 || (maj === 22 && min >= 6)) return ["--experimental-strip-types", "--no-warnings"];
  return null;
}

function lint(files, cwd) {
  const args = nodeArgs();
  if (!args) return { skipped: `Node ${process.versions.node} quá cũ để chạy lint (cần ≥ 22.6); chạy tay: npx tsx ${join(HERE, "lint-ui.ts")} <file>` };
  const out = [];
  for (const [script, norm] of [
    ["lint-ui.ts", (f) => ({ file: f.file, line: f.line, level: f.severity, rule: f.rule, msg: f.message })],
    ["lint-motion.ts", (f) => ({ file: f.file, line: f.line, level: f.level, rule: f.rule, msg: f.msg })],
  ]) {
    const path = join(HERE, script);
    if (!existsSync(path)) continue;
    const r = spawnSync(process.execPath, [...args, path, "--json", ...files], { cwd, encoding: "utf8", timeout: 20000 });
    try { out.push(...JSON.parse(r.stdout).findings.map(norm)); } catch { /* lint lỗi: bỏ qua, không chặn */ }
  }
  return { findings: out };
}

const stateFile = (sid) => join(tmpdir(), `dm-web-gate-${String(sid || "default").replace(/[^\w-]/g, "")}.json`);
const loadState = (sid) => { try { return JSON.parse(readFileSync(stateFile(sid), "utf8")); } catch { return { files: [], rounds: 0 }; } };
// Mốc giờ đầu phiên: file đổi sau mốc này mới tính là "đã sửa trong phiên"
const markStart = (st) => { if (!st.since) st.since = Date.now(); return st; };

/** File giao diện git thấy đổi (sửa hoặc mới) trong cwd, sửa sau mốc giờ `since` (giờ bắt đầu một lệnh Bash). */
function changedSince(cwd, since) {
  if (!since) return [];
  const r = spawnSync("git", ["status", "--porcelain", "-uall", "--", "."], { cwd, encoding: "utf8", timeout: 5000 });
  if (r.status !== 0 || !r.stdout) return [];
  const top = spawnSync("git", ["rev-parse", "--show-toplevel"], { cwd, encoding: "utf8", timeout: 5000 }).stdout?.trim();
  if (!top) return [];
  const out = [];
  for (const line of r.stdout.split("\n")) {
    if (out.length >= MAX_SCAN) break;
    if (!line || line.startsWith(" D") || line.startsWith("D ")) continue;
    const abs = resolve(top, line.slice(3).replace(/^.* -> /, "").replace(/^"|"$/g, ""));
    if (!UI_FILE.test(abs) || SKIP_PATH.test(abs) || /\.d\.ts$/.test(abs) || !abs.startsWith(resolve(cwd))) continue;
    try { if (statSync(abs).mtimeMs >= since) out.push(abs); } catch { /* đã xoá */ }
  }
  return out;
}
const saveState = (sid, s) => { try { writeFileSync(stateFile(sid), JSON.stringify(s)); } catch { /* bỏ qua */ } };

// Đường dẫn gọn: tương đối khi file nằm trong thư mục đang làm, còn không thì tuyệt đối (khỏi ../../..)
const show = (cwd, abs) => { const r = relative(cwd, abs); return r.startsWith("..") ? abs : r; };
const fmt = (fs) => fs.slice(0, MAX_LINES).map((f) => `${f.file}:${f.line} ${f.rule}: ${f.msg}`).join("\n") + (fs.length > MAX_LINES ? `\n… và ${fs.length - MAX_LINES} lỗi khác` : "");
const emit = (o) => process.stdout.write(JSON.stringify(o));

function mark(input) {
  const st = markStart(loadState(input.session_id));
  st.bashAt = Date.now();
  saveState(input.session_id, st);
}

function post(input) {
  const ti = input.tool_input ?? {};
  if (input.tool_name === "Bash") {
    const st = markStart(loadState(input.session_id));
    // File đổi trong lúc lệnh này chạy: Claude sửa bằng sed, heredoc, script. Lint để Stop làm.
    for (const f of changedSince(input.cwd || process.cwd(), st.bashAt)) if (!st.files.includes(f) && st.files.length < 200) st.files.push(f);
    if (/report\.mjs["']?\s+add\b/.test(String(ti.command ?? ""))) st.reported = true;
    delete st.bashAt;
    saveState(input.session_id, st);
    return;
  }
  const raw = ti.file_path ?? ti.notebook_path;
  if (typeof raw !== "string") return;
  const cwd = input.cwd || process.cwd();
  const abs = resolve(cwd, raw);
  if (!UI_FILE.test(abs) || SKIP_PATH.test(abs) || /\.d\.ts$/.test(abs) || !existsSync(abs)) return;
  const st = markStart(loadState(input.session_id));
  if (!st.files.includes(abs)) st.files.push(abs);
  saveState(input.session_id, st);

  const res = lint([show(cwd, abs)], cwd);
  if (res.skipped) return emit({ hookSpecificOutput: { hookEventName: "PostToolUse", additionalContext: `[dm-web] ${res.skipped}` } });
  const errors = res.findings.filter((f) => f.level === "error");
  const warns = res.findings.filter((f) => f.level === "warn");
  if (errors.length) {
    return emit({
      decision: "block",
      reason: `[dm-web] lint còn ${errors.length} lỗi trong file vừa sửa, sửa ngay rồi làm tiếp:\n${fmt(errors)}\nCố ý lệch thì thêm comment \`lint-ui-allow <rule> <lý do>\` (hoặc motion-lint-allow) trên dòng đó.`,
    });
  }
  if (warns.length) emit({ hookSpecificOutput: { hookEventName: "PostToolUse", additionalContext: `[dm-web] lint cảnh báo (nên sửa hoặc ghi allow kèm lý do):\n${fmt(warns)}` } });
}

function designNudge(cwd, st, sid) {
  // DESIGN.md đổi trong phiên mà chưa gửi góp ý nào: nhắc MỘT lần. Lời sửa chỉ cho dự án này thì ở DESIGN.md là đúng.
  if (st.reported || st.designNudged || !st.since) return false;
  const file = join(cwd, "DESIGN.md");
  try { if (statSync(file).mtimeMs < st.since) return false; } catch { return false; }
  st.designNudged = true; saveState(sid, st);
  emit({
    decision: "block",
    reason: "[dm-web] DESIGN.md vừa đổi trong phiên mà chưa gửi góp ý nào về thư viện. Có lời sửa nào của người dùng đúng cho mọi dự án không (quy tắc report-feedback-to-library)? Có thì ghi bằng report.mjs add và báo một dòng; chỉ riêng dự án này thì không cần làm gì, kết thúc luôn.",
  });
  return true;
}

function stop(input) {
  const st = loadState(input.session_id);
  const cwd = input.cwd || process.cwd();
  const files = st.files.filter(existsSync);
  if (!files.length) return void designNudge(cwd, st, input.session_id);
  const res = lint(files.map((f) => show(cwd, f)), cwd);
  if (res.skipped) return;
  const errors = res.findings.filter((f) => f.level === "error");
  if (!errors.length) { st.rounds = 0; saveState(input.session_id, st); return void designNudge(cwd, st, input.session_id); }
  if (st.rounds >= MAX_ROUNDS) {
    st.rounds = 0; saveState(input.session_id, st);
    return emit({ systemMessage: `dm-web: còn ${errors.length} lỗi lint sau ${MAX_ROUNDS} lần nhắc, Claude chưa sửa được. Xem lại trước khi dùng.` });
  }
  st.rounds += 1; saveState(input.session_id, st);
  emit({
    decision: "block",
    reason: `[dm-web] Chưa xong: các file giao diện đã sửa còn ${errors.length} lỗi lint (lần ${st.rounds}/${MAX_ROUNDS}):\n${fmt(errors)}\nSửa hết, hoặc ghi allow kèm lý do. Không sửa được thì nói rõ trong câu trả lời ("Chưa sửa được: …").`,
  });
}

let raw = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", (c) => (raw += c));
process.stdin.on("end", () => {
  // Nhật ký một dòng mỗi lần hook chạy (thư mục tạm của máy): để biết hook có thật sự được gọi
  try { appendFileSync(join(tmpdir(), "dm-web-hooks.log"), `${new Date().toISOString()} gate ${process.argv[2] ?? ""}\n`); } catch { /* bỏ qua */ }
  try {
    const input = JSON.parse(raw || "{}");
    if (process.argv[2] === "mark") mark(input);
    else if (process.argv[2] === "post") post(input);
    else if (process.argv[2] === "stop") stop(input);
  } catch { /* im lặng */ }
});
