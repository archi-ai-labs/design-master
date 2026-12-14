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

/* ---------- Quy tắc gộp (frontmatter `parts`): một quy tắc đứng trong thư viện, các quy tắc cũ là phần bên trong ---------- */
type Mergeable = {
  id: string; name_vi: string; body: string; parts?: string[]; part_of?: string;
  strength: "must" | "should"; scope?: "fixed" | "project"; origin: "user" | "proposed";
  components: string[]; interaction: string; demo?: boolean; related?: string[];
  sources?: { title: string; url: string }[];
};
/** Mức của một phần, chữ thường: dùng trong thân quy tắc gộp, trang quy tắc và skill. */
export const levelOf = (r: Pick<Mergeable, "strength" | "scope">) => (r.scope === "fixed" ? "cố định" : r.strength === "must" ? "bắt buộc" : "nên");
const union = <T>(lists: (T[] | undefined)[], key: (x: T) => string) => [...new Map(lists.flatMap((l) => l ?? []).map((x) => [key(x), x])).values()];

/**
 * Điền phần suy ra được cho quy tắc gộp: file của nó chỉ viết tên, câu quy tắc, "Vì sao", "Sai và đúng"; Quy tắc, Ngoại lệ, Cách kiểm
 * và mức, nguồn, liên quan lấy từ các phần. Quy tắc là phần của quy tắc khác được đánh dấu `part_of`.
 */
export function composeRules<T extends Mergeable>(all: T[]): T[] {
  const by = new Map(all.map((r) => [r.id, r]));
  const owner = new Map(all.flatMap((r) => (r.parts ?? []).map((p) => [p, r.id] as const)));
  return all.map((r) => {
    if (!r.parts) return owner.has(r.id) ? { ...r, part_of: owner.get(r.id) } : r;
    const ps = r.parts.map((p) => by.get(p)).filter((p): p is T => !!p);
    const own = sections(r.body);
    const fromParts = (h: string) => ps.map((p, i) => { const t = sections(p.body)[h]; return t && `**${i + 1}. ${p.name_vi}** (${levelOf(p)})\n\n${t}`; }).filter(Boolean).join("\n\n");
    const text: Record<string, string> = { "Vì sao": own["Vì sao"] ?? "", "Sai và đúng": own["Sai và đúng"] ?? "" };
    return {
      ...r,
      strength: ps.some((p) => p.strength === "must") ? "must" : "should",
      scope: ps.length && ps.every((p) => p.scope === "fixed") ? "fixed" : undefined,
      origin: ps.some((p) => p.origin === "user") ? "user" : "proposed",
      components: union(ps.map((p) => p.components), (x) => x),
      related: union(ps.map((p) => p.related), (x) => x).filter((x) => !r.parts!.includes(x) && x !== r.id && owner.get(x) !== r.id),
      sources: union(ps.map((p) => p.sources), (x) => x.url),
      interaction: "static", demo: false,
      body: RULE_SECTIONS.map((h) => `## ${h}\n${text[h] ?? fromParts(h)}`).join("\n\n"),
    };
  });
}
/** Hình Sai / Đúng của quy tắc gộp (catalog/<dir>/pictures/<id>.html): hai đoạn HTML sau dòng `<!-- wrong -->` và `<!-- right -->`. */
export function splitPicture(raw: string): { wrong: string; right: string; try?: string } | null {
  const m = /^<!-- wrong -->\n([\s\S]*?)\n<!-- right(?: try=(".*?"))? -->\n([\s\S]*)$/.exec(raw.trim());
  return m && { wrong: m[1], right: m[3], try: m[2] ? (JSON.parse(m[2]) as string) : undefined };
}
