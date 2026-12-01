import { execFile } from "node:child_process";
import { defineConfig, type Plugin, type ViteDevServer } from "vite";
import react from "@vitejs/plugin-react";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

/**
 * API duyệt (chỉ chạy ở dev server). Quyết định nằm trong file nguồn, commit/diff được.
 *   POST /__review   {id, status, note?}  → ghi status (+ review_note nếu có) vào frontmatter catalog/{effects,rules}/<id>.md
 *   POST /__feedback {op:"add", entry} | {op:"remove", at}  → thêm / gỡ góp ý trong catalog/web/feedback.json
 *   POST /__reports  {id, status}         → nhận xử lý / bỏ qua / trả về mới một góp ý từ dự án (catalog/web/reports-state.json)
 *   POST /__reports-pull                  → kéo góp ý từ GitHub Issues (scripts/report.mjs pull); cũng tự chạy khi mở dev server ở máy chủ thư viện
 * Sau mỗi lần ghi, sinh lại skill (quy tắc đề xuất chỉ vào skill khi đã duyệt).
 */
let rebuildTimer: ReturnType<typeof setTimeout> | undefined;
function rebuildSkill(root: string) {
  clearTimeout(rebuildTimer);
  rebuildTimer = setTimeout(() => {
    execFile("npx", ["tsx", "scripts/build-skill.ts"], { cwd: root }, (e, out, errOut) => {
      if (e) console.error("[review] sinh lại skill lỗi:", errOut || e.message);
      else console.log("[review]", out.trim().split("\n").join(" | "));
    });
  }, 800);
}

const STATUSES = ["draft", "approved", "rejected", "changes"];
const ID = /^[a-z0-9-]+$/;

type Handler = (body: Record<string, unknown>, root: string) => void;
function post(path: string, handle: Handler) {
  return (server: ViteDevServer) => {
    server.middlewares.use(path, (req, res) => {
      if (req.method !== "POST") { res.statusCode = 405; return res.end(); }
      let raw = "";
      req.on("data", (c) => (raw += c));
      req.on("end", () => {
        res.setHeader("content-type", "application/json");
        try { handle(JSON.parse(raw), server.config.root); res.end(JSON.stringify({ ok: true })); }
        catch (e) { res.statusCode = 400; res.end(JSON.stringify({ ok: false, error: String(e) })); }
      });
    });
  };
}

const review: Handler = ({ id, status, note }, root) => {
  if (typeof id !== "string" || !ID.test(id) || !STATUSES.includes(String(status))) throw new Error("bad input");
  const file = ["catalog/web/effects", "catalog/web/rules"].map((d) => join(root, d, `${id}.md`)).find(existsSync);
  if (!file) throw new Error("not found");
  let next = readFileSync(file, "utf8").replace(/^status:.*$/m, `status: ${status}`);
  if (typeof note === "string") next = next.replace(/^review_note:.*$/m, `review_note: ${JSON.stringify(note.slice(0, 500))}`);
  writeFileSync(file, next);
  rebuildSkill(root);
};

const str = (v: unknown, max: number) => (typeof v === "string" ? v.slice(0, max) : "");
const feedback: Handler = ({ op, entry, at }, root) => {
  const file = join(root, "catalog/web/feedback.json");
  const data = JSON.parse(readFileSync(file, "utf8")) as { items: Record<string, unknown>[] };
  if (op === "add") {
    const e = entry as Record<string, unknown>;
    if (typeof e?.id !== "string" || !ID.test(e.id) || !["effects", "rules"].includes(String(e.kind))) throw new Error("bad entry");
    if (!existsSync(join(root, "catalog/web", String(e.kind), `${e.id}.md`))) throw new Error("not found");
    const reasons = Array.isArray(e.reasons) ? e.reasons.filter((r): r is string => typeof r === "string").slice(0, 10).map((r) => r.slice(0, 80)) : [];
    const clean = { id: e.id, kind: e.kind, part: str(e.part, 80), reasons, note: str(e.note, 1000), at: str(e.at, 40) || new Date().toISOString() };
    if (!clean.reasons.length && !clean.note.trim()) throw new Error("góp ý trống");
    data.items.push(clean);
  } else if (op === "remove") {
    data.items = data.items.filter((x) => x.at !== at);
  } else throw new Error("bad op");
  writeFileSync(file, JSON.stringify(data, null, 2) + "\n");
};

const REPORT_ID = /^r-[a-z0-9]+-[a-z0-9]+$/;
const reports: Handler = ({ id, status }, root) => {
  if (typeof id !== "string" || !REPORT_ID.test(id) || !["new", "accepted", "dismissed"].includes(String(status))) throw new Error("bad input");
  if (!readFileSync(join(root, "catalog/web/reports.jsonl"), "utf8").includes(`"id":"${id}"`)) throw new Error("not found");
  const file = join(root, "catalog/web/reports-state.json");
  // Đọc ngay trước khi ghi: Claude ở dự án khác có thể đang ghi cùng lúc
  const state = JSON.parse(readFileSync(file, "utf8")) as Record<string, { status?: string; resolved?: string }>;
  const prev = state[id] ?? {};
  if (status === "new") delete prev.status; else prev.status = String(status);
  if (Object.keys(prev).length) state[id] = prev; else delete state[id];
  writeFileSync(file, JSON.stringify(state, null, 2) + "\n");
};

function pullReports(root: string): Promise<string> {
  return new Promise((resolve, reject) => {
    execFile("node", ["scripts/report.mjs", "pull"], { cwd: root, timeout: 60000 }, (e, out, errOut) => {
      if (e) reject(new Error((errOut || e.message).trim().split("\n").pop()));
      else resolve(out.trim());
    });
  });
}

function reviewApi(): Plugin {
  return {
    name: "design-master-review",
    configureServer(server) {
      post("/__review", review)(server);
      post("/__feedback", feedback)(server);
      post("/__reports", reports)(server);
      server.middlewares.use("/__reports-pull", (req, res) => {
        if (req.method !== "POST") { res.statusCode = 405; return res.end(); }
        res.setHeader("content-type", "application/json");
        pullReports(server.config.root)
          .then((msg) => res.end(JSON.stringify({ ok: true, msg })))
          .catch((e) => { res.statusCode = 500; res.end(JSON.stringify({ ok: false, error: String(e.message) })); });
      });
      // Máy chủ thư viện: mở gallery là kéo góp ý mới từ các máy khác về
      if (existsSync(join(server.config.root, ".dm-owner"))) {
        pullReports(server.config.root).then((m) => console.log("[reports]", m), (e) => console.warn("[reports] chưa kéo được góp ý:", e.message));
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), reviewApi()],
  server: { port: 5178 },
});
