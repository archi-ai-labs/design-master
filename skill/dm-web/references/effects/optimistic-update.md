<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# optimistic-update — Cập nhật lạc quan (đổi ngay, lỗi thì hoàn tác) (Optimistic update)
Trạng thái & chờ tải · subtle · cost low · a11y low

| Hệ thống | Fit | Lý do |
|---|---|---|
| saas | ● recommended | Đánh dấu xong, đổi tên, kéo thả sắp xếp, gán nhãn: thao tác thành công >99%. Đổi ngay, rollback có thông báo rõ dòng nào lỗi. |
| marketing | ◐ restrained | Ít dữ liệu người dùng để ghi. Chỉ cho vote/like/đăng ký nhận tin; form liên hệ vẫn nên chờ xác nhận gửi thành công. |
| ecommerce | ● recommended | Thêm giỏ, wishlist, đổi số lượng. KHÔNG áp cho đặt hàng/thanh toán/áp mã giảm giá: giá và tồn kho phải do server xác nhận. |
| fintech | ○ avoid | Chuyển tiền, đổi hạn mức, khoá thẻ: hiện kết quả trước khi ngân hàng xác nhận là nói dối về tiền. Dùng trạng thái chờ rõ ràng (pessimistic). |

- **Thông số:** Tick spring.snappy (~200ms); tick ra dur.xs (100ms); chữ nhạt dur.sm (150ms); loé đỏ khi rollback dur.xl (700ms); easing Tick spring.snappy; ra ease.exit; chữ và loé ease.standard; Trạng thái chờ = opacity 0.65 (trạng thái cuối 0.5); rollback: lớp đỏ opacity 0.18 → 0 + câu lỗi role=alert ở lại, có nút Thử lại; server giả lập 900ms
- **Reduced motion:** Bỏ scale của tick và lớp loé; giữ đổi trạng thái tức thì và câu thông báo lỗi. Bản chất pattern (đổi ngay) không phụ thuộc chuyển động.
- **Liên quan:** `toggle-spring`, `button-state-morph`, `row-highlight-flash`, `list-add-remove`, `success-fades-error-stays`, `response-time-feedback`, `busy-submit`

## Là gì
Khi người dùng thao tác (đánh dấu xong một việc), giao diện hiện kết quả **ngay lập tức** như thể server đã đồng ý, rồi mới gửi request. Nếu server báo lỗi, giao diện hoàn tác về trạng thái cũ, loé đỏ dòng đó một nhịp và nói rõ việc gì không lưu được. Câu lỗi ở lại kèm nút "Thử lại" tới khi người dùng xử lý. Chuyển động ở đây phục vụ hai khoảnh khắc: đổi ngay (tick bật ra) và hoàn tác (loé đỏ).

Cách báo lỗi (role, ở lại bao lâu, nút gì) là việc của rule `success-fades-error-stays`. Hiệu ứng này chỉ lo nhịp tick và nhịp loé.

## So với bản thuần
**Bản thuần:** Cập nhật bi quan (pessimistic): bấm → dòng hiện Đang lưu… → 900ms sau mới có dấu tick. Mỗi thao tác đều có một khoảng chờ mà người dùng phải ngồi nhìn. Lỗi thì dòng không đổi, chỉ thêm câu báo lỗi.

