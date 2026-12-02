/**
 * Dữ liệu dùng chung cho mọi script: một thư viện, hai loại mục (quy tắc UI + hiệu ứng chuyển động).
 * Kiểu, đọc frontmatter, góp ý, điều kiện vào skill đều ở đây; script khác không tự định nghĩa lại.
 * (scripts/lint-motion.ts cố ý KHÔNG import file này: nó được copy nguyên vào skill.)
 */
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { parse } from "yaml";

export const ROOT = new URL("..", import.meta.url).pathname;
export const EFFECTS = join(ROOT, "catalog/web/effects");
export const DEMOS = join(ROOT, "catalog/web/demos");
export const RULES = join(ROOT, "catalog/web/rules");
export const RULE_DEMOS = join(ROOT, "catalog/web/rule-demos");
export const FEEDBACK = join(ROOT, "catalog/web/feedback.json");

// ---------- Từ vựng chung ----------
export const STATUSES = ["draft", "approved", "rejected", "changes"] as const;
export type Status = (typeof STATUSES)[number];
export type Fit = "recommended" | "restrained" | "avoid";
export type ItemType = "rule" | "effect";
/** Thư mục trong catalog/ theo loại; cũng là tiền tố đường dẫn lỗi (`rules/<id>.md`, `effects/<id>.md`) và `kind` trong feedback.json. */
export const DIR: Record<ItemType, "rules" | "effects"> = { rule: "rules", effect: "effects" };

/** Động từ kịch bản autoplay → số phần tử tối thiểu của một bước (kể cả động từ). Khớp gallery/autoplay.ts › Step. */
export const AUTOPLAY_VERBS: Record<string, number> = { click: 2, hover: 2, leave: 2, move: 3, focus: 2, blur: 2, type: 3, drag: 4, scroll: 4, wait: 2 };

// ---------- Trường chung của mọi mục ----------
interface Base {
  id: string; name_vi: string; status: Status; review_note?: string;
  components: string[]; interaction: string; related?: string[];
  autoplay?: unknown;
  body: string; file: string;
}
export interface Effect extends Base {
  name: string; category: string;
  purpose: string[]; platforms: string[];
  intensity: string; cost: string; a11y_risk: string;
  systems: Record<string, { fit: Fit; note: string }>;
  params: { duration: string; easing: string; other?: string };
  reduced_motion: string;
  sources: { title: string; url: string }[];
}
export interface Rule extends Base {
  rule: string; group: string; kind: string;
  strength: "must" | "should"; origin: "user" | "proposed"; quote?: string;
  /** fixed: DESIGN.md của dự án không ghi đè được (trợ năng); mặc định project */
  scope?: "fixed" | "project";
  /** Một mệnh lệnh ≤120 ký tự cho RULES.md (skill đọc mỗi lần làm UI); câu đầy đủ ở `rule` */
  short?: string;
  /** Ngày đã mở lại nguồn để kiểm (YYYY-MM-DD); validate nhắc khi quá 12 tháng */
  verified_at?: string;
  demo?: boolean;
  sources?: { title: string; url: string }[];
}

export function splitFrontmatter(src: string) {
  const m = src.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) throw new Error("thiếu frontmatter");
  return { data: parse(m[1]) as Record<string, unknown>, body: m[2] };
}

function loadDir<T>(dir: string, defaults: object = {}): T[] {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).filter((f) => f.endsWith(".md")).sort().map((f) => {
    const { data, body } = splitFrontmatter(readFileSync(join(dir, f), "utf8"));
    return { ...defaults, ...(data as object), body, file: f } as T;
  });
}
export const loadEffects = () => loadDir<Effect>(EFFECTS);
export const loadRules = () => loadDir<Rule>(RULES, { demo: true });

export const demoPath = (id: string) => join(DEMOS, `${id}.tsx`);
export const hasDemo = (id: string) => existsSync(demoPath(id));
export const ruleDemoPath = (id: string) => join(RULE_DEMOS, `${id}.tsx`);

// ---------- Taxonomy ----------
export type Taxonomy = Record<string, Record<string, unknown>>;
export const loadTaxonomy = () => parse(readFileSync(join(ROOT, "catalog/web/taxonomy.yaml"), "utf8")) as Taxonomy;
/** Nhãn tiếng Việt của một giá trị taxonomy (chuỗi, hoặc `{ vi }`). */
export const label = (tax: Taxonomy, group: string, key: string) => {
  const v = tax[group]?.[key];
  return typeof v === "string" ? v : (v as { vi?: string } | undefined)?.vi ?? key;
};
/** Giá trị `interaction` hợp lệ cho một loại mục (taxonomy.yaml › interactions › for). */
export const interactionsFor = (tax: Taxonomy, type: ItemType) =>
  Object.entries(tax.interactions ?? {}).filter(([, v]) => ((v as { for?: string[] }).for ?? []).includes(type)).map(([k]) => k);

// ---------- Góp ý (catalog/web/feedback.json, quy trình: catalog/FEEDBACK.md) ----------
export interface FeedbackEntry { id: string; kind: "effects" | "rules"; part: string; reasons: string[]; note: string; at: string; resolved?: string }
export const loadFeedback = () => (JSON.parse(readFileSync(FEEDBACK, "utf8")) as { items: FeedbackEntry[] }).items;
export const openFeedback = (items: FeedbackEntry[], id: string) => items.filter((f) => f.id === id && !f.resolved);
/** Góp ý mở của một mục, gộp một dòng để trích vào skill. */
export const pendingText = (items: FeedbackEntry[], id: string) =>
  openFeedback(items, id).map((f) => [f.reasons.join(", "), f.note].filter(Boolean).join(": ")).join(" / ");

// ---------- Điều kiện vào skill ----------
/** Quy tắc vào skill: người dùng đặt ra (trừ khi bị loại; đang "cần sửa" vẫn giữ câu cũ), hoặc đề xuất đã duyệt. */
export const ruleInSkill = (r: Rule) => r.status === "approved" || (r.origin === "user" && (r.status === "draft" || r.status === "changes"));
/** Hiệu ứng vào skill: đã duyệt, hoặc đang "cần sửa" (vẫn liệt kê, kèm ⚠ trích góp ý). */
export const effectInSkill = (e: Effect) => e.status === "approved" || e.status === "changes";
