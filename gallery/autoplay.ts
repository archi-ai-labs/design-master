/**
 * Tự chạy demo: giả lập đúng thao tác người dùng (bấm, rê, kéo, cuộn, gõ) trên CẢ bản thuần và bản có hiệu ứng
 * cùng lúc, kèm con trỏ ảo để người xem biết hiệu ứng do thao tác nào gây ra.
 *
 * Kịch bản viết theo DOM của demo trong catalog/web/demos. Target:
 *   "css selector"  |  "text=Nhãn nút" (phần tử bấm được có chữ, aria-label hoặc title chứa nhãn)  |  "drag" (phần tử kéo được của Motion)
 *   | "stage" (giữa khung)
 */

export type Target = string;
export type Step =
  | ["click", Target, number?]            // number = giữ bao lâu (ms) trước khi nhả
  | ["hover", Target] | ["leave", Target]
  | ["move", Target, [number, number][]]  // đường đi theo tỉ lệ khung của target (0..1, có thể vượt ra ngoài)
  | ["focus", Target] | ["blur", Target]
  | ["type", Target, string]
  | ["drag", Target, number, number]      // dx, dy (px)
  | ["scroll", Target, "end" | "start", number] // ms
  | ["wait", number];

const T = (t: string): Target => t;
const scrollThrough: Step[] = [["wait", 400], ["scroll", T(".k-scroller"), "end", 3200], ["wait", 900], ["scroll", T(".k-scroller"), "start", 1400], ["wait", 600]];