**Có hiệu ứng:** Bấm là tick bật ra ngay, chữ gạch ngang và hơi nhạt (đang đồng bộ). Thao tác tiếp theo không phải chờ. Lỗi (dòng #1044): tick tự gỡ, dòng loé đỏ, câu lỗi nói đã hoàn tác và ở lại cùng nút "Thử lại".

**Tại sao khác:**
- *Phản hồi <100ms:* thao tác với độ trễ mạng 300–1000ms cảm giác "nặng". Optimistic đưa phản hồi về ngưỡng nhân quả trực tiếp; người dùng làm liên tiếp 10 việc mà không bị ngắt nhịp.
- *Xác suất:* nếu thao tác thành công 99%+, bắt 100% người dùng chờ để phòng 1% lỗi là chi phí sai chỗ.
- *Rollback cần chuyển động:* khi tick âm thầm biến mất 1s sau, người dùng đã nhìn chỗ khác, không bao giờ phát hiện (change blindness). Loé đỏ + câu lỗi là bắt buộc, không phải trang trí.
- *Trạng thái chờ nhẹ:* chữ nhạt hơn một chút báo "chưa chắc chắn" mà không chặn thao tác.

**Khi bản thuần tốt hơn:** Mọi thứ liên quan tiền, pháp lý, tồn kho, hoặc không đảo ngược được (gửi email, chuyển tiền, đặt hàng). Thao tác có tỉ lệ lỗi cao (validation phía server phức tạp). Thao tác mà người khác thấy ngay (công khai bài viết). Ở đó, chờ là trung thực, và button-state-morph cho chờ dễ chịu hơn.

## Khi dùng / khi tránh
- **Dùng:** checkbox việc cần làm, like/vote, đổi tên, sắp xếp, gán nhãn, đánh dấu đã đọc, thêm vào giỏ/wishlist.
- **Tránh:** thanh toán, chuyển tiền, đặt hàng, xoá vĩnh viễn, gửi tin nhắn ra ngoài; thao tác mà rollback gây hậu quả dây chuyền (UI đã cho thao tác tiếp trên dữ liệu chưa chắc).
- **Fintech, thanh toán:** không làm lạc quan (khớp `systems.fintech: avoid`). Chờ server xác nhận, báo đang làm theo `busy-submit` và `response-time-feedback`.

## Thông số
- Đổi trạng thái: tick `spring.snappy` (người dùng chạm trực tiếp, có thể bấm lại giữa chừng); ra `dur.xs` `ease.exit`.
- Trạng thái chờ: opacity thấp hơn trạng thái cuối một chút (0.65 vs 0.5), `dur.sm` `ease.standard`. Không spinner cho từng dòng.
- Rollback: lớp màu danger opacity ~0.18 → 0 trong `dur.xl` (700ms). Cùng lúc hiện câu lỗi `role="alert"` nêu tên mục, kèm nút "Thử lại" và ✕. Câu lỗi không tự tắt bằng hẹn giờ (`success-fades-error-stays`).
- Chặn bấm lại khi đang pending, hoặc xếp hàng request theo thứ tự để không race.

## Lỗi thường gặp
- Rollback im lặng: dữ liệu tự quay về mà không thông báo. Người dùng tin việc đã xong.
- Câu lỗi tự tắt sau vài giây: người dùng nhìn chỗ khác lúc đó là bỏ lỡ, và không có đường làm lại.
- Không giữ giá trị cũ để rollback (đặc biệt khi bấm nhiều lần liên tiếp): rollback về sai trạng thái.
- Race condition: request 2 về trước request 1, UI hiện trạng thái của request cũ.
- Áp optimistic cho tạo mới bản ghi mà chưa có ID thật: các thao tác tiếp theo trên bản ghi đó lỗi.

## Ghi chú nền tảng
- **Web (React):** `useOptimistic` (React 19) hoặc `onMutate`/rollback của TanStack Query.
- **iOS / Android:** cùng pattern; offline-first app (đồng bộ sau) là trường hợp mở rộng, cần hàng đợi và hiển thị chưa đồng bộ rõ hơn.
- **Mọi nền tảng:** câu lỗi phải được công nghệ hỗ trợ đọc; loé màu không đủ với người mù màu.

## Code (React + Motion — `Animated` là bản dùng; `Plain` để so sánh)
```tsx
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { dur, ease, spring } from "../tokens";
import { k } from "../demo-kit";

// Giả lập server: 900ms mới trả lời; việc "Đối soát hoá đơn #1044" lỗi ở lần đầu để thấy rollback, bấm "Thử lại" thì thành công
const SERVER_MS = 900;
const tasks = [
  { id: 1, title: "Gửi báo giá cho An Phát" },
  { id: 2, title: "Cập nhật hợp đồng Q4" },
  { id: 3, title: "Đối soát hoá đơn #1044", fails: true },
];

type Row = { done: boolean; pending: boolean };

function useServerTimers() {
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  return (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms));
}

const rowStyle = { display: "flex", alignItems: "center", gap: 10, padding: "8px 12px", position: "relative", overflow: "hidden", cursor: "pointer" } as const;
const box = { width: 16, height: 16, borderRadius: 4, border: "2px solid var(--k-accent)", display: "grid", placeItems: "center", flex: "none" } as const;
const tick = { width: 8, height: 8, borderRadius: 2, background: "var(--k-accent)" } as const;
// Dòng là một checkbox: bấm chuột, Space hoặc Enter đều đổi trạng thái
const checkProps = (checked: boolean, onToggle: () => void) => ({
  role: "checkbox" as const,
  "aria-checked": checked,
  tabIndex: 0,
  onClick: onToggle,
  onKeyDown: (e: KeyboardEvent) => {
    if (e.key === " " || e.key === "Enter") { e.preventDefault(); onToggle(); }
  },
});
const wrap = { position: "absolute", inset: 0, padding: 16, display: "flex", flexDirection: "column", gap: 8 } as const;
const smallBtn = { padding: "4px 10px", fontSize: 12 } as const;

/** Lỗi theo rule success-fades-error-stays: role="alert", KHÔNG tự tắt, có "Thử lại" và ✕. Vùng alert luôn có sẵn trong DOM để trình đọc màn hình bắt được nội dung mới. */
function ErrorLine({ text, onRetry, onClose }: { text: string | null; onRetry: () => void; onClose: () => void }) {
  return (
    <div role="alert" style={{ minHeight: 26, display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "var(--k-danger)" }}>
      {text && (
        <>
          <span style={{ flex: 1 }}>{text}</span>
          <button className={k.btnGhost} style={smallBtn} onClick={onRetry}>Thử lại</button>
          <button className={k.btnGhost} style={smallBtn} aria-label="Đóng thông báo lỗi" onClick={onClose}>✕</button>
        </>
      )}
    </div>
  );
}

/** Bản thuần = cập nhật bi quan (pessimistic): chờ server rồi mới đổi */
export function Plain() {
  const [rows, setRows] = useState<Record<number, Row>>({});
  const [error, setError] = useState<number | null>(null);
  const later = useServerTimers();
  const toggle = (id: number, fails?: boolean) => {
    const cur = rows[id] ?? { done: false, pending: false };
    if (cur.pending) return;
    setError(null);
    setRows((r) => ({ ...r, [id]: { ...cur, pending: true } }));
    later(() => {
      setRows((r) => ({ ...r, [id]: { done: fails ? cur.done : !cur.done, pending: false } }));
      if (fails) setError(id); // lỗi ở lại tới khi người dùng Thử lại hoặc đóng
    }, SERVER_MS);
  };
  return (
    <div style={wrap}>
      <ul className={k.list}>
        {tasks.map((t) => {
          const r = rows[t.id] ?? { done: false, pending: false };
          return (
            <li key={t.id} className={k.card} style={rowStyle} {...checkProps(r.done, () => toggle(t.id, t.fails))}>
              <span style={box}>{r.done && <span style={tick} />}</span>
              <span style={{ flex: 1, textDecoration: r.done ? "line-through" : undefined, opacity: r.done ? 0.5 : 1 }}>{t.title}</span>
              {r.pending && <span className={k.muted}>Đang lưu…</span>}
            </li>
          );
        })}
      </ul>
      <ErrorLine
        text={error !== null ? "Không lưu được “Đối soát hoá đơn #1044”." : null}
        onRetry={() => error !== null && toggle(error, false)}
        onClose={() => setError(null)}
      />
    </div>
  );
}

/** Lạc quan (optimistic): đổi NGAY, server trả lỗi thì hoàn tác + nói rõ */
export function Animated() {
  const [rows, setRows] = useState<Record<number, Row>>({});
  const [error, setError] = useState<{ id: number; n: number } | null>(null);
  const later = useServerTimers();
  const toggle = (id: number, fails?: boolean) => {
    const cur = rows[id] ?? { done: false, pending: false };
    if (cur.pending) return;
    if (error?.id === id) setError(null);
    setRows((r) => ({ ...r, [id]: { done: !cur.done, pending: true } })); // hiện kết quả ngay
    later(() => {
      if (fails) {
        setRows((r) => ({ ...r, [id]: { done: cur.done, pending: false } })); // rollback về giá trị cũ
        setError({ id, n: Date.now() }); // không hẹn giờ tắt: lỗi ở lại tới khi người dùng xử lý
      } else setRows((r) => ({ ...r, [id]: { done: !cur.done, pending: false } }));
    }, SERVER_MS);
  };
  return (
    <div style={wrap}>
      <ul className={k.list}>
        {tasks.map((t) => {
          const r = rows[t.id] ?? { done: false, pending: false };
          const flashKey = error?.id === t.id ? error.n : null;
          return (
            <li key={t.id} className={k.card} style={rowStyle} {...checkProps(r.done, () => toggle(t.id, t.fails))}>
              {/* Rollback: dòng loé đỏ một nhịp để mắt tìm thấy nơi vừa bị hoàn tác (key theo lần lỗi → loé lại mỗi lần) */}
              {flashKey !== null && (
                <motion.span
                  key={flashKey}
                  aria-hidden
                  style={{ position: "absolute", inset: 0, background: "var(--k-danger)", pointerEvents: "none" }}
                  initial={{ opacity: 0.18 }}
                  animate={{ opacity: 0 }}
                  transition={{ duration: dur.xl, ease: ease.standard }}
                />
              )}
              <span style={box}>
                {/* Dấu tick: spring vì người dùng bấm trực tiếp, có thể bấm lại giữa chừng */}
                <AnimatePresence initial={false}>
                  {r.done && (
                    <motion.span
                      key="tick"
                      style={tick}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1, transition: spring.snappy }}
                      exit={{ scale: 0, transition: { duration: dur.xs, ease: ease.exit } }}
                    />
                  )}
                </AnimatePresence>
              </span>
              <motion.span
                style={{ flex: 1, textDecoration: r.done ? "line-through" : undefined }}
                initial={false}
                // Đang chờ server: hơi nhạt hơn trạng thái cuối — báo "chưa chắc" mà không chặn thao tác
                animate={{ opacity: r.done ? (r.pending ? 0.65 : 0.5) : 1 }}
                transition={{ duration: dur.sm, ease: ease.standard }}
              >
                {t.title}
              </motion.span>
            </li>
          );
        })}
      </ul>
      <ErrorLine
        text={error ? "Không lưu được “Đối soát hoá đơn #1044”. Đã hoàn tác." : null}
        onRetry={() => error && toggle(error.id, false)}
        onClose={() => setError(null)}
      />
    </div>
  );
}
```

Nguồn: [React — useOptimistic](https://react.dev/reference/react/useOptimistic) · [NN/g — Response Times: The 3 Important Limits](https://www.nngroup.com/articles/response-times-3-important-limits/)
