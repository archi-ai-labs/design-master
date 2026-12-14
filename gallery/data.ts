import type { ComponentType } from "react";
import { parse } from "yaml";
import reportsRaw from "../catalog/web/reports.jsonl?raw";
import reportsStateRaw from "../catalog/web/reports-state.json";
import productsRaw from "../catalog/products.yaml?raw";
import { composeRules, splitPicture } from "./ruleSections";

/* ---------- Sản phẩm (catalog/products.yaml): mỗi sản phẩm một skill, một thư viện, một hàng duyệt ---------- */
export interface Product {
  key: string; vi: string; icon: string; skill: string; dir: string; status: "live" | "planned"; desc: string;
  /** false: chưa có khung demo, quy tắc duyệt bằng chữ */
  rule_demos?: boolean;
  /** Lúc skill đọc chỉ mục quy tắc, vd. "làm UI", "dựng video" */
  task?: string;
}
export const PRODUCTS: Product[] = Object.entries((parse(productsRaw) as { products: Record<string, Omit<Product, "key">> }).products)
  .map(([key, p]) => ({ key, ...p }));
/**
 * Sản phẩm đang xem: `?p=<key>` trên địa chỉ, không có thì sản phẩm mở lần trước, rồi web. Đổi sản phẩm = tải lại trang
 * (openProduct), nên mọi dữ liệu dưới đây là hằng của một sản phẩm. Chỉ sản phẩm live mới mở được.
 */
const live = PRODUCTS.filter((p) => p.status === "live");
const wanted = new URLSearchParams(location.search).get("p") ?? localStorage.getItem("dm:lastProduct");
export const CURRENT = live.find((p) => p.key === wanted) ?? live.find((p) => p.key === "web")!;
const DIR = CURRENT.dir;
/** Phần chuyển động (hiệu ứng, hệ thống, Tham khảo, đo skill) hiện chỉ có ở web. */
export const HAS_MOTION = DIR === "web";
export const HAS_RULE_DEMOS = CURRENT.rule_demos !== false;
export const TASK = CURRENT.task ?? "làm UI";
/** Mở thư viện của một sản phẩm (tải lại trang với ?p=). `pending`: tới thẳng mục chờ đầu tiên (App.tsx đọc &open=pending lúc nạp). */
export function openProduct(key: string, pending = false) {
  localStorage.setItem("dm:lastProduct", key);
  location.href = `${location.pathname}?p=${encodeURIComponent(key)}${pending ? "&open=pending" : ""}#library`;
}

/* Mọi sản phẩm: trạng thái từng mục (đọc thẳng frontmatter) cho thẻ trang chủ */
const allRuleFiles = import.meta.glob("../catalog/*/rules/*.md", { query: "?raw", import: "default", eager: true }) as Record<string, string>;
const effectFiles = import.meta.glob("../catalog/web/effects/*.md", { query: "?raw", import: "default", eager: true }) as Record<string, string>;
const statusOf = (raw: string) => String(raw.match(/^status:\s*(\S+)/m)?.[1] ?? "draft");
const inDir = (dir: string, kind: "rules" | "effects") => ([path]: [string, string]) => path.startsWith(`../catalog/${dir}/${kind}/`);
/** Đếm mục của một sản phẩm theo trạng thái: quy tắc và hiệu ứng. */
export function productItems(dir: string): { rules: string[]; effects: string[] } {
  const files = Object.entries(allRuleFiles).filter(inDir(dir, "rules"));
  // Quy tắc nằm trong một quy tắc gộp không tính riêng
  const inner = new Set(files.flatMap(([, raw]) => raw.match(/^parts: \[(.*)\]$/m)?.[1].split(", ") ?? []));
  return {
    rules: files.filter(([path]) => !inner.has(path.split("/").pop()!.slice(0, -3))).map(([, raw]) => statusOf(raw)),
    effects: Object.entries(effectFiles).filter(inDir(dir, "effects")).map(([, raw]) => statusOf(raw)),
  };
}

export type Fit = "recommended" | "restrained" | "avoid";
export interface Effect {
  id: string; name: string; name_vi: string; category: string;
  purpose: string[]; components: string[]; platforms: string[];
  intensity: string; cost: string; a11y_risk: string;
  systems: Record<string, { fit: Fit; note: string }>;
  params: { duration: string; easing: string; other?: string };
  reduced_motion: string; interaction: string; related?: string[];
  status: "draft" | "approved" | "rejected" | "changes"; review_note?: string;
  sources: { title: string; url: string }[];
  body: string;
}
export interface Demo { Plain?: ComponentType; Animated?: ComponentType }

type Label = string | { vi: string; desc?: string; personality?: string };
const taxonomyFiles = import.meta.glob("../catalog/*/taxonomy.yaml", { query: "?raw", import: "default", eager: true }) as Record<string, string>;
export const taxonomy = parse(taxonomyFiles[`../catalog/${DIR}/taxonomy.yaml`]) as Record<string, Record<string, Label>>;
export const label = (group: string, key: string) => {
  const v = taxonomy[group]?.[key];
  return typeof v === "string" ? v : v?.vi ?? key;
};

