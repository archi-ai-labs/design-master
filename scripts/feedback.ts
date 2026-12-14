/**
 * In các góp ý "Cần sửa" còn mở của mọi sản phẩm (catalog/<dir>/feedback.json), gom theo mục, kèm đường dẫn file cần sửa.
 *   npm run feedback
 * Quy trình sửa: catalog/FEEDBACK.md.
 */
import { existsSync } from "node:fs";
import { join } from "node:path";
import { ROOT, loadFeedback, loadProducts, type FeedbackEntry } from "./lib.ts";

const products = loadProducts().filter((p) => p.status === "live");
const open = products.flatMap((p) => loadFeedback(p.dir).filter((f) => !f.resolved).map((f) => ({ ...f, dir: p.dir })));
if (!open.length) { console.log("Không có góp ý nào đang chờ sửa."); process.exit(0); }

const by = new Map<string, (FeedbackEntry & { dir: string })[]>();
for (const f of open) by.set(f.id, [...(by.get(f.id) ?? []), f]);
console.log(`${by.size} mục, ${open.length} góp ý chờ sửa\n`);
for (const [id, list] of by) {
  const { kind, dir } = list[0];
  const demo = `catalog/${dir}/${kind === "rules" ? "rule-demos" : "demos"}/${id}.tsx`;
  const files = [`catalog/${dir}/${kind}/${id}.md`, ...(existsSync(join(ROOT, demo)) ? [demo] : [])];
  console.log(`■ ${id}  (${files.join(", ")})`);
  for (const f of list) console.log(`  - [${f.at}] ${f.part}: ${[f.reasons.join(", "), f.note].filter(Boolean).join(" — ")}`);
  console.log("");
}
