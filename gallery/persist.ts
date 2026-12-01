import { useEffect, useState } from "react";

/** State giữ qua reload/HMR (duyệt 1 hiệu ứng ghi file → Vite reload module → không mất vị trí đang xem) */
export function usePersisted<T>(key: string, init: T) {
  const [v, setV] = useState<T>(() => { try { const r = sessionStorage.getItem(`dm:${key}`); return r ? (JSON.parse(r) as T) : init; } catch { return init; } });
  useEffect(() => { sessionStorage.setItem(`dm:${key}`, JSON.stringify(v)); }, [key, v]);
  return [v, setV] as const;
}

/*
 * url-keeps-state: mỗi trang có địa chỉ riêng (#<id>), nút Back của trình duyệt quay đúng trang trước.
 * Địa chỉ đang là tên tab hoặc rỗng (vừa bấm tab, vừa mở) thì thay tại chỗ, để Back không dừng ở trang trung gian.
 */
export const TAB_KEYS = ["home", "library", "inbox", "skill", "matrix", "foundations", "tokens"] as const;
export function syncHash(id: string) {
  const h = `#${encodeURIComponent(id)}`;
  if (location.hash === h) return;
  const cur = decodeURIComponent(location.hash.slice(1));
  const passThrough = !cur || (TAB_KEYS as readonly string[]).includes(cur);
  history[passThrough ? "replaceState" : "pushState"](null, "", h);
}
