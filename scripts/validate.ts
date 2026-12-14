/**
 * Kiểm cả thư viện (quy tắc UI + hiệu ứng): frontmatter, giá trị taxonomy, đủ mục thân, demo, related hai chiều,
 * autoplay, góp ý, kịch bản eval. Lỗi in dạng `rules/<id>.md: …` / `effects/<id>.md: …`; cảnh báo (⚠) không làm hỏng exit code.
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { parse } from "yaml";
import {
  AUTOPLAY_VERBS, DIR, ROOT, demoPath, hasDemo, interactionsFor, loadEffects, loadFeedback, loadProducts, loadRules, loadTaxonomy, openFeedback, picturePath, ruleDemoPath,
  type Effect, type ItemType, type Rule, type Taxonomy,
} from "./lib.ts";
import { leadSentence, sections, splitPicture, verdicts } from "../gallery/ruleSections.ts";

// Sản phẩm đang kiểm: web trước (quy tắc + hiệu ứng + mọi phần khác), rồi quy tắc của từng sản phẩm live còn lại (cuối file).
// Các hàm kiểm đọc `tax`, `ruleIds`, `effectIds`, `prefix` của sản phẩm đang kiểm.
let tax: Taxonomy = loadTaxonomy();
let prefix = "";            // "" cho web (lỗi in `rules/<id>.md`), "video/" cho sản phẩm khác
let ruleDemos = true;       // products.yaml › rule_demos: false = sản phẩm chưa có khung demo, quy tắc khai demo: false
const keys = (k: string) => Object.keys(tax[k] ?? {});
const errors: string[] = [];
const warnings: string[] = [];
const err = (f: string, m: string) => errors.push(`${f}: ${m}`);
const warn = (f: string, m: string) => warnings.push(`${f}: ${m}`);

const effects = loadEffects();
const rules = loadRules();
let effectIds = new Set(effects.map((e) => e.id));
let ruleIds = new Set(rules.map((r) => r.id));
const pathOf = (type: ItemType, x: { file: string }) => `${prefix}${DIR[type]}/${x.file}`;

// ---------- Trường chung của mọi mục ----------
function checkShared(type: ItemType, x: Effect | Rule) {
  const f = pathOf(type, x);
  if (`${x.id}.md` !== x.file) err(f, `id "${x.id}" không khớp tên file`);
  if (!x.name_vi) err(f, "thiếu name_vi");
  if (!keys("status").includes(x.status)) err(f, `status="${x.status}" không có trong taxonomy.status`);
  const allowed = interactionsFor(tax, type);
  if (!x.interaction) err(f, "thiếu interaction");
  else if (!allowed.includes(x.interaction)) err(f, `interaction "${x.interaction}" không hợp lệ cho ${DIR[type]} (taxonomy.interactions: ${allowed.join(" | ")})`);
  // related trỏ được cả hai chiều: quy tắc ↔ hiệu ứng
  (x.related ?? []).forEach((r) => { if (!ruleIds.has(r) && !effectIds.has(r)) err(f, `related "${r}" không phải quy tắc hay hiệu ứng nào`); });
  if (x.sources !== undefined && !Array.isArray(x.sources)) err(f, "sources phải là mảng");
  else (x.sources ?? []).forEach((s) => { if (!/^https:\/\//.test(s.url ?? "")) err(f, `source url không hợp lệ: ${s.url}`); });
  const ap = x.autoplay;
  if (ap !== undefined) {
    if (!Array.isArray(ap)) err(f, "autoplay phải là mảng các bước");
    else ap.forEach((st, n) => {
      if (!Array.isArray(st) || !(st[0] in AUTOPLAY_VERBS)) return err(f, `autoplay[${n}] không hợp lệ: ${JSON.stringify(st)}`);
      if (st.length < AUTOPLAY_VERBS[st[0]]) err(f, `autoplay[${n}] thiếu tham số: ${JSON.stringify(st)}`);
    });
    if (x.interaction === "static") err(f, "interaction static không cần autoplay");
  }
}

function checkDemoImports(f: string, src: string, allowed: string[]) {
  const bad = [...src.matchAll(/from\s+["']([^"']+)["']/g)].map((m) => m[1]).filter((m) => !allowed.includes(m));
  if (bad.length) err(f, `demo import ngoài phạm vi: ${bad.join(", ")}`);
}

function checkSections(f: string, body: string, required: string[]) {
  let pos = -1;
  for (const sec of required) { const i = body.indexOf(sec); if (i < 0) err(f, `thiếu mục "${sec}"`); else if (i < pos) err(f, `mục "${sec}" sai thứ tự`); else pos = i; }
}

// ---------- Hiệu ứng ----------
const EFFECT_SECTIONS = ["## Là gì", "## So với bản thuần", "## Khi dùng / khi tránh", "## Thông số", "## Lỗi thường gặp", "## Ghi chú nền tảng"];
const COMPARE_PARTS = ["**Bản thuần:**", "**Có hiệu ứng:**", "**Tại sao khác:**", "**Khi bản thuần tốt hơn:**"];

for (const e of effects) {
  const f = pathOf("effect", e);
  checkShared("effect", e);
  if (ruleIds.has(e.id)) err(f, `id "${e.id}" trùng với một quy tắc`);
  for (const k of ["name", "reduced_motion"] as const) if (!e[k]) err(f, `thiếu ${k}`);
  const one = (field: keyof Effect, taxKey: string) => { if (!keys(taxKey).includes(e[field] as string)) err(f, `${String(field)}="${e[field]}" không có trong taxonomy.${taxKey}`); };
  const many = (field: keyof Effect, taxKey: string) => {
    const v = e[field] as string[];
    if (!Array.isArray(v) || v.length === 0) return err(f, `${String(field)} phải là mảng ≥1`);
    v.forEach((x) => { if (!keys(taxKey).includes(x)) err(f, `${String(field)} chứa "${x}" không có trong taxonomy.${taxKey}`); });
  };
  one("category", "categories"); one("intensity", "intensity"); one("cost", "cost"); one("a11y_risk", "a11y_risk");
  many("purpose", "purposes"); many("components", "components"); many("platforms", "platforms");
  for (const s of keys("systems")) {
    const v = e.systems?.[s];
    if (!v) err(f, `thiếu systems.${s}`);
    else { if (!keys("fit").includes(v.fit)) err(f, `systems.${s}.fit "${v.fit}" không hợp lệ`); if (!v.note || v.note.length < 15) err(f, `systems.${s}.note quá ngắn`); }
  }
  if (!e.params?.duration || !e.params?.easing) err(f, "params cần duration và easing");
  if (!Array.isArray(e.sources) || e.sources.length === 0) err(f, "cần ≥1 source");
  checkSections(f, e.body, EFFECT_SECTIONS);
  COMPARE_PARTS.forEach((p) => { if (!e.body.includes(p)) err(f, `"So với bản thuần" thiếu ${p}`); });
  if (!hasDemo(e.id)) err(f, `thiếu catalog/web/demos/${e.id}.tsx`);
  else {
    const src = readFileSync(demoPath(e.id), "utf8");
    if (!/export function Plain\b/.test(src)) err(f, "demo thiếu export function Plain");
    if (!/export function Animated\b/.test(src)) err(f, "demo thiếu export function Animated");
    checkDemoImports(f, src, ["react", "motion/react", "../tokens", "./_kit"]);
  }
}

// ---------- Quy tắc UI ----------
const RULE_SECTIONS = ["## Quy tắc", "## Vì sao", "## Sai và đúng", "## Ngoại lệ", "## Cách kiểm"];
const RULE_COMPARE = ["**Sai:**", "**Đúng:**", "**Tại sao khác:**"];

function checkRule(r: Rule) {
  const f = pathOf("rule", r);
  checkShared("rule", r);
  if (r.short === undefined) warn(pathOf("rule", r), "thiếu short: câu ≤120 ký tự cho RULES.md (đang dùng câu rule dài)");
  else if ([...String(r.short)].length > 120) err(pathOf("rule", r), `short dài ${[...String(r.short)].length} ký tự, tối đa 120`);
  if (r.scope !== undefined && !["fixed", "project"].includes(r.scope)) err(pathOf("rule", r), `scope "${r.scope}" phải là fixed | project`);
  if (r.scope === "fixed" && r.strength !== "must") err(pathOf("rule", r), "scope: fixed chỉ dành cho quy tắc strength: must");
  if (r.verified_at !== undefined) {
    const d = Date.parse(String(r.verified_at));
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(r.verified_at)) || Number.isNaN(d)) err(pathOf("rule", r), `verified_at "${r.verified_at}" phải là YYYY-MM-DD`);
    else if (Date.now() - d > 365 * 864e5) warn(pathOf("rule", r), `nguồn kiểm lần cuối ${r.verified_at}, quá 12 tháng: mở lại nguồn rồi cập nhật verified_at`);
  }
  if (effectIds.has(r.id)) err(f, `id "${r.id}" trùng với một hiệu ứng`);
  if (!r.rule) err(f, "thiếu rule");
  if (r.rule && r.rule.length > 260) err(f, "rule quá dài (>260 ký tự): đây là câu một dòng cho RULES.md của skill");
  const one = (v: string, taxKey: string, name: string) => { if (!keys(taxKey).includes(v)) err(f, `${name}="${v}" không có trong taxonomy.${taxKey}`); };
  one(r.group, "rule_groups", "group"); one(r.kind, "rule_kinds", "kind"); one(r.strength, "strength", "strength"); one(r.origin, "origin", "origin");
  if (!Array.isArray(r.components)) err(f, "components phải là mảng");
  else r.components.forEach((x) => { if (!keys("components").includes(x)) err(f, `components chứa "${x}" không có trong taxonomy.components`); });
  checkSections(f, r.body, RULE_SECTIONS);
  RULE_COMPARE.forEach((p) => { if (!r.body.includes(p)) err(f, `"Sai và đúng" thiếu ${p}`); });
  // Định dạng mà trang quy tắc (gallery/ruleSections.ts) cần để đặt Sai/Đúng dưới demo
  const sec = sections(r.body);
  const v = verdicts(sec["Sai và đúng"] ?? "");
  if (!v) err(f, `"Sai và đúng" phải có đúng 3 dòng bắt đầu bằng **Sai:**, **Đúng:**, **Tại sao khác:** theo thứ tự`);
  else (["wrong", "right", "diff"] as const).forEach((k) => { if (v[k].length < 20) err(f, `"Sai và đúng": phần ${k} quá ngắn`); });
  const [lead] = leadSentence(sec["Vì sao"] ?? "");
  if (lead.length > 220) err(f, `câu đầu của "Vì sao" dài ${lead.length} ký tự (>220): câu đầu phải là lý do chính, đứng một mình`);
  if (r.origin === "proposed" && !(r.sources ?? []).length) err(f, "quy tắc đề xuất (origin: proposed) cần ≥1 nguồn");
  // Người dùng duyệt bằng mắt: quy tắc giao diện phải có demo Sai/Đúng. Chỉ quy tắc cách làm việc (kind: process) được bỏ demo,
  // trừ sản phẩm chưa có khung demo (products.yaml › rule_demos: false): mọi quy tắc khai demo: false.
  if (r.parts) return; // quy tắc gộp: hình và các phần kiểm ở checkMerged
  if (!ruleDemos) { if (r.demo !== false) err(f, "sản phẩm này chưa có khung demo (products.yaml › rule_demos: false): khai demo: false"); return; }
  if (r.demo === false && r.kind !== "process" && r.status !== "rejected") err(f, "demo: false chỉ dành cho quy tắc quy trình (kind: process); quy tắc giao diện cần khung Sai/Đúng để duyệt");
  if (r.demo !== false) {
    if (!existsSync(ruleDemoPath(r.id))) err(f, `thiếu catalog/web/rule-demos/${r.id}.tsx`);
    else {
      const src = readFileSync(ruleDemoPath(r.id), "utf8");
      if (!/export function Wrong\b/.test(src)) err(f, "demo thiếu export function Wrong");
      if (!/export function Right\b/.test(src)) err(f, "demo thiếu export function Right");
      checkDemoImports(f, src, ["react", "motion/react", "../tokens", "../demos/_kit"]);
    }
  }
}
/** Quy tắc gộp (`parts`): phần có thật, mỗi phần thuộc đúng một quy tắc gộp, không lồng nhau, có hình Sai/Đúng. Kèm: không quy tắc đang dùng nào trỏ tới quy tắc đã loại. */
function checkMerged(rs: Rule[], product: string) {
  const by = new Map(rs.map((r) => [r.id, r]));
  const owner = new Map<string, string>();
  for (const r of rs) {
    const f = pathOf("rule", r);
    for (const e of r.motion ?? []) if (!effectIds.has(e)) err(f, `motion "${e}" không phải hiệu ứng nào`);
    if (!r.parts) continue;
    if (r.parts.length < 2) err(f, "quy tắc gộp cần ≥2 phần");
    for (const p of r.parts) {
      const part = by.get(p);
      if (!part) err(f, `phần "${p}" không phải quy tắc nào`);
      else if (part.parts) err(f, `phần "${p}" cũng là quy tắc gộp: không lồng nhau`);
      else if (part.status === "rejected") err(f, `phần "${p}" đã bị loại`);
      if (owner.has(p)) err(f, `phần "${p}" đã nằm trong ${owner.get(p)}`);
      owner.set(p, r.id);
    }
    const pic = picturePath(product, r.id);
    if (!existsSync(pic)) err(f, `thiếu hình Sai/Đúng catalog/${product}/pictures/${r.id}.html`);
    else if (!splitPicture(readFileSync(pic, "utf8"))) err(f, `hình pictures/${r.id}.html phải có hai đoạn sau dòng <!-- wrong --> và <!-- right -->`);
  }
  const dead = rs.filter((r) => r.status === "rejected").map((r) => r.id);
  for (const r of rs) if (r.status !== "rejected" && !r.parts) for (const d of dead) {
    if (r.body.includes(`\`${d}\``) || (r.related ?? []).includes(d)) err(pathOf("rule", r), `còn nhắc "${d}", quy tắc người dùng đã loại: gỡ khỏi bài và related`);
  }
}
for (const r of rules) checkRule(r);
checkMerged(rules, "web");

