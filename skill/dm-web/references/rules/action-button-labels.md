<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# action-button-labels — Nút có chữ ghi rõ hành động
Ngôn ngữ & chữ · Nội dung & chữ (content design) · nên

> Chữ trên nút gọi tên hành động ("Đăng ngay", "Lưu"), thêm đối tượng khi ngữ cảnh chưa rõ ("Thêm kênh"). Không dùng nhãn không phải hành động như "OK", "Có", "Không", "Đồng ý", "Xong".

- **Liên quan:** `confirm-delete-and-edit`, `icon-first`, `one-primary-action`, `plain-words`, `sentence-case`


## Quy tắc
- Chữ trên nút **gọi tên hành động** sẽ xảy ra khi bấm: "Lưu", "Tạo", "Gửi", "Đăng ngay", "Thử lại".
- **Thêm đối tượng** khi trên màn hình có nhiều thứ có thể bị tác động, hoặc nút đứng xa đối tượng: "Thêm kênh", "Xuất báo cáo", "Lưu bài".
- Không dùng nhãn không phải hành động: "OK", "Có", "Không", "Đồng ý", "Xong".
- Hai lựa chọn đặt cạnh nhau phải đọc riêng từng nút vẫn hiểu: "Chờ lịch" / "Đăng ngay", không phải "Không" / "Có".
- Nút thoát giữ "Huỷ" như các quy tắc khác; quy tắc này áp cho nút làm việc.
- Viết ngắn: 1–3 từ, viết hoa kiểu câu (`sentence-case`).
- Quy tắc áp cho nút **có chữ**. Nút chỉ có icon theo `icon-first`; khi đó `aria-label` cũng ghi động từ + đối tượng ("Xoá Hoá đơn #1042"), không ghi "Nút".

## Vì sao
Người dùng đọc nút trước khi đọc câu hỏi, nên nút phải tự nói nó làm gì. GOV.UK yêu cầu chữ trên nút "mô tả hành động nó thực hiện". NN/g khuyên thay Có/Không bằng các lựa chọn tóm tắt điều sẽ xảy ra, vì "OK" dễ bị bấm theo thói quen mà không đọc.

## Sai và đúng
**Sai:** Thẻ hỏi có nên đăng bài Ra mắt khoá IELTS ngay thay vì chờ lịch 19:30, với hai nút "Không" / "Có". Form nhập tên tài khoản TikTok kết thúc bằng "Huỷ" / "OK".
**Đúng:** Cùng câu hỏi, hai nút là "Chờ lịch" / "Đăng ngay". Form nhập tài khoản TikTok kết thúc bằng "Huỷ" / "Thêm kênh".
**Tại sao khác:** Nhìn lướt qua nút đã biết bấm vào sẽ ra sao, không cần quay lên đọc câu hỏi. Không ai lỡ đăng bài chỉ vì bấm "Có" theo phản xạ.

## Ngoại lệ
- Thông báo chỉ để đọc, không có lựa chọn (ví dụ "Đã lưu nháp"): nút đóng là ✕ có `aria-label="Đóng"`, không cần động từ + đối tượng.
- Nút trong cụm nối tiếp mà ngữ cảnh đã rõ (trình hướng dẫn từng bước): "Tiếp tục" / "Quay lại" được dùng.
- Nút dialog xoá và sửa theo `confirm-delete-and-edit`.

## Cách kiểm
- Che hết chữ trong dialog và form, chỉ để lại nút: đọc từng nút vẫn biết nó làm gì và tác động vào đâu.
- Tìm trong chuỗi giao diện các nhãn "OK", "Có", "Không", "Đồng ý", "Xong": mỗi chỗ phải là ngoại lệ ở trên.
- Kiểm `aria-label` của nút chỉ có icon: là động từ + đối tượng, không phải tên icon.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useId } from "react";
import { k } from "../demo-kit";

const wrap = { padding: 10, display: "grid", gap: 8, alignContent: "start" } as const;
const ink = { background: "var(--k-fg)", padding: "6px 14px" } as const;
const ghost = { padding: "6px 14px" } as const;

function Demo({ later, now, cancel, add }: { later: string; now: string; cancel: string; add: string }) {
  const id = useId();
  return (
    <div style={wrap}>
      <section className={k.card} aria-labelledby={`${id}-q`} style={{ display: "grid", gap: 8 }}>
        <strong id={`${id}-q`} style={{ fontSize: 14 }}>Đăng “Ra mắt khoá IELTS” ngay thay vì chờ lịch 19:30?</strong>
        <div className={k.row}>
          <button type="button" className={k.btnGhost} style={ghost}>{later}</button>
          <button type="button" className={k.btn} style={ink}>{now}</button>
        </div>
      </section>
      <form className={k.card} style={{ display: "grid", gap: 6 }} onSubmit={(e) => e.preventDefault()}>
        <label htmlFor={`${id}-acc`} style={{ fontSize: 13, fontWeight: 600 }}>
          Tên tài khoản TikTok<span aria-hidden="true" style={{ color: "var(--k-warn)", marginLeft: 3 }}>*</span>
        </label>
        <input id={`${id}-acc`} className={k.input} required defaultValue="@beecenter.edu" placeholder="VD: @beecenter.edu" style={{ padding: "6px 10px" }} />
        <div className={k.row}>
          <button type="button" className={k.btnGhost} style={ghost}>{cancel}</button>
          <button type="submit" className={k.btn} style={ink}>{add}</button>
        </div>
      </form>
    </div>
  );
}

/** Sai: "Không / Có", "Huỷ / OK" — phải đọc câu hỏi mới biết nút làm gì. */
export function Wrong() {
  return <Demo later="Không" now="Có" cancel="Huỷ" add="OK" />;
}

/** Đúng: mỗi nút gọi tên hành động (kèm đối tượng khi cần), đọc riêng vẫn hiểu. */
export function Right() {
  return <Demo later="Chờ lịch" now="Đăng ngay" cancel="Huỷ" add="Thêm kênh" />;
}
```

Nguồn: [GOV.UK Design System — Button: writing button text](https://design-system.service.gov.uk/components/button/) · [NN/g — Confirmation Dialogs Can Prevent User Errors](https://www.nngroup.com/articles/confirmation-dialog/)
