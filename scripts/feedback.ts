/**
 * In các góp ý "Cần sửa" còn mở (catalog/web/feedback.json) cho cả quy tắc và hiệu ứng, gom theo mục, kèm đường dẫn file cần sửa.
 *   npm run feedback
 * Quy trình sửa: catalog/FEEDBACK.md.
 */
import { loadFeedback, type FeedbackEntry } from "./lib.ts";

const open = loadFeedback().filter((f) => !f.resolved);
if (!open.length) { console.log("Không có góp ý nào đang chờ sửa."); process.exit(0); }

const by = new Map<string, FeedbackEntry[]>();
for (const f of open) by.set(f.id, [...(by.get(f.id) ?? []), f]);
console.log(`${by.size} mục, ${open.length} góp ý chờ sửa\n`);
for (const [id, list] of by) {
  const kind = list[0].kind;
  const demo = kind === "rules" ? `catalog/web/rule-demos/${id}.tsx` : `catalog/web/demos/${id}.tsx`;
  console.log(`■ ${id}  (catalog/${kind}/${id}.md, ${demo})`);
  for (const f of list) console.log(`  - [${f.at}] ${f.part}: ${[f.reasons.join(", "), f.note].filter(Boolean).join(" — ")}`);
  console.log("");
}