// ---------- Kịch bản autoplay của hiệu ứng (gallery/autoplay.ts, chỉ đọc) ----------
// File này có thể đang được sửa: không tìm thấy thì chỉ cảnh báo.
{
  const AP = "gallery/autoplay.ts";
  const path = join(ROOT, AP);
  const src = existsSync(path) ? readFileSync(path, "utf8") : "";
  const block = (name: string) => src.match(new RegExp(`export const ${name}\\b[^=]*=\\s*\\{([\\s\\S]*?)\\n\\};`))?.[1];
  const scripts = block("SCRIPTS");
  if (scripts === undefined) warn(AP, "không tìm thấy `export const SCRIPTS = { … };` để kiểm key");
  else for (const [, id] of scripts.matchAll(/^\s*"([^"]+)"\s*:/gm)) {
    if (!effectIds.has(id)) warn(AP, `SCRIPTS["${id}"] không phải id hiệu ứng nào${ruleIds.has(id) ? " (là quy tắc: khai autoplay trong frontmatter)" : ""}`);
  }
  const cycle = src.match(/export const AUTO_CYCLE\b[^=]*=\s*\{([^}]*)\}/)?.[1];
  if (cycle !== undefined) for (const [, id] of cycle.matchAll(/"([^"]+)"\s*:/g)) if (!effectIds.has(id)) warn(AP, `AUTO_CYCLE["${id}"] không phải id hiệu ứng nào`);
}

