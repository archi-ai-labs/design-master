/**
 * Kiểm mọi URL nguồn (catalog/web/effects + catalog/web/rules frontmatter + catalog/web/foundations) còn sống.
 *   npx tsx scripts/check-sources.ts
 * 2xx/3xx = ok. 403/405/429 = site chặn bot (không kết luận được) → mở tay. 404/410/5xx/lỗi mạng = hỏng.
 */
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { ROOT, loadEffects, loadRules } from "./lib.ts";

const urls = new Map<string, Set<string>>();
const add = (u: string, from: string) => { if (!urls.has(u)) urls.set(u, new Set()); urls.get(u)!.add(from); };
for (const e of loadEffects()) e.sources.forEach((s) => add(s.url, `effects/${e.id}`));
for (const r of loadRules()) (r.sources ?? []).forEach((s) => add(s.url, `rules/${r.id}`));
const fdir = join(ROOT, "catalog/web/foundations");
for (const f of readdirSync(fdir)) for (const m of readFileSync(join(fdir, f), "utf8").matchAll(/https:\/\/[^\s)>\]"']+/g)) add(m[0].replace(/[.,;]+$/, ""), f);

const check = async (u: string) => {
  try {
    const r = await fetch(u, { redirect: "follow", headers: { "user-agent": "Mozilla/5.0 (link-check)" }, signal: AbortSignal.timeout(15000) });
    return r.status;
  } catch { return 0; }
};
const list = [...urls.keys()];
const res: [string, number][] = [];
for (let i = 0; i < list.length; i += 8) res.push(...(await Promise.all(list.slice(i, i + 8).map(async (u) => [u, await check(u)] as [string, number]))));
const broken = res.filter(([, s]) => s === 0 || s === 404 || s === 410 || s >= 500);
const blocked = res.filter(([, s]) => [401, 403, 405, 429].includes(s));
for (const [u, s] of broken) console.log(`✗ ${s || "ERR"} ${u}  ← ${[...urls.get(u)!].join(", ")}`);
for (const [u, s] of blocked) console.log(`? ${s} ${u}  ← ${[...urls.get(u)!].join(", ")}`);
console.log(`\n${res.length} URL: ${res.length - broken.length - blocked.length} ok, ${blocked.length} bị chặn bot (mở tay), ${broken.length} hỏng`);
process.exit(broken.length ? 1 : 0);
