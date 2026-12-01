import { dur, ease, spring } from "../catalog/web/tokens";

/* Thời lượng: chỉ lấy token xuất hiện nguyên dạng trong params.duration.
 * Token có hệ số nhân (dur.xl × 2) bị bỏ qua thay vì đoán; vế "reduced motion …" là fallback nên bỏ. */
export const TOKEN_MS: Record<string, number> = {
  ...Object.fromEntries(Object.entries(dur).map(([k, v]) => [`dur.${k}`, Math.round(v * 1000)])),
  ...Object.fromEntries(Object.entries(spring).map(([k, v]) => [`spring.${k}`, Math.round(v.visualDuration * 1000)])),
};
export const RULER_MAX = 800;
export function timings(text: string) {
  const found = new Map<string, number>();
  const main = text.replace(/reduced motion[^;.]*/gi, "");
  for (const m of main.matchAll(/(dur\.(?:xs|sm|md|lg|xl)|spring\.(?:snappy|smooth|bouncy))(\s*×\s*[\d.]+)?/g)) {
    if (!m[2]) found.set(m[1], TOKEN_MS[m[1]]);
  }
  return [...found].sort((a, b) => a[1] - b[1]);
}

/** Easing/spring đầu tiên nhắc tới trong params.easing (để vẽ đường cong). undefined nếu không có token. */
export function firstCurve(text: string): { name: string; bezier?: readonly number[]; spring?: { visualDuration: number; bounce: number } } | undefined {
  const m = text.match(/(ease\.(\w+)|spring\.(snappy|smooth|bouncy))/);
  if (!m) return undefined;
  if (m[2] && m[2] in ease) return { name: m[1], bezier: ease[m[2] as keyof typeof ease] };
  if (m[3]) return { name: m[1], spring: spring[m[3] as keyof typeof spring] };
  return undefined;
}