// ---------- Kịch bản eval: id tồn tại; id mong đợi không bị "avoid" cho đúng hệ thống đó ----------
{
  const sc = parse(readFileSync(join(ROOT, "evals/scenarios.yaml"), "utf8")) as { scenarios: { id: string; brief_system: string; expect_any?: string[]; expect_all?: string[]; forbid?: string[] }[] };
  const byId = new Map(effects.map((e) => [e.id, e]));
  for (const s of sc.scenarios) {
    for (const x of [...(s.expect_any ?? []), ...(s.expect_all ?? []), ...(s.forbid ?? [])]) if (!byId.has(x)) err(`evals/${s.id}`, `id "${x}" không có trong thư viện`);
    for (const x of [...(s.expect_any ?? []), ...(s.expect_all ?? [])]) { const f = byId.get(x)?.systems[s.brief_system]?.fit; if (f === "avoid") err(`evals/${s.id}`, `mong đợi "${x}" nhưng thư viện ghi avoid cho ${s.brief_system}`); }
    for (const x of s.forbid ?? []) { const f = byId.get(x)?.systems[s.brief_system]?.fit; if (f === "recommended") err(`evals/${s.id}`, `cấm "${x}" nhưng thư viện ghi recommended cho ${s.brief_system}`); }
  }
}

