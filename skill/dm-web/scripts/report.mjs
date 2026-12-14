#!/usr/bin/env node
/**
 * Góp ý từ các dự án (mọi máy) gửi ngược về thư viện design-master. Chỉ cần Node (và gh khi gửi qua GitHub).
 * build-skill chép file này vào skill/dm-web/scripts/ kèm report.config.json (repo GitHub nhận góp ý).
 *
 *   node report.mjs add  < entry.json   ghi một góp ý (JSON trên stdin)
 *   node report.mjs send                gửi lại các góp ý còn kẹt ở ~/.claude/dm-reports.jsonl
 *   node report.mjs pull                (máy chủ thư viện) kéo góp ý từ GitHub Issues vào reports.jsonl, đóng issue
 *   node report.mjs list [--all]        góp ý chưa xử lý (--all: cả đã xử lý)
 *   node report.mjs import              chuyển góp ý kẹt ở ~/.claude/dm-reports.jsonl thẳng vào thư viện (máy chủ)
 *   node report.mjs root                in đường dẫn repo design-master
 *
 * Góp ý: { kind, target?, quote?, context, suggestion?, project?, product? }
 *   kind: new (sở thích chưa có quy tắc) | change (người dùng sửa lại thứ làm theo quy tắc) | conflict (hai quy tắc
 *         hoặc quy tắc với DESIGN.md chọi nhau) | unclear (quy tắc mơ hồ, phải đoán)
 *   target: id quy tắc / hiệu ứng liên quan, hoặc null; quote: nguyên lời người dùng
 *
 * Gửi đi đâu (add):
 *   - Máy chủ thư viện (repo có file .dm-owner, không commit): nối vào catalog/<product>/reports.jsonl.
 *   - Máy khác: mở một issue ở repo GitHub trong report.config.json bằng gh. Chủ thư viện chạy `pull` để kéo về.
 *   - gh thiếu, chưa đăng nhập, mất mạng: giữ ở ~/.claude/dm-reports.jsonl, chạy `send` sau.
 * Trạng thái (accepted, dismissed, resolved) nằm ở reports-state.json, do người dùng bấm ở gallery; script không đổi.
 * DM_REPORTS_FILE=<file>: ghi thẳng vào file đó (để thử).
 */
