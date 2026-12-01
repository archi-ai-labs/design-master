<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# no-dead-ends — Không có ngõ cụt
Thứ bậc & định hướng · Mẫu giải pháp UX (pattern) · nên

> Mọi trang và trạng thái cả màn hình (xong việc, kết quả rỗng, trang không tìm thấy, danh sách chưa có gì) có ít nhất một lối đi tiếp rõ ràng ngay tại chỗ: bước tiếp, về danh sách, xoá bộ lọc hoặc tạo mới.

- **Liên quan:** `hide-empty-sections`, `compact-filter-bar`, `one-primary-action`, `key-control-prominent`, `error-state-retry`

## Quy tắc
Áp dụng cho trạng thái chiếm **cả vùng nội dung chính**, không cho từng section nhỏ:
- **Xong việc** (đã gửi, đã lưu, đã duyệt): nói rõ đã xong gì, kèm một nút cho bước tiếp hay làm nhất (thường là về danh sách).
- **Lọc/tìm ra rỗng:** nói không có kết quả cho điều kiện nào, kèm "Xoá bộ lọc" hoặc gợi ý đổi từ khoá.
- **Danh sách chưa có gì lần đầu:** một dòng nói ở đây sẽ có gì, kèm nút tạo mục đầu tiên.
- **Trang không tìm thấy / không có quyền:** nói gọn chuyện gì xảy ra, kèm link về trang cha hoặc trang chủ.
- Lối đi tiếp nằm ngay trong vùng đó, không bắt người dùng tìm lên menu hay bấm Back.
- Gọn trong **một hàng**: một nút chính; lối phụ (nếu cần) là link chữ đứng cùng hàng. Không xếp hai hàng nút, không bày nhiều nút ngang nhau.
- Trang mà lối ra duy nhất là nút Back của trình duyệt là ngõ cụt.

## Vì sao
Màn hình không có lối đi tiếp bắt người dùng dừng lại tự hỏi làm gì bây giờ, và họ thường bấm Back, có khi gửi lại form. Mỗi lần xong một việc là lúc họ cần biết bước sau nhất. Một nút đúng chỗ biến điểm dừng thành điểm nối; thêm nhiều nút thì lại bắt họ phải chọn.

## Sai và đúng
**Sai:** Bấm "Gửi hoá đơn" thì thẻ đổi thành "✓ Đã gửi Hoá đơn #1042" và một dòng mô tả. Không nút, không link nào: muốn đi tiếp phải tự tìm menu.
**Đúng:** Cùng thông báo, ngay dưới là một hàng: nút chính "Về danh sách" và link chữ "Tạo hoá đơn khác" đứng cạnh. Cả hai là link thật.
**Tại sao khác:** Người dùng thấy việc đã xong và bước tiếp ở cùng một chỗ, đi tiếp bằng một cú bấm; một hàng một nút chính nên thẻ vẫn gọn. Bản Sai đúng về thông tin nhưng bỏ họ lại đó.

## Ngoại lệ
- Section phụ không có dữ liệu trong một trang có nội dung khác: theo `hide-empty-sections` (ẩn, hoặc một dòng gọn), không cần nút.
- Lỗi tải dữ liệu: dùng mẫu báo lỗi có nút thử lại (`error-state-retry`).
- Màn chờ ngắn tự chuyển tiếp (đang xử lý vài giây rồi tự sang trang kết quả) không cần nút.

## Cách kiểm
- Đi hết từng luồng (tạo, gửi, duyệt, xoá) tới màn cuối: có nút hoặc link đi tiếp trong nội dung.
- Lối đi tiếp nằm trên một hàng, chỉ một nút chính; lối phụ là link chữ. Thu hẹp cửa sổ: không rớt thành hai hàng nút.
- Lọc ra rỗng: có "Xoá bộ lọc" ngay chỗ danh sách.
- Mở một URL sai: có link về trang cha hoặc trang chủ.
- Tạo workspace mới, mở từng trang danh sách khi chưa có gì: có nút tạo mục đầu tiên.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useState, type ReactNode } from "react";
import { k } from "../demo-kit";

function Flow({ after }: { after: ReactNode }) {
  const [sent, setSent] = useState(false);
  return (
    <div style={{ padding: 16, display: "grid", alignContent: "start" }}>
      {!sent ? (
        <section className={k.card} style={{ display: "grid", gap: 10, padding: 16 }}>
          <h2 style={{ margin: 0, fontSize: 15 }}>Hoá đơn #1042</h2>
          <span className={k.muted}>Công ty Minh An · Hạn thanh toán 15/12</span>
          <button type="button" className={k.btn} style={{ justifySelf: "start", padding: "9px 14px", fontSize: 13 }} onClick={() => setSent(true)}>Gửi hoá đơn</button>
        </section>
      ) : (
        <section className={k.card} role="status" style={{ display: "grid", gap: 10, padding: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span aria-hidden="true" style={{ width: 22, height: 22, borderRadius: 999, background: "var(--k-ok)", color: "#fff", display: "inline-grid", placeItems: "center", fontSize: 13, fontWeight: 700, flex: "none" }}>✓</span>
            <h2 style={{ margin: 0, fontSize: 15 }}>Đã gửi Hoá đơn #1042</h2>
          </div>
          <span style={{ fontSize: 13 }}>Công ty Minh An sẽ nhận email kèm file PDF.</span>
          {after}
        </section>
      )}
    </div>
  );
}

const go = (e: { preventDefault: () => void }) => e.preventDefault(); // chỉ trong demo: không rời gallery

/** Sai: gửi xong chỉ còn dòng báo thành công. Không nút, không link: muốn đi tiếp phải tự tìm menu hoặc bấm Back. */
export function Wrong() {
  return <Flow after={null} />;
}

/** Đúng: cùng thông báo, kèm MỘT hàng lối đi tiếp: một nút chính (về danh sách), lối phụ là link chữ cùng hàng. Không xếp hai hàng nút. */
export function Right() {
  return (
    <Flow after={
      <div style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "nowrap" }}>
        <a href="/hoa-don" onClick={go} className={k.btn} style={{ padding: "9px 14px", fontSize: 13, textDecoration: "none", whiteSpace: "nowrap" }}>Về danh sách</a>
        <a href="/hoa-don/moi" onClick={go} style={{ fontSize: 13, fontWeight: 600, color: "var(--k-fg)", textDecoration: "underline", textUnderlineOffset: 3, whiteSpace: "nowrap" }}>Tạo hoá đơn khác</a>
      </div>
    } />
  );
}
```

Nguồn: [NN/g — Designing Empty States in Complex Applications](https://www.nngroup.com/articles/empty-state-interface-design/) · [NN/g — User Control and Freedom (Usability Heuristic #3)](https://www.nngroup.com/articles/user-control-and-freedom/)
