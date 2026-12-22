<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# shortcut-as-keycap — Phím tắt vẽ thành phím, để ở dòng gợi ý
Điều khiển & nhận biết · Hướng dẫn sử dụng (usage guideline) · bắt buộc · người dùng đặt ra, câu chữ chưa duyệt

> Phím tắt hiện dạng phím bàn phím: chữ trong ô bo góc có viền (<kbd>), không viết trơn kiểu “O: Tronscan”. Phím nằm ở dòng gợi ý và tooltip, không gắn lên nút hay chip; riêng màn duyệt hàng loạt bằng phím thì hiện ngay trên nút.

Người dùng: “k cần chữ o ở link nữa nhìn khó quá”

- **Liên quan:** `external-link-marked`, `recognizable-icons`, `tooltip-delay-group`


## Quy tắc
- Phím tắt hiện thành **keycap**: chữ hoặc ký hiệu trong ô bo góc nhỏ, có viền, đáy dày hơn một chút, dùng thẻ `<kbd>`.
- Tổ hợp phím vẽ mỗi phím một ô: <kbd>⌃</kbd> <kbd>⇧</kbd> <kbd>T</kbd>.
- Keycap ở **dòng gợi ý phím tắt** (chân panel, chân trang) và **tooltip** của nút. Không gắn keycap lên chính nút hay chip, trừ màn duyệt hàng loạt (xem Ngoại lệ).
- Dòng gợi ý: keycap rồi tên việc, ngắn ("<kbd>O</kbd> Tronscan"). Không viết trơn "O: Tronscan".

## Vì sao
Ô có viền trông như phím thật nên người dùng hiểu ngay đó là phím để bấm, không phải chữ trang trí hay mã. Gắn thêm phím lên nút thì nút thành chật và khó đọc; phím tắt là việc của người dùng quen tay, họ tìm nó ở dòng gợi ý và tooltip.

## Sai và đúng
**Sai:** Chân panel ghi trơn "O: Tronscan · N: Nile · Esc: đóng". Hai nút mở web còn gắn chữ "O" và "N" ở đầu.
**Đúng:** Nút chỉ có tên và dấu mở web. Chân panel có <kbd>O</kbd> Tronscan, <kbd>N</kbd> Nile, <kbd>Esc</kbd> đóng, mỗi phím là một ô viền.
**Tại sao khác:** Nút gọn lại, còn phím tắt nhìn là biết bấm phím, và chỉ nằm một chỗ.

## Ngoại lệ
- **Màn duyệt hay xử lý hàng loạt**, nơi người dùng bấm phím lặp đi lặp lại cho từng mục: keycap hiện ngay trên nút của mục đang xử lý, sau tên việc ("Duyệt <kbd>D</kbd>"), và không cần dòng gợi ý lặp lại các phím đó. Link và nút ở màn khác vẫn không gắn phím.
- Menu lệnh (menu bar của app desktop, command palette) hiện phím tắt canh phải trong từng dòng theo cách của hệ điều hành; giữ cách đó.

## Cách kiểm
- Tìm chuỗi kiểu "X: " hay "(Ctrl+X)" viết trơn trong giao diện: thay bằng `<kbd>`.
- Xem từng nút và chip: không có keycap nào gắn trên nút, trừ nút xử lý mục ở màn duyệt hàng loạt.
- Mỗi phím tắt có ở dòng gợi ý, trong tooltip của nút tương ứng, hoặc trên nút ở màn duyệt hàng loạt.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import type { ReactNode } from "react";
import { k } from "../demo-kit";

const wrap = { padding: 16, display: "grid", gap: 14, alignContent: "start" } as const;
const btn = { textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 6, fontWeight: 600, fontSize: 13, color: "var(--k-fg)" } as const;
const footer = { borderTop: "1px solid var(--k-line)", paddingTop: 10, display: "flex", gap: 14, flexWrap: "wrap", fontSize: 12, color: "var(--k-muted)" } as const;
const keycap = {
  display: "inline-grid", placeItems: "center", minWidth: 20, height: 20, padding: "0 5px", boxSizing: "border-box",
  border: "1px solid var(--k-field)", borderBottomWidth: 2, borderRadius: 5, background: "var(--k-bg)",
  font: "600 11px/1 ui-monospace, Menlo, monospace", color: "var(--k-fg)",
} as const;

function Key({ children }: { children: ReactNode }) {
  return <kbd style={keycap}>{children}</kbd>;
}

function Globe() {
  return (
    <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <circle cx={12} cy={12} r={9} />
      <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" />
    </svg>
  );
}

function Panel({ buttons, hints }: { buttons: ReactNode; hints: ReactNode }) {
  return (
    <div style={wrap}>
      <span style={{ fontWeight: 600, fontSize: 13 }}>Giải mã giao dịch</span>
      <div style={{ display: "flex", gap: 8 }}>{buttons}</div>
      <div style={footer}>{hints}</div>
    </div>
  );
}

/** Sai: phím viết trơn "O: …" ở chân panel, và chữ O/N gắn lên chính nút. */
export function Wrong() {
  return (
    <Panel
      buttons={<>
        <a href="https://tronscan.org" target="_blank" rel="noopener" className={k.chip} style={btn}>O · <Globe /> Tronscan <span aria-hidden="true">↗</span></a>
        <a href="https://nile.tronscan.org" target="_blank" rel="noopener" className={k.chip} style={btn}>N · <Globe /> Nile <span aria-hidden="true">↗</span></a>
      </>}
      hints={<><span>O: Tronscan</span><span>N: Nile</span><span>Esc: đóng</span></>}
    />
  );
}

/** Đúng: nút chỉ có tên; phím vẽ thành keycap, chỉ ở dòng gợi ý. */
export function Right() {
  return (
    <Panel
      buttons={<>
        <a href="https://tronscan.org" target="_blank" rel="noopener" className={k.chip} style={btn} aria-keyshortcuts="O"><Globe /> Tronscan <span aria-hidden="true">↗</span></a>
        <a href="https://nile.tronscan.org" target="_blank" rel="noopener" className={k.chip} style={btn} aria-keyshortcuts="N"><Globe /> Nile <span aria-hidden="true">↗</span></a>
      </>}
      hints={<>
        <span style={{ display: "inline-flex", gap: 5, alignItems: "center" }}><Key>O</Key> Tronscan</span>
        <span style={{ display: "inline-flex", gap: 5, alignItems: "center" }}><Key>N</Key> Nile</span>
        <span style={{ display: "inline-flex", gap: 5, alignItems: "center" }}><Key>Esc</Key> đóng</span>
      </>}
    />
  );
}
```