/** Kịch bản riêng. Hiệu ứng không có ở đây dùng mặc định theo `interaction`. */
export const SCRIPTS: Record<string, Step[]> = {
  "press-scale": [["click", T("button"), 450], ["wait", 900], ["click", T("button")], ["wait", 900]],
  "copy-confirm": [["click", T("text=Sao chép")], ["wait", 2400]],
  "toggle-spring": [["click", T("[role=switch]")], ["wait", 1000], ["click", T("[role=switch]")], ["wait", 1000]],
  "button-state-morph": [["click", T("button")], ["wait", 5000]],   // chờ 3,2s (spinner từ 2s) + báo xong 1,5s
  "hover-lift": [["hover", T(".k-card")], ["wait", 1300], ["leave", T(".k-card")], ["wait", 900]],
  "input-focus-ring": [["focus", T("input")], ["wait", 1300], ["blur", T("input")], ["wait", 900]],
  "validation-shake": [["type", T("input"), "ban@congty"], ["wait", 300], ["click", T("text=Đăng ký")], ["wait", 1500], ["type", T("input"), "ban@congty.vn"], ["click", T("text=Đăng ký")], ["wait", 1300]],
  "like-burst": [["click", T('[aria-label="Yêu thích"]')], ["wait", 1500], ["click", T('[aria-label="Yêu thích"]')], ["wait", 900]],
  "optimistic-update": [["click", T("[role=checkbox]")], ["wait", 1400], ["click", T("[role=checkbox]:nth-child(3)")], ["wait", 2400]],
  "pull-to-refresh": [["drag", T("drag"), 0, 130], ["wait", 2600]],
  "bottom-sheet-drag": [["click", T("text=Mở sheet")], ["wait", 1300], ["drag", T("drag"), 0, 150], ["wait", 1200]],
  "drawer-slide": [["click", T("text=Hoá đơn #1042")], ["wait", 1000], ["click", T("text=Hoá đơn #1043")], ["wait", 900], ["click", T('[aria-label="Đóng"]')], ["wait", 800], ["click", T("text=Mở menu")], ["wait", 1400], ["click", T(".k-backdrop")], ["wait", 1100]],   // không modal rồi modal
  "modal-scale-fade": [["click", T("text=Mở dialog")], ["wait", 1400], ["click", T("text=Huỷ")], ["wait", 1100]],
  "popover-origin-scale": [["click", T("text=Bộ lọc")], ["wait", 1300], ["click", T("text=Bộ lọc")], ["wait", 700], ["click", T("text=Thêm")], ["wait", 1300], ["click", T("text=Thêm")], ["wait", 700]],
  "toast-stack": [["click", T("text=Lưu")], ["wait", 450], ["click", T("text=Lưu")], ["wait", 450], ["click", T("text=Lưu")], ["wait", 4800]],
  "tooltip-delay": [["hover", T("text=Sao chép")], ["wait", 1500], ["leave", T("text=Sao chép")], ["hover", T("text=Chỉnh sửa")], ["wait", 1100], ["leave", T("text=Chỉnh sửa")], ["wait", 900]],
  "accordion-expand": [["click", T(".k-scroller button")], ["wait", 1200], ["click", T(".k-scroller button")], ["wait", 900], ["click", T("text=Hạn mức")], ["wait", 1200], ["click", T("text=Hạn mức")], ["wait", 900]],
  "card-expand-shared": [["click", T("text=Pro")], ["wait", 1700], ["click", T("text=Đóng")], ["wait", 1300]],
  "drag-reorder": [["drag", T("drag"), 0, 92], ["wait", 1300]],
  "filter-layout-shift": [["click", T("text=Đã trả")], ["wait", 1300], ["click", T("text=Chờ trả")], ["wait", 1300], ["click", T("text=Tất cả")], ["wait", 1300]],
  "list-add-remove": [["click", T("text=+ Thêm")], ["wait", 1000], ["click", T("[aria-label^=Xoá]")], ["wait", 1000]],
  "tab-indicator-shared": [["click", T("[role=tab]:nth-child(2)")], ["wait", 1000], ["click", T("[role=tab]:nth-child(3)")], ["wait", 1000], ["click", T("[role=tab]:nth-child(1)")], ["wait", 1000]],
  "page-crossfade": [["click", T("text=Hoá đơn")], ["wait", 1200], ["click", T("text=Khách hàng")], ["wait", 1200], ["click", T("text=Tổng quan")], ["wait", 1200]],
  "sidebar-collapse": [["click", T("button[aria-controls]")], ["wait", 1300], ["click", T("button[aria-controls]")], ["wait", 1300]],
  "stack-push-slide": [["click", T("button.k-card")], ["wait", 1500], ["click", T("text=‹")], ["wait", 1300]],
  "step-wizard-direction": [["click", T("text=Tiếp")], ["wait", 1100], ["click", T("text=Tiếp")], ["wait", 1100], ["click", T("text=Quay lại")], ["wait", 1100], ["click", T("text=Quay lại")], ["wait", 1100]],
  "badge-pulse": [["wait", 3400], ["click", T("text=Giả lập")], ["wait", 3400]],
  "celebration-confetti": [["click", T("text=Hoàn tất")], ["wait", 2800]],
  "row-highlight-flash": [["click", T("text=Nhận cập nhật")], ["wait", 2400]],
  "bar-morph-update": [["click", T("text=Tuần trước")], ["wait", 1300], ["click", T("text=Tuần này")], ["wait", 1300]],
  "number-ticker": [["click", T("text=Cập nhật số liệu")], ["wait", 1900]],
  "carousel-snap-drag": [["drag", T("drag"), -150, 0], ["wait", 1000], ["drag", T("drag"), -150, 0], ["wait", 1000], ["click", T("text=Trước")], ["wait", 900], ["click", T("text=Trước")], ["wait", 900]],
  "swipe-actions": [["drag", T("drag"), -150, 0], ["wait", 1600], ["drag", T("drag"), 150, 0], ["wait", 900]],
  "cursor-follower": [["move", T(".k-card"), [[0.1, 0.2], [0.5, 0.5], [0.9, 0.3], [0.6, 0.8]]], ["leave", T(".k-card")], ["move", T("a.k-card:nth-of-type(2)"), [[0.2, 0.5], [0.8, 0.5]]], ["leave", T("a.k-card:nth-of-type(2)")], ["wait", 800]],
  "magnetic-button": [["move", T("button"), [[-0.6, 0.5], [-0.1, 0.2], [0.3, 0.8], [1.1, 0.1], [1.7, 0.5]]], ["leave", T("button")], ["wait", 1000]],
  "tilt-3d-card": [["move", T("stage"), [[0.3, 0.3], [0.7, 0.3], [0.7, 0.7], [0.3, 0.7], [0.5, 0.5]]], ["leave", T("stage")], ["wait", 1000]],
  "gradient-ambient-bg": [],
  "marquee-loop": [],
};

/** Hiệu ứng tự chạy (interaction: auto) không có kịch bản: dựng lại sau mỗi chu kỳ (ms). [] trong SCRIPTS = lặp vô hạn, không dựng lại. */
export const AUTO_CYCLE: Record<string, number> = { "skeleton-shimmer": 4600, "nudge-wiggle": 5200, "svg-path-draw": 3600, "kinetic-text-split": 3200, "text-mask-reveal": 3200 };
export const DEFAULT_AUTO_CYCLE = 3600;