const demoModules = import.meta.glob(["../catalog/web/demos/*.tsx", "!../catalog/web/demos/_kit.tsx"], { eager: true }) as Record<string, Demo>;
const demoSources = import.meta.glob(["../catalog/web/demos/*.tsx", "!../catalog/web/demos/_kit.tsx"], { query: "?raw", import: "default", eager: true }) as Record<string, string>;
export const foundations = import.meta.glob("../catalog/web/foundations/*.md", { query: "?raw", import: "default", eager: true }) as Record<string, string>;

export function splitFrontmatter(src: string) {
  const m = src.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  return m ? { data: parse(m[1]) as Record<string, unknown>, body: m[2] } : { data: {}, body: src };
}

const order = Object.keys(taxonomy.categories ?? {});
export const effects: Effect[] = Object.entries(effectFiles).filter(inDir(DIR, "effects")).map(([, raw]) => raw)
  .map((raw) => { const { data, body } = splitFrontmatter(raw); return { ...(data as object), body } as Effect; })
  .sort((a, b) => order.indexOf(a.category) - order.indexOf(b.category) || a.id.localeCompare(b.id));

export const demoFor = (id: string) => demoModules[`../catalog/web/demos/${id}.tsx`];
export const sourceFor = (id: string) => demoSources[`../catalog/web/demos/${id}.tsx`] ?? "";
export const systemKeys = Object.keys(taxonomy.systems ?? {});

/* ---------- Quy tắc UI ---------- */
export interface Rule {
  id: string; name_vi: string; rule: string; group: string; kind: string;
  strength: "must" | "should"; origin: "user" | "proposed"; quote?: string;
  scope?: "fixed" | "project"; verified_at?: string; short?: string;
  components: string[]; interaction: string; demo?: boolean; related?: string[];
  status: "draft" | "approved" | "rejected" | "changes"; review_note?: string;
  sources?: { title: string; url: string }[];
  autoplay?: import("./autoplay").Step[];
  /** Quy tắc gộp: các quy tắc bên trong (ruleSections.ts › composeRules); part_of suy ra khi nạp */
  parts?: string[]; part_of?: string; motion?: string[];
  body: string;
}
export interface RuleDemo { Wrong?: ComponentType; Right?: ComponentType }
const ruleDemoModules = import.meta.glob("../catalog/web/rule-demos/*.tsx", { eager: true }) as Record<string, RuleDemo>;
const ruleDemoSources = import.meta.glob("../catalog/web/rule-demos/*.tsx", { query: "?raw", import: "default", eager: true }) as Record<string, string>;
const ruleOrder = Object.keys(taxonomy.rule_groups ?? {});
/** Mọi quy tắc, kể cả quy tắc nằm trong một quy tắc gộp; `rules` chỉ gồm quy tắc đứng riêng trong thư viện. */
const everyRule: Rule[] = composeRules(Object.entries(allRuleFiles).filter(inDir(DIR, "rules")).map(([, raw]) => raw)
  .map((raw) => { const { data, body } = splitFrontmatter(raw); return { demo: true, ...(data as object), body } as Rule; }));
export const findRule = (id: string | null | undefined) => everyRule.find((r) => r.id === id);
/** Trang chứa một mục: quy tắc nằm trong quy tắc gộp thì mở trang của quy tắc gộp. */
export const pageIdOf = (id: string) => findRule(id)?.part_of ?? id;
const pictureFiles = import.meta.glob("../catalog/*/pictures/*.html", { query: "?raw", import: "default", eager: true }) as Record<string, string>;
export const pictureFor = (id: string) => splitPicture(pictureFiles[`../catalog/${DIR}/pictures/${id}.html`] ?? "");
export const rules: Rule[] = everyRule.filter((r) => !r.part_of)
  .sort((a, b) => ruleOrder.indexOf(a.group) - ruleOrder.indexOf(b.group) || a.id.localeCompare(b.id));
export const ruleDemoFor = (id: string) => ruleDemoModules[`../catalog/web/rule-demos/${id}.tsx`];
export const ruleSourceFor = (id: string) => ruleDemoSources[`../catalog/web/rule-demos/${id}.tsx`] ?? "";

/* ---------- Góp ý (catalog/<dir>/feedback.json của sản phẩm đang xem, ghi qua /__feedback) ---------- */
export interface FeedbackEntry {
  id: string; kind: "effects" | "rules";
  part: string; reasons: string[]; note: string;
  at: string;            // ISO, dùng làm khoá
  resolved?: string;     // Claude ghi khi đã sửa: "2026-12-01: đổi ví dụ sang lịch đăng bài"
}
const feedbackFiles = import.meta.glob("../catalog/*/feedback.json", { import: "default", eager: true }) as Record<string, { items: FeedbackEntry[] }>;
export const feedback: FeedbackEntry[] = feedbackFiles[`../catalog/${DIR}/feedback.json`]?.items ?? [];
export const openFeedbackFor = (id: string) => feedback.filter((f) => f.id === id && !f.resolved);

