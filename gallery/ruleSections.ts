/**
 * Tách thân quy tắc (markdown theo catalog/SCHEMA.md) thành từng phần để trang quy tắc trình bày trực quan:
 * Sai / Đúng nằm ngay dưới demo tương ứng, "Vì sao" có câu lý do chính in đậm, "Cách kiểm" thành danh sách đánh dấu.
 * scripts/validate.ts kiểm đúng định dạng mà file này cần.
 */
export type RuleParts = {
  detail: string;       // ## Quy tắc
  why: string;          // ## Vì sao (cả đoạn)
  whyLead: string;      // câu đầu của Vì sao: lý do chính
  whyRest: string;      // phần còn lại
  wrong: string;        // **Sai:**
  right: string;        // **Đúng:**
  diff: string;         // **Tại sao khác:**
  exceptions: string;   // ## Ngoại lệ
  check: string;        // ## Cách kiểm
  extra: string;        // mục khác (nếu có), giữ nguyên markdown
};

export const RULE_SECTIONS = ["Quy tắc", "Vì sao", "Sai và đúng", "Ngoại lệ", "Cách kiểm"] as const;
export const VERDICT_LABELS = ["Sai", "Đúng", "Tại sao khác"] as const;

export function sections(body: string): Record<string, string> {
  const out: Record<string, string> = {};
  const chunks = body.split(/^## /m);
  const pre = chunks.shift()?.trim();
  if (pre) out[""] = pre;
  for (const c of chunks) {
    const nl = c.indexOf("\n");
    const head = (nl < 0 ? c : c.slice(0, nl)).trim();
    out[head] = (nl < 0 ? "" : c.slice(nl + 1)).trim();
  }
  return out;
}

/** Tách "Sai và đúng" thành 3 phần theo nhãn đậm ở đầu dòng. Trả về null nếu sai định dạng. */
export function verdicts(text: string): { wrong: string; right: string; diff: string } | null {
  const re = /^\*\*(Sai|Đúng|Tại sao khác):\*\*[ \t]*/gm;
  const marks = [...text.matchAll(re)];
  if (marks.map((m) => m[1]).join("|") !== VERDICT_LABELS.join("|")) return null;
  const part = (i: number) => text.slice(marks[i].index! + marks[i][0].length, i + 1 < marks.length ? marks[i + 1].index : undefined).trim();
  return { wrong: part(0), right: part(1), diff: part(2) };
}

/** Câu đầu tiên của một đoạn. Không cắt ở "vd." hay số thập phân. */
export function leadSentence(text: string): [string, string] {
  const m = /^([\s\S]+?(?<!\bvd|\bVD|\bv\.v|\d)[.!?])(\s+|$)/.exec(text);
  if (!m) return [text, ""];
  return [m[1].trim(), text.slice(m[0].length).trim()];
}

export function splitRule(body: string): RuleParts {
  const s = sections(body);
  const v = verdicts(s["Sai và đúng"] ?? "") ?? { wrong: "", right: "", diff: "" };
  const why = s["Vì sao"] ?? "";
  const [whyLead, whyRest] = leadSentence(why);
  const known = new Set<string>([...RULE_SECTIONS, ""]);
  const extra = Object.entries(s).filter(([h]) => !known.has(h)).map(([h, t]) => `## ${h}\n${t}`).join("\n\n");
  return { detail: s["Quy tắc"] ?? "", why, whyLead, whyRest, ...v, exceptions: s["Ngoại lệ"] ?? "", check: s["Cách kiểm"] ?? "", extra };
}
