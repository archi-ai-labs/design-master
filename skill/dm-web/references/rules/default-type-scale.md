<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# default-type-scale — Thang cỡ chữ mặc định khi dự án chưa có thang riêng
Bố cục, chữ & khoảng cách · Hướng dẫn sử dụng (usage guideline) · nên

> Dự án chưa có thang cỡ chữ riêng thì bắt đầu từ thang mặc định (px). Trang công khai: phụ 13, thường 15, dẫn 16, tiêu đề 19/24/34, hero 48. App đã đăng nhập: phụ 12, thường 13 (điện thoại 14), dẫn 15, tiêu đề 16/20/26. Ô nhập trên điện thoại 16.

Người dùng: “Tôi cảm thấy font chữ đang hơi to”

- **Liên quan:** `limited-type-scale`, `mobile-input-16px`, `spacing-scale`, `readable-line-length`, `headings-in-order`


- **Nằm trong quy tắc gộp:** `design-scales`

## Quy tắc
- DESIGN.md của dự án đã khai thang cỡ chữ: dùng thang đó. Thang dưới đây là điểm bắt đầu cho mọi dự án chưa có thang riêng.
- **Trang công khai** (landing, blog, trang giới thiệu, bảng giá): phụ 13, thường 15, dẫn 16, tiêu đề 19 / 24 / 34, hero 48 px.
- **App đã đăng nhập** (khu thành viên, quản trị, dashboard): phụ 12, thường 13 (điện thoại 14), dẫn 15, tiêu đề 16 / 20 / 26 px.
- Ô nhập trên điện thoại luôn 16 px, ở cả hai loại trang, theo `mobile-input-16px`.
- Khai thành token đặt tên theo vai (`small`, `body`, `lead`, `h3`, `h2`, `h1`, `hero`), không đặt tên theo số; đổi thang chỉ cần đổi một chỗ.
- Mỗi thẻ hay vùng màn hình vẫn dùng tối đa 3 cỡ của thang theo `limited-type-scale`: thang này cho giá trị, phần kia giới hạn số cỡ dùng cùng lúc.
- Viết cỡ chữ bằng `rem` để chữ to lên theo cài đặt cỡ chữ của trình duyệt.

## Vì sao
Không có thang mặc định thì mỗi dự án lại bắt đầu với chữ quá to, và người dùng phải nhắc hạ cỡ nhiều lần mới vừa. Người dùng đã chọn thang này cho mọi dự án sau khi phải hạ cỡ hai lần ở một dự án. App đã đăng nhập là nơi đọc nhiều dòng và so sánh, nên chữ thường 13 cho thấy nhiều thông tin hơn trên một màn; trang công khai đọc từng đoạn nên chữ thường 15.

## Sai và đúng
**Sai:** Mục "Lịch học tuần này" trong khu thành viên dùng tiêu đề 26, tên lớp 17, giờ học 15 px. Chữ to như trang quảng cáo, ba lớp đã tràn khung: lớp thứ ba bị cắt ở mép dưới.
**Đúng:** Cùng mục, cùng ba vai chữ, theo thang của app đã đăng nhập: tiêu đề 20, tên lớp 13, giờ học 12 px. Ba lớp nằm gọn, còn chỗ cho phần tiếp theo.
**Tại sao khác:** Thứ bậc giữ nguyên (tiêu đề, tên lớp, giờ học) nhưng ở cỡ của một công cụ làm việc. Một màn hình chứa nhiều thông tin hơn mà vẫn dễ đọc.

## Ngoại lệ
- Người đọc khó (người lớn tuổi, thị lực kém): nâng chữ thường lên một bậc; ghi vào DESIGN.md.
- DESIGN.md của dự án khai thang khác: thang đó thắng thang mặc định.

## Cách kiểm
- Mở DESIGN.md: đã có thang cỡ chữ thì kiểm theo thang đó; chưa có thì kiểm theo thang mặc định.
- Tìm `font-size` trong code: mọi giá trị là một bậc của thang đúng loại trang (công khai hay app đã đăng nhập).
- Trong app đã đăng nhập, chữ thường là 13 px (14 px ở điện thoại); trên trang công khai là 15 px.
- Mở trên điện thoại, chạm vào từng ô nhập: chữ trong ô 16 px, trang không tự phóng to.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useId } from "react";
import { k } from "../demo-kit";

/** Một mục của app đã đăng nhập. Hai bản cùng nội dung, cùng ba vai chữ; chỉ khác cỡ chữ mỗi vai. */
type Scale = { heading: number; body: number; small: number };
/** Cỡ chữ to quá tay thường gặp khi dự án chưa có thang. */
const OVERSIZED: Scale = { heading: 26, body: 17, small: 15 };
/** Thang mặc định cho app đã đăng nhập: tiêu đề mục 20, thường 13, phụ 12. */
const APP: Scale = { heading: 20, body: 13, small: 12 };

const CLASSES = [
  { name: "Lớp IELTS tối thứ Ba", when: "Thứ Ba, 19:00 · Phòng 2" },
  { name: "Lớp Canva cơ bản", when: "Thứ Năm, 18:30 · Phòng 1" },
  { name: "Lớp thuyết trình", when: "Thứ Bảy, 9:00 · Trực tuyến" },
];

function Schedule({ s }: { s: Scale }) {
  const id = useId();
  return (
    <section aria-labelledby={id} style={{ padding: 16, display: "grid", gap: 10 }}>
      <h2 id={id} style={{ margin: 0, fontSize: s.heading, lineHeight: 1.25 }}>Lịch học tuần này</h2>
      <ul className={k.list}>
        {CLASSES.map((c) => (
          <li key={c.name} className={k.card} style={{ padding: "8px 12px", display: "grid", gap: 2 }}>
            <span style={{ fontSize: s.body, lineHeight: 1.4, fontWeight: 600 }}>{c.name}</span>
            <span style={{ fontSize: s.small, lineHeight: 1.4, color: "var(--k-muted)" }}>{c.when}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Sai: cùng mục nhưng tiêu đề 26, chữ thường 17, chữ phụ 15 px: to như trang quảng cáo, lớp thứ ba tràn khung. */
export function Wrong() {
  return <Schedule s={OVERSIZED} />;
}

/** Đúng: thang mặc định của app đã đăng nhập: tiêu đề 20, thường 13, phụ 12 px. */
export function Right() {
  return <Schedule s={APP} />;
}
```