// ---------- Góp ý: trỏ tới mục có thật; mục đang "changes" phải còn ít nhất một góp ý mở ----------
{
  const fb = loadFeedback();
  for (const f of fb) {
    const ok = f.kind === "rules" ? ruleIds.has(f.id) : f.kind === "effects" ? effectIds.has(f.id) : false;
    if (!ok) err("feedback.json", `góp ý ${f.at} trỏ tới ${f.kind}/${f.id} không tồn tại`);
  }
  const all: [ItemType, Effect | Rule][] = [...effects.map((e) => ["effect", e] as [ItemType, Effect]), ...rules.map((r) => ["rule", r] as [ItemType, Rule])];
  for (const [type, x] of all) if (x.status === "changes" && !openFeedback(fb, x.id).length) err(pathOf(type, x), "status: changes nhưng không còn góp ý mở nào trong feedback.json: đưa về draft");
}

// ---------- Góp ý từ các dự án (reports.jsonl do scripts/report.mjs ghi, trạng thái ở reports-state.json) ----------
function productRuleIds(product: string): Set<string> {
  const dir = join(ROOT, "catalog", product, "rules");
  return new Set(existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith(".md")).map((f) => f.slice(0, -3)) : []);
}
{
  const RF = "catalog/web/reports.jsonl", SF = "catalog/web/reports-state.json";
  const ids = new Set<string>();
  const lines = existsSync(join(ROOT, RF)) ? readFileSync(join(ROOT, RF), "utf8").split("\n") : [];
  lines.forEach((line, i) => {
    if (!line.trim()) return;
    let r: Record<string, unknown>;
    try { r = JSON.parse(line); } catch { return err(`${RF}:${i + 1}`, "dòng không phải JSON"); }
    if (typeof r.id !== "string" || !/^r-[a-z0-9]+-[a-z0-9]+$/.test(r.id)) return err(`${RF}:${i + 1}`, "thiếu id hợp lệ");
    if (ids.has(r.id)) err(`${RF}:${i + 1}`, `id ${r.id} trùng`);
    ids.add(r.id);
    if (!["new", "change", "conflict", "unclear"].includes(String(r.kind))) err(`${RF}:${i + 1}`, `kind "${r.kind}" không hợp lệ`);
    // Mọi sản phẩm chung một hộp thư; target đối chiếu với quy tắc của đúng sản phẩm (product, mặc định web).
    const product = typeof r.product === "string" && r.product ? r.product : "web";
    const known = product === "web" ? new Set([...ruleIds, ...effectIds]) : productRuleIds(product);
    if (r.target != null && !known.has(String(r.target))) warn(`${RF}:${i + 1}`, `target "${r.target}" không phải quy tắc hay hiệu ứng của ${product} (đã đổi tên?)`);
  });
  const state = existsSync(join(ROOT, SF)) ? JSON.parse(readFileSync(join(ROOT, SF), "utf8")) as Record<string, { status?: string; resolved?: string }> : {};
  for (const [id, st] of Object.entries(state)) {
    if (!ids.has(id)) err(SF, `${id} không có trong reports.jsonl`);
    if (st.status !== undefined && !["accepted", "dismissed"].includes(st.status)) err(SF, `${id}: status "${st.status}" không hợp lệ`);
  }
}