import { execFileSync } from "node:child_process";
import { appendFileSync, existsSync, mkdirSync, readFileSync, realpathSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const KINDS = ["new", "change", "conflict", "unclear"];
const ID = /^[a-z0-9-]+$/;
const REPORT_ID = /^r-[a-z0-9]+-[a-z0-9]+$/;
const OUTBOX = join(homedir(), ".claude", "dm-reports.jsonl");
const HERE = dirname(realpathSync(fileURLToPath(import.meta.url)));
const BLOCK = /```json dm-report\n([\s\S]*?)\n```/;

function findRoot() {
  let dir = HERE;
  for (;;) {
    if (existsSync(join(dir, "catalog", "products.yaml"))) return dir;
    const up = dirname(dir);
    if (up === dir) return null;
    dir = up;
  }
}
const root = findRoot();
const isOwner = Boolean(root && existsSync(join(root, ".dm-owner")));

function config() {
  for (const f of [join(HERE, "report.config.json"), root && join(root, "catalog", "feedback-channel.json")]) {
    if (f && existsSync(f)) return JSON.parse(readFileSync(f, "utf8"));
  }
  return {};
}
const { github: REPO, titlePrefix: PREFIX = "[dm-report]", trusted: TRUSTED_LOGINS = [] } = config();

const str = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/** Kiểm và cắt một góp ý. keep: giữ id/at có sẵn (khi kéo từ GitHub hoặc gửi lại). */
function clean(raw, cwd, keep = false) {
  if (!raw || typeof raw !== "object") throw new Error("cần một object JSON");
  const kind = String(raw.kind ?? "");
  if (!KINDS.includes(kind)) throw new Error(`kind phải là ${KINDS.join(" | ")}`);
  const target = raw.target == null || raw.target === "" ? null : String(raw.target);
  if (target !== null && !ID.test(target)) throw new Error("target phải là id (chữ thường, số, gạch ngang) hoặc null");
  const product = str(raw.product, 20) || "web";
  if (!ID.test(product)) throw new Error("product không hợp lệ");
  const keptAt = keep && typeof raw.at === "string" && !Number.isNaN(Date.parse(raw.at)) ? new Date(raw.at).toISOString() : null;
  const e = {
    id: keep && typeof raw.id === "string" && REPORT_ID.test(raw.id) ? raw.id : `r-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    at: keptAt ?? new Date().toISOString(),
    product,
    kind,
    target,
    project: str(raw.project, 80) || basename(cwd),
    quote: str(raw.quote, 1000),
    context: str(raw.context, 1000),
    suggestion: str(raw.suggestion, 1000),
    from: str(raw.from, 60) || "claude",
  };
  if (!e.context && !e.quote) throw new Error("cần ít nhất quote hoặc context");
  return e;
}

function readLines(file) {
  if (!existsSync(file)) return [];
  const out = [];
  for (const line of readFileSync(file, "utf8").split("\n")) {
    if (!line.trim()) continue;
    try { out.push(JSON.parse(line)); } catch { /* dòng hỏng: bỏ qua, validate sẽ báo */ }
  }
  return out;
}

/** Mọi sản phẩm chung một hộp thư (catalog/web/reports.jsonl): gallery, list, pull và validate chỉ đọc file này; `product` của từng dòng cho biết nó thuộc sản phẩm nào. */
function libraryFile(product) {
  if (!existsSync(join(root, "catalog", product))) throw new Error(`không có catalog/${product}/ trong ${root}`);
  return join(root, "catalog", "web", "reports.jsonl");
}

function append(file, entry) {
  mkdirSync(dirname(file), { recursive: true });
  appendFileSync(file, JSON.stringify(entry) + "\n");
}

const gh = (args, input) => execFileSync("gh", args, { input, encoding: "utf8", stdio: ["pipe", "pipe", "pipe"], timeout: 30000 }).trim();

function issueBody(e) {
  const quote = e.quote ? e.quote.split("\n").map((l) => `> ${l}`).join("\n") + "\n\n" : "";
  return [
    `Góp ý tự động từ skill dm-web (scripts/report.mjs). Chủ thư viện kéo về bằng \`npm run reports:pull\`; đừng sửa khối JSON bên dưới.`,
    "",
    `**Loại:** ${e.kind} · **Quy tắc:** ${e.target ?? "chưa có"} · **Dự án:** ${e.project}`,
    "",
    quote + (e.context ? `${e.context}\n\n` : "") + (e.suggestion ? `→ ${e.suggestion}\n` : ""),
    "```json dm-report",
    JSON.stringify(e, null, 2),
    "```",
  ].join("\n");
}

/** Mở issue; trả URL. Ném lỗi nếu không gửi được. */
function sendIssue(e) {
  if (!REPO) throw new Error("chưa cấu hình repo GitHub (report.config.json)");
  const title = `${PREFIX} ${e.kind}${e.target ? ` · ${e.target}` : ""} · ${e.project}`.slice(0, 200);
  return gh(["issue", "create", "--repo", REPO, "--title", title, "--body-file", "-"], issueBody(e));
}

// Ai được coi là người trong (không đánh dấu external)
const TRUSTED = new Set(["OWNER", "MEMBER", "COLLABORATOR"]);
// Form issue (.github/ISSUE_TEMPLATE/rule-feedback.yml) ra thân dạng "### Nhãn\n\ngiá trị"
const FORM = {
  "Loại góp ý": "kind", "Id quy tắc hoặc hiệu ứng liên quan": "target", "Bạn muốn gì (nguyên lời)": "quote",
  "Bối cảnh": "context", "Thư viện nên đổi thế nào": "suggestion", "Dự án / sản phẩm (tuỳ chọn)": "project",
};
function fromForm(body) {
  const raw = {};
  for (const m of body.matchAll(/^###\s+(.+?)\s*$\n([\s\S]*?)(?=^###\s|(?![\s\S]))/gm)) {
    const key = FORM[m[1].trim()];
    const val = m[2].trim();
    if (key && val && val !== "_No response_") raw[key] = val;
  }
  if (!raw.kind) throw new Error("không phải form góp ý (thiếu \"Loại góp ý\")");
  raw.kind = raw.kind.split(":")[0].trim();
  // id gõ tay có thể sai dạng: giữ trong bối cảnh thay vì bỏ cả góp ý
  if (raw.target) {
    const t = raw.target.trim().toLowerCase().replace(/^`|`$/g, "");
    if (ID.test(t)) raw.target = t;
    else { raw.context = `${raw.context ?? ""}${raw.context ? " " : ""}(id ghi: ${raw.target})`; delete raw.target; }
  }
  return raw;
}

const why = (err) => String(err?.stderr || err?.message || err).trim().split("\n")[0];

async function stdin() {
  if (process.stdin.isTTY) throw new Error("đưa JSON qua stdin, vd: node report.mjs add <<'EOF' {…} EOF");
  let s = "";
  for await (const c of process.stdin) s += c;
  return s;
}

const [cmd = "list", ...args] = process.argv.slice(2);

try {
  if (cmd === "root") {
    if (!root) throw new Error("không tìm thấy repo design-master (skill được chép, không phải clone)");
    console.log(root);
  } else if (cmd === "add") {
    const entry = clean(JSON.parse(await stdin()), process.cwd());
    const label = `${entry.id} (${entry.kind}${entry.target ? ` · ${entry.target}` : ""})`;
    if (process.env.DM_REPORTS_FILE) {
      append(process.env.DM_REPORTS_FILE, entry);
      console.log(`Đã ghi góp ý ${label} vào ${process.env.DM_REPORTS_FILE}`);
    } else if (isOwner) {
      const file = libraryFile(entry.product);
      append(file, entry);
      console.log(`Đã ghi góp ý ${label} vào ${file}`);
    } else {
      try {
        console.log(`Đã gửi góp ý ${label}: ${sendIssue(entry)}`);
      } catch (err) {
        append(OUTBOX, entry);
        console.log(`Chưa gửi được lên GitHub (${why(err)}). Góp ý ${label} nằm tạm ở ${OUTBOX}; chạy \`node ${join(HERE, "report.mjs")} send\` khi có mạng hoặc đã \`gh auth login\`.`);
      }
    }
  } else if (cmd === "send") {
    const pending = readLines(OUTBOX);
    if (!pending.length) { console.log("Không có góp ý nào đang chờ gửi."); process.exit(0); }
    const left = [];
    for (const raw of pending) {
      const e = clean(raw, process.cwd(), true);
      try {
        if (isOwner) append(libraryFile(e.product), e);
        else console.log(`Đã gửi ${e.id}: ${sendIssue(e)}`);
      } catch (err) { left.push(raw); console.error(`Chưa gửi được ${e.id}: ${why(err)}`); }
    }
    writeFileSync(OUTBOX, left.map((x) => JSON.stringify(x) + "\n").join(""));
    console.log(`Đã gửi ${pending.length - left.length}/${pending.length}.`);
    if (left.length) process.exit(1);
  } else if (cmd === "pull") {
    if (!root) throw new Error("chạy pull trong repo design-master");
    if (!REPO) throw new Error("chưa cấu hình catalog/feedback-channel.json");
    // gh api để có author_association: người ngoài (không phải chủ / thành viên / cộng tác viên) được đánh dấu external
    const issues = gh(["api", "--paginate", `repos/${REPO}/issues?state=open&per_page=100`, "--jq",
      ".[] | {number, title, body, login: .user.login, assoc: .author_association, url: .html_url, pr: (.pull_request != null), labels: [.labels[].name]}"])
      .split("\n").filter(Boolean).map((l) => JSON.parse(l));
    const known = new Map();
    for (const r of readLines(libraryFile("web"))) { if (r.issue) known.set(r.issue, r.id); known.set(r.id, r.id); }
    let added = 0, closed = 0, skipped = 0;
    for (const is of issues.filter((i) => !i.pr && (i.title.startsWith(PREFIX) || i.labels.includes("dm-report")))) {
      let id = known.get(is.number);
      const alreadyKnown = Boolean(id);
      if (!id) {
        let e;
        try {
          const m = BLOCK.exec(is.body ?? "");
          // Có khối JSON (report.mjs add gửi) thì đọc khối đó; không thì đọc form issue người điền tay
          e = clean(m ? JSON.parse(m[1]) : fromForm(is.body ?? ""), "unknown", Boolean(m));
        } catch (err) { skipped++; console.error(`Bỏ qua issue #${is.number}: ${why(err)}`); continue; }
        if (known.has(e.id)) e.id = `r-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
        e.from = `gh:${is.login ?? "unknown"}`;
        Object.assign(e, { issue: is.number, url: is.url });
        // author_association có thể là NONE với tài khoản quản trị org (thành viên ẩn): danh sách trusted trong feedback-channel.json
        if (!TRUSTED.has(is.assoc) && !TRUSTED_LOGINS.includes(is.login)) e.external = true;
        append(libraryFile(e.product), e);
        known.set(is.number, e.id); known.set(e.id, e.id);
        id = e.id; added++;
      }
      // Ghi trước, đóng sau: đóng lỗi thì lần pull sau thấy số issue đã có, chỉ đóng lại, không ghi trùng
      // Đã ghi từ lần trước (danh sách của GitHub có thể còn trễ): chỉ đóng, không cảm ơn lần nữa
      const thanks = alreadyKnown ? [] : ["--comment", `Đã nhận vào hộp góp ý của thư viện (${id}). Cảm ơn bạn! Chủ thư viện sẽ xem và quyết; góp ý được nhận thành quy tắc đề xuất để duyệt.`];
      try { gh(["issue", "close", String(is.number), "--repo", REPO, ...thanks]); closed++; }
      catch (err) { console.error(`Chưa đóng được issue #${is.number}: ${why(err)}`); }
    }
    console.log(`Kéo từ ${REPO}: ${added} góp ý mới, đóng ${closed} issue${skipped ? `, ${skipped} issue lỗi để nguyên` : ""}.`);
  } else if (cmd === "list") {
    if (!root) throw new Error("không tìm thấy repo design-master");
    const all = args.includes("--all");
    const stateFile = join(root, "catalog", "web", "reports-state.json");
    const state = existsSync(stateFile) ? JSON.parse(readFileSync(stateFile, "utf8")) : {};
    const rows = readLines(process.env.DM_REPORTS_FILE || join(root, "catalog", "web", "reports.jsonl"))
      .map((e) => ({ ...e, st: state[e.id] ?? {} }))
      .filter((e) => all || !e.st.resolved && e.st.status !== "dismissed");
    if (!rows.length) { console.log("Không có góp ý nào chờ xử lý."); process.exit(0); }
    const by = new Map();
    for (const e of rows) by.set(e.target ?? "(chưa có quy tắc)", [...(by.get(e.target ?? "(chưa có quy tắc)") ?? []), e]);
    for (const [t, list] of [...by].sort((a, b) => b[1].length - a[1].length)) {
      const projects = new Set(list.map((e) => e.project)).size;
      console.log(`■ ${t}  ·  ${list.length} góp ý từ ${projects} dự án`);
      for (const e of list) {
        const st = e.st.resolved ? `xong: ${e.st.resolved}` : e.st.status === "accepted" ? "NHẬN XỬ LÝ" : e.st.status ?? "mới";
        console.log(`  - ${e.id} [${e.kind}] ${e.project} · ${e.from}${e.url ? ` ${e.url}` : ""} · ${e.at.slice(0, 10)} · ${st}`);
        if (e.quote) console.log(`    "${e.quote}"`);
        if (e.context) console.log(`    ${e.context}`);
        if (e.suggestion) console.log(`    → ${e.suggestion}`);
      }
      console.log("");
    }
  } else if (cmd === "import") {
    if (!isOwner) throw new Error("import chỉ chạy ở máy chủ thư viện (repo có .dm-owner); máy khác dùng `send`");
    const pending = readLines(OUTBOX);
    if (!pending.length) { console.log(`Không có gì trong ${OUTBOX}.`); process.exit(0); }
    for (const raw of pending) { const e = clean(raw, process.cwd(), true); append(libraryFile(e.product), e); }
    writeFileSync(OUTBOX, "");
    console.log(`Đã chuyển ${pending.length} góp ý vào thư viện.`);
  } else {
    throw new Error(`lệnh không biết: ${cmd} (add | send | pull | list | import | root)`);
  }
} catch (e) {
  console.error(`report: ${why(e)}`);
  process.exit(1);
}