/* ---------- Góp ý từ các dự án (catalog/web/reports.jsonl do scripts/report.mjs ghi; trạng thái ở reports-state.json, ghi qua /__reports) ---------- */
export type ReportKind = "new" | "change" | "conflict" | "unclear";
export type ReportStatus = "new" | "accepted" | "dismissed";
export interface Report {
  id: string; at: string; product: string; kind: ReportKind; target: string | null;
  project: string; quote: string; context: string; suggestion: string;
  from: string;            // "claude" = ghi ở máy chủ thư viện; "gh:<login>" = kéo từ GitHub Issues
  issue?: number; url?: string;
  external?: boolean;      // người mở issue không phải chủ / thành viên / cộng tác viên của repo
  status: ReportStatus; resolved?: string;
}
const reportsState = reportsStateRaw as Record<string, { status?: ReportStatus; resolved?: string }>;
/** Mọi góp ý từ dự án (mọi sản phẩm, trường `product`); `reports` chỉ của sản phẩm đang xem. */
export const allReports: Report[] = reportsRaw.split("\n").flatMap((line) => {
  if (!line.trim()) return [];
  try {
    const r = JSON.parse(line) as Omit<Report, "status" | "resolved">;
    const st = reportsState[r.id] ?? {};
    return [{ ...r, status: st.status ?? "new", resolved: st.resolved }];
  } catch { return []; } // dòng hỏng: bỏ qua, validate báo
});
export const reports = allReports.filter((r) => r.product === CURRENT.key);

/** Chưa xử lý xong: mới (chờ người dùng xem) hoặc đã nhận nhưng chưa có resolved */
export const reportIsOpen = (r: Report) => !r.resolved && r.status !== "dismissed";

/* ---------- Từ vựng chung của cả thư viện (một chỗ duy nhất trong gallery) ---------- */
export type Status = Effect["status"];
// Nhãn lấy từ taxonomy.yaml của sản phẩm (status); phần sau " — " là chú thích, không hiện
export const STATUS_LABEL = Object.fromEntries((["draft", "approved", "rejected", "changes"] as Status[]).map((k) => [k, label("status", k).split(" — ")[0]])) as Record<Status, string>;
export const STATUS_GLYPH: Record<Status, string> = { draft: "◷", changes: "✎", approved: "✓", rejected: "✕" };
/** Đã quyết = người dùng đã chốt. "Cần sửa" là đang chờ Claude sửa, chưa phải đã quyết. */
export const isDecided = (s: Status) => s === "approved" || s === "rejected";
export const FIT_GLYPH: Record<Fit, string> = { recommended: "●", restrained: "◐", avoid: "○" };
export const FIT_WORD: Record<Fit, string> = { recommended: "nên dùng", restrained: "tiết chế", avoid: "tránh" };
export const prefersReduced = () => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Liên quan hai chiều: mục này trỏ tới + các mục khác trỏ về mục này, gộp cả quy tắc lẫn hiệu ứng. */
export type Link = { id: string; name: string; type: "rule" | "effect"; back: boolean };
export function linksFor(id: string, related: string[] = []): Link[] {
  const find = (x: string): Link | undefined => {
    const r = rules.find((y) => y.id === x); if (r) return { id: x, name: r.name_vi, type: "rule", back: false };
    const e = effects.find((y) => y.id === x); if (e) return { id: x, name: e.name_vi, type: "effect", back: false };
  };
  const out = [...new Set(related.map(pageIdOf))].filter((x) => x !== id).map(find).filter(Boolean) as Link[];
  for (const x of [...rules, ...effects]) {
    if (x.id === id || out.some((o) => o.id === x.id) || !(x.related ?? []).map(pageIdOf).includes(id)) continue;
    out.push({ ...(find(x.id) as Link), back: true });
  }
  return out.filter((l) => (rules.find((r) => r.id === l.id)?.status ?? effects.find((e) => e.id === l.id)?.status) !== "rejected");
}

/* ---------- Chương chung: quy tắc và hiệu ứng cùng chủ đề nằm chung chương (taxonomy.yaml của sản phẩm: chapters, chapter_of) ---------- */
type ChapterDef = { vi: string; tab: string; rule_groups?: string[]; categories?: string[] };
const chapterDefs = ((taxonomy as unknown as { chapters?: Record<string, ChapterDef> }).chapters) ?? {};
const chapterOverride = ((taxonomy as unknown as { chapter_of?: Record<string, string> }).chapter_of) ?? {};
export const CHAPTERS = Object.entries(chapterDefs).map(([key, d]) => ({ key, ...d }));
export function chapterOf(x: { id: string; group?: string; category?: string }): string {
  if (chapterOverride[x.id]) return chapterOverride[x.id];
  const c = CHAPTERS.find((ch) => (x.group && ch.rule_groups?.includes(x.group)) || (x.category && ch.categories?.includes(x.category)));
  return c?.key ?? (x.group ?? x.category ?? "khac");
}