export function scriptFor(id: string, interaction: string): Step[] | "remount" | "none" {
  if (id in SCRIPTS) return SCRIPTS[id].length ? SCRIPTS[id] : "none";
  if (interaction === "static") return "none";
  if (interaction === "scroll") return scrollThrough;
  if (interaction === "auto") return "remount";
  if (interaction === "hover") return [["hover", T("button, .k-card")], ["wait", 1300], ["leave", T("button, .k-card")], ["wait", 900]];
  if (interaction === "focus") return [["focus", T("input")], ["wait", 1300], ["blur", T("input")], ["wait", 900]];
  return [["click", T("button")], ["wait", 1600]];
}

/* ---------------- Runner ---------------- */

const sleep = (ms: number, signal: AbortSignal) => new Promise<void>((res, rej) => {
  const t = setTimeout(res, ms);
  signal.addEventListener("abort", () => { clearTimeout(t); rej(new DOMException("aborted", "AbortError")); }, { once: true });
});

export function resolve(stage: HTMLElement, t: Target): HTMLElement | null {
  if (t === "stage") return stage;
  if (t === "drag") {
    return [...stage.querySelectorAll<HTMLElement>("*")].find((el) => getComputedStyle(el).touchAction !== "auto" && el.offsetParent !== null) ?? null;
  }
  if (t.startsWith("text=")) {
    const want = t.slice(5);
    return [...stage.querySelectorAll<HTMLElement>("button, a, [role=button], [role=tab], [role=checkbox]")].find((el) => `${el.textContent ?? ""} ${el.getAttribute("aria-label") ?? ""} ${el.getAttribute("title") ?? ""}`.includes(want)) ?? null;
  }
  try { return stage.querySelector<HTMLElement>(t); } catch { console.warn(`[autoplay] selector hỏng: ${t}`); return null; }
}

function point(el: HTMLElement, fx = 0.5, fy = 0.5) {
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width * fx, y: r.top + r.height * fy };
}

function fire(el: Element, type: string, x: number, y: number, extra: Record<string, unknown> = {}) {
  const init = { bubbles: !["pointerenter", "pointerleave", "mouseenter", "mouseleave"].includes(type), cancelable: true, composed: true, clientX: x, clientY: y, button: 0, buttons: type.endsWith("down") || type.endsWith("move") ? 1 : 0, pointerId: 1, pointerType: "mouse", isPrimary: true, view: window, ...extra };
  el.dispatchEvent(type.startsWith("pointer") ? new PointerEvent(type, init) : new MouseEvent(type, init));
}

function hoverAt(x: number, y: number, prev: Element | null) {
  const el = document.elementFromPoint(x, y);
  if (!el) return prev;
  if (el !== prev) {
    if (prev) { fire(prev, "pointerout", x, y, { relatedTarget: el }); fire(prev, "mouseout", x, y, { relatedTarget: el }); }
    fire(el, "pointerover", x, y, { relatedTarget: prev }); fire(el, "mouseover", x, y, { relatedTarget: prev });
    // pointerenter không nổi bọt: bắn cho từng tổ tiên mới vào (Motion nghe trên chính phần tử)
    for (let n: Element | null = el; n && !(prev && n.contains(prev)); n = n.parentElement) { fire(n, "pointerenter", x, y); fire(n, "mouseenter", x, y); }
  }
  fire(el, "pointermove", x, y, { buttons: 0 }); fire(el, "mousemove", x, y, { buttons: 0 });
  return el;
}

function leaveFrom(el: HTMLElement) {
  const r = el.getBoundingClientRect();
  const x = r.left - 40, y = r.top - 40;
  for (let n: Element | null = el; n; n = n.parentElement) {
    fire(n, "pointerout", x, y, { relatedTarget: document.body }); fire(n, "mouseout", x, y, { relatedTarget: document.body });
    fire(n, "pointerleave", x, y); fire(n, "mouseleave", x, y);
    if (n.classList?.contains("stage")) break;
  }
}

/** Gán giá trị như người gõ thật để React nhận: dùng setter gốc của đúng loại phần tử (input hoặc textarea). */
function setValue(input: HTMLInputElement | HTMLTextAreaElement, v: string) {
  const proto = input instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
  const setter = Object.getOwnPropertyDescriptor(proto, "value")!.set!;
  setter.call(input, v);
  input.dispatchEvent(new Event("input", { bubbles: true }));
}

