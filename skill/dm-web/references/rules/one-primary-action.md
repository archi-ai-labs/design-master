<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# one-primary-action — Mỗi vùng chỉ một nút chính
Ý nghĩa màu · Hướng dẫn sử dụng (usage guideline) · nên

> Mỗi vùng (hero trang, thẻ, khối điều khiển, dialog) có tối đa một nút chính dạng đặc. Các hành động khác trong vùng là nút phụ (viền hoặc chữ), nhóm cạnh nút chính.

- **Liên quan:** `key-control-prominent`, `control-beside-target`, `mostly-neutral-color`, `icon-first`, `confirm-delete-and-edit`


## Quy tắc
- Mỗi vùng chỉ có **một** nút chính (nền đặc): hành động người dùng đến vùng đó để làm.
- Hành động khác trong cùng vùng dùng nút phụ (viền hoặc chữ), đặt cùng nhóm với nút chính.
- "Vùng" là: hero trang, một thẻ, khối điều khiển quan trọng (xem `key-control-prominent`), một dialog.
- Nút chính đổi theo bước: duyệt xong thì "Lên lịch đăng →" thành nút chính, "Duyệt bài" không còn.
- Trong dialog xoá, nút xoá đỏ là nút chính duy nhất; Huỷ là nút phụ.
- Quá nhiều nút phụ trong một vùng: tách bớt sang menu "Thêm" hoặc trang khác trước khi thêm nút.

## Vì sao
Khi mọi nút cùng đặc và cùng màu, không nút nào nổi bật và người dùng phải đọc hết mới biết bấm gì. Một nút chính cho mắt điểm dừng đầu tiên đúng với việc cần làm. Nút phụ vẫn ở đó cho người cần.

## Sai và đúng
**Sai:** Thẻ "Hoá đơn #1042 · Chờ gửi" có ba nút "Gửi hoá đơn", "Tải PDF", "Nhân bản", cả ba cùng nền xanh đặc.
**Đúng:** Cùng thẻ, cùng ba nút. Chỉ "Gửi hoá đơn" là nút đặc; "Tải PDF" và "Nhân bản" là nút viền, cùng hàng.
**Tại sao khác:** Mắt dừng ngay ở "Gửi hoá đơn", đúng việc hoá đơn đang chờ. Hai hành động phụ vẫn bấm được nhưng không tranh chỗ.

## Ngoại lệ
- Trang có nhiều vùng thì có nhiều nút chính, mỗi vùng một nút (ví dụ hero có "+ Tạo bài", khối duyệt có "Duyệt bài").
- Hai lựa chọn ngang hàng thật sự (ví dụ "Duyệt bài" và "Yêu cầu sửa") vẫn chọn một nút chính theo việc thường làm nhất; nút kia là nút phụ.
- Danh sách lặp (mỗi dòng một nút giống nhau) dùng nút phụ hoặc icon, không phải nút chính trên mỗi dòng.

## Cách kiểm
- Chia màn hình thành từng vùng: hero, thẻ, khối điều khiển, dialog.
- Đếm nút nền đặc trong mỗi vùng: tối đa một.
- Nheo mắt nhìn màn hình: nút nổi nhất trong vùng phải là hành động chính của vùng đó.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useId } from "react";
import { k } from "../demo-kit";

const ACTIONS = ["Gửi hoá đơn", "Tải PDF", "Nhân bản"];

function Invoice({ isPrimary }: { isPrimary: (i: number) => boolean }) {
  const id = useId();
  return (
    <div style={{ padding: 16, display: "grid", alignContent: "start" }}>
      <section className={k.card} aria-labelledby={id} style={{ display: "grid", gap: 12, padding: 16 }}>
        <div style={{ display: "grid", gap: 2 }}>
          <h2 id={id} style={{ margin: 0, fontSize: 16 }}>Hoá đơn #1042</h2>
          <span className={k.muted}>Công ty Minh An · Hạn thanh toán 15/12</span>
        </div>
        <span style={{ justifySelf: "start", padding: "3px 8px", borderRadius: 999, background: "var(--k-warn-soft)", color: "var(--k-fg)", fontSize: 12, fontWeight: 600 }}>
          <span aria-hidden="true" style={{ color: "var(--k-warn)" }}>◷ </span>Chờ gửi
        </span>
        <div role="group" aria-label="Thao tác hoá đơn" style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {ACTIONS.map((a, i) => (
            <button key={a} type="button" className={isPrimary(i) ? k.btn : k.btnGhost} style={{ padding: "9px 12px", fontSize: 13 }}>{a}</button>
          ))}
        </div>
      </section>
    </div>
  );
}

/** Sai: ba nút cùng kiểu nút chính. Mắt không biết bấm cái nào trước. */
export function Wrong() {
  return <Invoice isPrimary={() => true} />;
}

/** Đúng: chỉ "Gửi hoá đơn" là nút chính, hai nút còn lại là nút phụ (viền). */
export function Right() {
  return <Invoice isPrimary={(i) => i === 0} />;
}
```

Nguồn: [GOV.UK Design System — Button](https://design-system.service.gov.uk/components/button/)