// ---------- Chương chung: mỗi rule_group và category thuộc đúng một chương; chapter_of trỏ tới mục và chương có thật ----------
{
  const chapters = (tax.chapters ?? {}) as Record<string, { rule_groups?: string[]; categories?: string[] }>;
  if (!Object.keys(chapters).length) err("taxonomy.yaml", "thiếu chapters");
  for (const [field, list] of [["rule_groups", keys("rule_groups")], ["categories", keys("categories")]] as const) {
    for (const k of list) {
      const n = Object.values(chapters).filter((c) => (c[field] ?? []).includes(k)).length;
      if (n !== 1) err("taxonomy.yaml", `${field}.${k} nằm trong ${n} chương (phải đúng 1)`);
    }
  }
  for (const [id, ch] of Object.entries((tax.chapter_of ?? {}) as Record<string, string>)) {
    if (!ruleIds.has(id) && !effectIds.has(id)) err("taxonomy.yaml", `chapter_of: "${id}" không phải quy tắc hay hiệu ứng`);
    if (!chapters[ch]) err("taxonomy.yaml", `chapter_of.${id}: chương "${ch}" không có`);
  }
}

// ---------- Tên định danh không dùng tiếng Việt không dấu ("tieu-de", "#chien-dich", "sdt"): định danh viết tiếng Anh ----------
{
  // Âm tiết chỉ tiếng Việt mới có (tránh từ trùng tiếng Anh như "so", "ten", "dan"); token kebab/snake có ≥2 phần, mọi phần là
  // âm tiết Việt và ít nhất một phần nằm trong STRONG thì coi là tên không dấu.
  const STRONG = "cap nhat lieu ngay dang kenh tieu luot xem theo doi moi tien duong tim kiem trang thai nguoi khau dia ghi chu luu xoa sua them huy chon loc danh muc pham chien dich noi dung khoan thong cai tong quan khao duyet hinh anh nhap xuat lich viec nhom gio hoc lam luon khoa thang cho coc viet bai ra mat da dien thoai sdt tuan nam tet".split(" ");
  const WEAK = "so de be me con an dan van sat ten tai bao dat gia hang ma vi du tu chi don lop".split(" ");
  const VN = new Set([...STRONG, ...WEAK]);
  const SOLO = new Set(["kenh", "sdt", "coc", "bai", "tieude", "noidung"]);
  const isVn = (tok: string) => {
    const parts = tok.toLowerCase().split(/[-_]/);
    if (parts.length === 1) return SOLO.has(parts[0]);
    if (parts.some((x) => SOLO.has(x) && x !== "bai")) return true; // "kenh-wrong"
    const vn = parts.every((x) => VN.has(x) || /^\d+$/.test(x));
    return vn && (parts.some((x) => STRONG.includes(x)) || parts.length >= 3); // "ten-du-an"
  };
  // Chỉ xét chữ đứng ở chỗ định danh: sau dấu nháy, #, /, =, ?, &, [ ; prose có dấu không bao giờ khớp
  const ID_RE = /(?<=["'`#/=?&\[])[A-Za-z][A-Za-z0-9]*(?:[-_][A-Za-z0-9]+)*/g;
  const scan = (dir: string) => {
    if (!existsSync(dir)) return;
    for (const n of readdirSync(dir, { withFileTypes: true })) {
      const p = join(dir, n.name);
      if (n.isDirectory()) { if (!["node_modules", "dist"].includes(n.name)) scan(p); continue; }
      if (!/\.(tsx?|md|html|mjs|ya?ml)$/.test(n.name)) continue;
      readFileSync(p, "utf8").split("\n").forEach((line, i) => {
        for (const m of line.matchAll(ID_RE)) {
          // phần đầu là số trong dấu nháy kiểu "12" không xét; bỏ đoạn sau ký tự $ (biến template)
          const tok = m[0].split("$")[0].replace(/[-_]+$/, "");
          if (isVn(tok)) err(`${p.slice(ROOT.length + 1)}:${i + 1}`, `định danh tiếng Việt không dấu "${tok}": đặt tên tiếng Anh (vd. title, channel, campaigns), tiếng Việt có dấu chỉ dành cho chữ hiển thị`);
        }
      });
    }
  };
  for (const d of ["catalog/web/rules", "catalog/web/rule-demos", "catalog/web/demos", "catalog/web/effects", "catalog/web/templates", "gallery"]) scan(join(ROOT, d));
  for (const p of loadProducts()) if (p.dir !== "web") scan(join(ROOT, "catalog", p.dir));
}

const byStatus = (xs: { status: string }[]) => xs.reduce<Record<string, number>>((a, x) => ((a[x.status] = (a[x.status] ?? 0) + 1), a), {});
// Sản phẩm (catalog/products.yaml): đủ trường; sản phẩm live phải có thư mục dữ liệu; tên skill không trùng
{
  const P = (parse(readFileSync(join(ROOT, "catalog/products.yaml"), "utf8")) as { products: Record<string, Record<string, string>> }).products ?? {};
  const seen = new Set<string>();
  for (const [k, p] of Object.entries(P)) {
    const f = `products.yaml › ${k}`;
    for (const key of ["vi", "icon", "skill", "dir", "status", "desc"]) if (!p[key]) err(f, `thiếu ${key}`);
    if (!["live", "planned"].includes(p.status)) err(f, `status phải là live hoặc planned`);
    if (p.status === "live" && !existsSync(join(ROOT, "catalog", p.dir))) err(f, `live nhưng không có catalog/${p.dir}`);
    if (seen.has(p.skill)) err(f, `skill ${p.skill} trùng sản phẩm khác`);
    seen.add(p.skill);
  }
}

// ---------- Quy tắc của các sản phẩm live khác web (catalog/<dir>/rules, từ vựng ở catalog/<dir>/taxonomy.yaml) ----------
const others: string[] = [];
{
  const webIds = new Set([...ruleIds, ...effectIds]);
  for (const p of loadProducts()) {
    if (p.dir === "web" || p.status !== "live" || !existsSync(join(ROOT, "catalog", p.dir, "rules"))) continue;
    const raw = (p as unknown as { rule_demos?: unknown }).rule_demos;
    if (raw !== undefined && typeof raw !== "boolean") err(`products.yaml › ${p.key}`, "rule_demos phải là true hoặc false");
    tax = loadTaxonomy(p.dir); prefix = `${p.dir}/`; ruleDemos = raw !== false;
    const rs = loadRules(p.dir);
    ruleIds = new Set(rs.map((r) => r.id)); effectIds = new Set();
    for (const r of rs) {
      if (webIds.has(r.id)) err(pathOf("rule", r), `id "${r.id}" trùng với một mục của web`);
      checkRule(r);
    }
    checkMerged(rs, p.dir);
    // Góp ý của sản phẩm (catalog/<dir>/feedback.json): trỏ tới quy tắc có thật; "changes" phải còn góp ý mở
    const fbs = loadFeedback(p.dir);
    for (const f of fbs) if (f.kind !== "rules" || !ruleIds.has(f.id)) err(`${p.dir}/feedback.json`, `góp ý ${f.at} trỏ tới ${f.kind}/${f.id} không tồn tại`);
    for (const r of rs) if (r.status === "changes" && !openFeedback(fbs, r.id).length) err(pathOf("rule", r), "status: changes nhưng không còn góp ý mở nào trong feedback.json: đưa về draft");
    // Chương (gallery): mỗi rule_group thuộc đúng một chương
    const chapters = (tax.chapters ?? {}) as Record<string, { rule_groups?: string[] }>;
    if (!Object.keys(chapters).length) err(`${p.dir}/taxonomy.yaml`, "thiếu chapters");
    for (const g of keys("rule_groups")) {
      const n = Object.values(chapters).filter((c) => (c.rule_groups ?? []).includes(g)).length;
      if (n !== 1) err(`${p.dir}/taxonomy.yaml`, `rule_groups.${g} nằm trong ${n} chương (phải đúng 1)`);
    }
    others.push(`✓ ${p.dir}: ${rs.length} quy tắc hợp lệ ${JSON.stringify(byStatus(rs))}`);
  }
}

if (warnings.length) console.warn(warnings.map((x) => "⚠ " + x).join("\n"));
if (errors.length) { console.error(errors.map((x) => "✗ " + x).join("\n")); console.error(`\n${errors.length} lỗi / ${rules.length} quy tắc, ${effects.length} hiệu ứng`); process.exit(1); }
const standalone = rules.filter((r) => !r.part_of);
console.log(`✓ ${standalone.length} quy tắc hợp lệ (${rules.length - standalone.length} phần nằm trong quy tắc gộp)`, byStatus(standalone));
console.log(`✓ ${effects.length} hiệu ứng hợp lệ`, byStatus(effects));
for (const o of others) console.log(o);
