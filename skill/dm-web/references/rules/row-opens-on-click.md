<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# row-opens-on-click — Hàng chỉ có một việc thì bấm cả hàng
Điều khiển & nhận biết · Mẫu giải pháp UX (pattern) · nên

> Hàng danh sách chỉ có một việc chính (mở, xem chi tiết) nên là chính điều khiển đó: bấm chỗ nào trên hàng cũng làm, không thêm nút riêng cuối hàng. Rê chuột hay focus thì hàng nổi lên và hiện gợi ý việc sẽ làm. Hàng có nhiều việc thì giữ nút riêng.

Người dùng: “Cho tôi hover có animation + bấm được luôn để mở thay vì phải bấm vào button open”

- **Liên quan:** `no-extra-control-row`, `hover-lift`, `delete-on-item`, `link-vs-button`, `press-scale`


## Quy tắc
- Hàng mà việc duy nhất là **mở** (phiên, dự án, đơn, bài) thì cả hàng là vùng bấm. Không thêm nút "Open", "Xem" ở cuối hàng.
- Hàng mở trang khác là một `<a href>` bọc cả hàng; mở tại chỗ (drawer, panel) là một `<button>` (`link-vs-button`).
- **Rê chuột hay focus:** hàng nổi lên nhẹ (`hover-lift`) và chữ gợi ý việc sẽ làm ("Mở ›") trượt vào ở cuối hàng. Không rê chuột thì không hiện chữ đó.
- **Bấm:** hàng lún nhẹ (`press-scale`). Focus bằng bàn phím có viền focus rõ quanh cả hàng.
- Tên truy cập của hàng nói cả tên lẫn việc: "Mở phiên design-master".

## Vì sao
Nút nhỏ cuối hàng bắt người dùng nhắm vào một ô bé, trong khi họ đã chỉ vào đúng hàng họ muốn. Cho cả hàng là vùng bấm thì cú bấm nào trên hàng cũng trúng, và danh sách bớt một cột nút giống hệt nhau lặp lại mỗi dòng.

## Sai và đúng
**Sai:** Mỗi hàng phiên có tên, giờ, số lượt và một nút "Open" nhỏ ở cuối. Bấm vào tên không làm gì, phải nhắm đúng nút.
**Đúng:** Cùng ba hàng, không còn nút "Open". Rê chuột vào hàng nào thì hàng đó nổi lên, chữ "Mở ›" trượt vào ở cuối; bấm chỗ nào trên hàng cũng mở.
**Tại sao khác:** Vùng bấm là cả hàng thay vì một nút nhỏ, và danh sách gọn hơn một cột nút.

## Ngoại lệ
- Hàng có từ hai việc trở lên (mở, sửa, xoá) thì giữ nút riêng cho từng việc trên hàng (`delete-on-item`); không biến cả hàng thành vùng bấm chồng lên các nút đó.
- Hàng có ô chọn để làm hàng loạt (`bulk-actions-bar`) thì ô chọn là điều khiển riêng; bấm vào phần còn lại mới mở.
- Bảng để đọc và so sánh số liệu, nơi người dùng hay bôi đen chữ để chép, thì giữ link ở ô tên thay vì cả hàng.
- Màn cảm ứng không có rê chuột: hiện sẵn chevron › ở cuối hàng để biết hàng bấm được.

## Cách kiểm
- Tìm các hàng chỉ có một nút "Open", "Xem", "Chi tiết": đổi thành cả hàng bấm được, bỏ nút.
- Bấm vào tên, vào khoảng trống giữa hàng: đều mở.
- Tab tới hàng: có viền focus quanh cả hàng, Enter mở.
- Trong hàng bấm được không có nút hay link nào lồng bên trong.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { motion } from "motion/react";
import { distance, dur, ease } from "../tokens";
import { k, useReduced } from "../demo-kit";

const SESSIONS = [
  { name: "design-master", meta: "14:02 · 38 lượt" },
  { name: "dev-toolkit-mac", meta: "11:20 · 12 lượt" },
  { name: "tronsave-new-ui", meta: "Hôm qua · 5 lượt" },
];

const list = { listStyle: "none", margin: 0, padding: 14, display: "grid", gap: 4 } as const;
const row = { display: "flex", alignItems: "center", gap: 10, padding: "9px 10px", borderRadius: 8, fontSize: 13, width: "100%", boxSizing: "border-box", textAlign: "left", border: 0, background: "none", color: "var(--k-fg)" } as const;

function Name({ name, meta }: { name: string; meta: string }) {
  return (
    <span style={{ flex: 1, minWidth: 0 }}>
      <span style={{ display: "block", fontWeight: 600 }}>{name}</span>
      <span className={k.muted} style={{ display: "block", margin: 0 }}>{meta}</span>
    </span>
  );
}

/** Sai: mỗi hàng có nút "Open" nhỏ ở cuối; bấm vào tên không làm gì. */
export function Wrong() {
  return (
    <ul style={list}>
      {SESSIONS.map((s) => (
        <li key={s.name} style={row}>
          <Name {...s} />
          <button type="button" className={k.btnGhost} style={{ padding: "4px 10px", fontSize: 12 }}>Open</button>
        </li>
      ))}
    </ul>
  );
}

/** Đúng: cả hàng là nút; hover/focus thì nổi lên và "Mở ›" trượt vào; bấm thì lún nhẹ. */
export function Right() {
  const reduced = useReduced();
  const t = { duration: dur.sm, ease: ease.standard };
  return (
    <ul style={list}>
      {SESSIONS.map((s) => (
        <li key={s.name}>
          <motion.button
            type="button" aria-label={`Mở phiên ${s.name}`} style={{ ...row, cursor: "pointer" }}
            initial="rest" animate="rest" whileHover="active" whileFocus="active" whileTap="press"
            variants={{
              rest: { y: 0, scale: 1, backgroundColor: "rgb(0 0 0 / 0)" },
              active: { y: reduced ? 0 : -distance.nudge / 2, scale: 1, backgroundColor: "var(--k-soft)" },
              press: { y: 0, scale: reduced ? 1 : 0.99, backgroundColor: "var(--k-soft)" },
            }}
            transition={t}
          >
            <Name {...s} />
            <motion.span
              aria-hidden="true" style={{ fontSize: 12, fontWeight: 700 }}
              variants={{ rest: { opacity: 0, x: reduced ? 0 : -distance.sm }, active: { opacity: 1, x: 0 }, press: { opacity: 1, x: 0 } }}
              transition={t}
            >
              Mở ›
            </motion.span>
          </motion.button>
        </li>
      ))}
    </ul>
  );
}
```
