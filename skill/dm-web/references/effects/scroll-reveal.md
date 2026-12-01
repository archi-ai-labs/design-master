<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# scroll-reveal — Hiện dần khi cuộn tới (Scroll reveal)
Theo cuộn (scroll-driven) · moderate · cost low · a11y medium

| Hệ thống | Fit | Lý do |
|---|---|---|
| saas | ○ avoid | Trong app làm việc, nội dung phải có sẵn ngay. Bắt người dùng chờ bảng/biểu đồ 'hiện ra' khi cuộn là cản trở. |
| marketing | ● recommended | Hợp lý cho section kể chuyện. Nhưng đây là hiệu ứng bị lạm dụng nhất. Chọn VÀI điểm nhấn, không áp cho mọi block. |
| ecommerce | ◐ restrained | Chỉ cho banner/khối nội dung biên tập. Không áp cho lưới sản phẩm (người dùng cuộn nhanh để quét). |
| fintech | ◐ restrained | Chỉ trên trang marketing của sản phẩm. Không dùng trong app ngân hàng. |

- **Thông số:** dur.lg (400ms). Landing biểu cảm có thể tới dur.xl (700ms) cho hero; easing ease.enter (decelerate); y 16px (distance.md), tối đa 32px; once: true; amount 0.3–0.5
- **Reduced motion:** Bỏ dịch chuyển y, giữ fade opacity, hoặc hiện ngay không animation.
- **Liên quan:** `list-stagger-reveal`, `text-mask-reveal`, `parallax-layers`

## Là gì
Phần tử ẩn (mờ, lệch xuống vài px) cho tới khi cuộn vào khung nhìn, rồi trượt lên và hiện rõ. Chạy một lần.

## So với bản thuần
**Bản thuần:** Mọi section có sẵn. Cuộn tới đâu thấy tới đó, trang tĩnh như tài liệu.

**Có hiệu ứng:** Mỗi section "đến" khi người dùng cuộn tới, tạo nhịp như lật trang. Mắt bị kéo về khối vừa xuất hiện.

**Tại sao khác:**
- *Dẫn nhịp đọc:* chuyển động thu hút chú ý ngoại vi. Khối mới xuất hiện sẽ được nhìn trước, nên trang có thứ tự đọc rõ hơn.
- *Cảm giác "sống":* trang phản hồi hành động cuộn, tạo cảm giác chăm chút. Đây là giá trị thương hiệu, không phải giá trị tác vụ.
- *Chi phí:* nội dung bị trễ vài trăm ms mỗi lần. Với người đọc lướt hoặc quay lại tìm thông tin, đó là ma sát thuần.

**Khi bản thuần tốt hơn:** Hầu hết UI làm việc (SaaS, admin, ngân hàng), trang tài liệu, lưới sản phẩm, và **mọi trang khi mọi khối đều reveal giống nhau**. Lúc đó hiệu ứng thành nhiễu và là dấu hiệu "template AI" dễ nhận ra nhất.

## Khi dùng / khi tránh
- **Dùng:** landing page, case study, portfolio, storytelling. Chỉ ở 3–5 điểm nhấn có chủ đích.
- **Tránh:** nội dung trên màn hình đầu (above the fold) chạy reveal làm chậm LCP cảm nhận; bảng/biểu đồ trong app; reveal lặp lại mỗi lần cuộn lên/xuống (`once: false`).

## Thông số
- Dịch chuyển 8–32px. Lớn hơn trông như "bay vào", gây mỏi.
- `once: true`. `amount` 0.3–0.5 để không chạy khi mới lấp ló mép.
- Nhiều phần tử con → dùng `list-stagger-reveal`, stagger ≤ 50ms, tổng ≤ 300ms.

## Lỗi thường gặp
- Áp `fade-up` cho MỌI khối với cùng thông số → đơn điệu, "AI slop".
- Nội dung ẩn ở SSR/no-JS: nếu JS lỗi, trang trống. Motion render `initial` ở SSR, nên kiểm tra trang khi JS tắt.
- Reveal làm nhảy layout (animate `height`/`margin`) thay vì transform.
- Dịch chuyển theo chiều ngang trên mobile: dễ gây tràn ngang (horizontal overflow).

## Ghi chú nền tảng
- **Web mobile:** giảm khoảng cách (8–16px), vì màn hình nhỏ và cuộn nhanh.
- **Native app:** hiếm khi phù hợp. Nội dung native thường có sẵn; dùng skeleton/content-fade-in khi tải.

## Code (React + Motion — `Animated` là bản dùng; `Plain` để so sánh)
```tsx
import { useRef } from "react";
import { motion } from "motion/react";
import { distance, dur, ease } from "../tokens";
import { k, useReduced } from "../demo-kit";

const sections = ["Tính năng", "Bảo mật", "Tích hợp", "Bảng giá", "Khách hàng"];

export function Plain() {
  return (
    <div className={k.scroller}>
      <p className={k.muted}>↓ Cuộn xuống</p>
      {sections.map((s) => (
        <div key={s} className={k.card} style={{ marginBottom: 72 }}>
          <strong>{s}</strong>
          <p className={k.muted}>Nội dung mô tả ngắn cho section.</p>
        </div>
      ))}
    </div>
  );
}

export function Animated() {
  const root = useRef<HTMLDivElement>(null);
  const reduce = useReduced();
  return (
    <div ref={root} className={k.scroller}>
      <p className={k.muted}>↓ Cuộn xuống</p>
      {sections.map((s) => (
        <motion.div
          key={s}
          className={k.card}
          style={{ marginBottom: 72 }}
          // Reduced motion: chỉ fade, không dịch chuyển
          initial={{ opacity: 0, y: reduce ? 0 : distance.md }}
          whileInView={{ opacity: 1, y: 0 }}
          // once: chỉ chạy lần đầu; amount: chạy khi 40% phần tử đã vào khung
          viewport={{ root, once: true, amount: 0.4 }}
          transition={{ duration: dur.lg, ease: ease.enter }}
        >
          <strong>{s}</strong>
          <p className={k.muted}>Nội dung mô tả ngắn cho section.</p>
        </motion.div>
      ))}
    </div>
  );
}
```

Nguồn: [Motion — Scroll animations (whileInView)](https://motion.dev/docs/react-scroll-animations) · [NN/g — Scrolljacking 101 (và rủi ro hiệu ứng cuộn)](https://www.nngroup.com/articles/scrolljacking-101/) · [WCAG 2.3.3 — Animation from Interactions](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html)