export interface Cursor { move(x: number, y: number): void; down(on: boolean): void; hide(): void }

/** Chạy một bước trên một khung. Con trỏ ảo (nếu có) đi tới target trước khi thao tác. */
async function runStep(step: Step, stage: HTMLElement, cursor: Cursor | undefined, signal: AbortSignal): Promise<boolean> {
  const [kind] = step;
  if (kind === "wait") { await sleep(step[1], signal); return true; }
  const el = resolve(stage, step[1]);
  if (!el) return false;
  const s = stage.getBoundingClientRect();
  const show = (x: number, y: number) => cursor?.move(x - s.left, y - s.top);
  const c = point(el);
  switch (kind) {
    case "click": {
      show(c.x, c.y); await sleep(480, signal);
      hoverAt(c.x, c.y, null);
      cursor?.down(true);
      fire(el, "pointerdown", c.x, c.y); fire(el, "mousedown", c.x, c.y);
      await sleep(step[2] ?? 110, signal);
      fire(el, "pointerup", c.x, c.y); fire(el, "mouseup", c.x, c.y);
      el.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, clientX: c.x, clientY: c.y, view: window }));
      cursor?.down(false);
      return true;
    }
    case "hover": { show(c.x, c.y); await sleep(450, signal); hoverAt(c.x, c.y, null); return true; }
    case "leave": { cursor?.move(-30, -30); leaveFrom(el); return true; }
    case "move": {
      let prev: Element | null = null;
      for (const [fx, fy] of step[2]) {
        const p = point(el, fx, fy);
        show(p.x, p.y);
        for (let i = 0; i < 6; i++) { await sleep(50, signal); prev = hoverAt(p.x, p.y, prev); }
      }
      return true;
    }
    case "focus": { show(c.x, c.y); await sleep(450, signal); cursor?.down(true); fire(el, "pointerdown", c.x, c.y); el.focus(); await sleep(100, signal); cursor?.down(false); return true; }
    case "blur": { cursor?.move(-30, -30); el.blur(); return true; }
    case "type": {
      show(c.x, c.y); await sleep(400, signal); el.focus();
      const input = el as HTMLInputElement | HTMLTextAreaElement;
      for (let i = 0; i <= step[2].length; i++) { setValue(input, step[2].slice(0, i)); await sleep(35, signal); }
      return true;
    }
    case "drag": {
      const [, , dx, dy] = step;
      show(c.x, c.y); await sleep(480, signal);
      cursor?.down(true);
      fire(el, "pointerdown", c.x, c.y);
      const n = 18;
      for (let i = 1; i <= n; i++) {
        await sleep(22, signal);
        const x = c.x + (dx * i) / n, y = c.y + (dy * i) / n;
        show(x, y);
        fire(el, "pointermove", x, y);
      }
      await sleep(60, signal);
      fire(el, "pointerup", c.x + dx, c.y + dy, { buttons: 0 });
      cursor?.down(false);
      return true;
    }
    case "scroll": {
      const [, , to, ms] = step;
      show(c.x, c.y);
      const from = el.scrollTop, end = to === "end" ? el.scrollHeight - el.clientHeight : 0;
      const t0 = performance.now();
      while (true) {
        if (signal.aborted) throw new DOMException("aborted", "AbortError");
        const k = Math.min(1, (performance.now() - t0) / ms);
        el.scrollTop = from + (end - from) * (k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2);
        if (k === 1) break;
        await new Promise((r) => requestAnimationFrame(r));
      }
      return true;
    }
  }
}

/**
 * Chạy cả kịch bản trên nhiều khung đồng thời, từng bước song song.
 * Một bên thiếu target là chuyện bình thường (bản Sai của quy tắc có thể không có phần tử đó);
 * chỉ cảnh báo khi KHÔNG khung nào có target, vì khi đó kịch bản đã hỏng.
 */
export async function runScript(steps: Step[], stages: HTMLElement[], cursors: (Cursor | undefined)[], signal: AbortSignal) {
  for (const step of steps) {
    const found = await Promise.all(stages.map((st, i) => runStep(step, st, cursors[i], signal)));
    if (!signal.aborted && !found.some(Boolean)) console.warn(`[autoplay] không khung nào có "${step[1]}" cho bước ${step[0]}`);
  }
  cursors.forEach((c) => c?.hide());
}
