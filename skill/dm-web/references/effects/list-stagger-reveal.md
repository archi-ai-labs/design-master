<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# list-stagger-reveal — Danh sách hiện lần lượt (List stagger reveal)
Danh sách & bố cục · subtle · cost low · a11y low

| Hệ thống | Fit | Lý do |
|---|---|---|
| saas | ◐ restrained | Chỉ lần tải đầu của một màn hình, tối đa ~6 dòng đầu, staggerStep.tight. Không chạy lại khi phân trang, lọc, sắp xếp hay polling. |
| marketing | ● recommended | Lưới tính năng, logo khách hàng, bảng giá. staggerStep.normal–loose, tổng ≤ 300ms; kết hợp scroll-reveal cho section dưới fold. |
| ecommerce | ◐ restrained | Lần đầu mở danh mục/giỏ hàng thì được. Lưới sản phẩm cuộn vô hạn thì KHÔNG: người dùng quét nhanh, mỗi trang mới phải có ngay. |
| fintech | ○ avoid | Danh sách giao dịch, số dư là dữ liệu cần đọc ngay và đối chiếu. Hiện lần lượt tạo cảm giác số liệu chưa tải xong, làm giảm tin cậy. |

- **Thông số:** Mỗi dòng dur.md (240ms); stagger staggerStep.normal (50ms). 4 dòng: tổng ~390ms; easing ease.enter; y 8px (distance.sm) + opacity; delayChildren: stagger(...) ở cha; tổng stagger ≤ 300ms → danh sách dài chỉ stagger N dòng đầu
- **Reduced motion:** Bỏ y, giữ fade; hoặc hiện cả danh sách cùng lúc không stagger.
- **Liên quan:** `scroll-reveal`, `content-fade-in`, `skeleton-shimmer`, `list-add-remove`

## Là gì
Khi danh sách xuất hiện, các dòng không hiện cùng lúc mà lần lượt, mỗi dòng trễ hơn dòng trước 30–80ms, mỗi dòng mờ dần vào và trồi lên 8px.

## So với bản thuần
**Bản thuần:** Cả danh sách hiện trong 1 frame. Với danh sách ngắn, mắt nhảy thẳng vào giữa khối và tự chọn chỗ bắt đầu đọc.

**Có hiệu ứng:** Dòng đầu tới trước, các dòng sau nối theo như một làn sóng từ trên xuống, toàn bộ xong trong ~0.4s.

**Tại sao khác:**
- *Dẫn mắt theo thứ tự:* chuyển động thu hút chú ý, và thứ tự xuất hiện trở thành thứ tự nhìn. Người dùng bắt đầu từ dòng đầu thay vì giữa danh sách.
- *Nhóm theo chuyển động chung (common fate):* các dòng chuyển động cùng hướng, cùng nhịp được đọc là một nhóm thuộc về nhau.
- *Đánh đổi cảm nhận tốc độ:* làn sóng tạo cảm giác "mượt", nhưng dòng cuối tới muộn hơn bản thuần ~150ms. Với dữ liệu cần tra cứu, đó là chậm trễ thật, không phải cảm giác.

**Khi bản thuần tốt hơn:** Mọi lần danh sách cập nhật lại (lọc, sắp xếp, phân trang, realtime), danh sách dài, và dữ liệu tài chính. Stagger lặp lại mỗi lần là nhiễu và gây nghi ngờ dữ liệu "chưa ổn định".

## Khi dùng / khi tránh
- **Dùng:** lần đầu vào một màn hình, lưới tính năng/khối nội dung trên landing, menu mở ra với 4–6 mục.
- **Tránh:** danh sách > ~10 dòng (stagger từng dòng = chờ lâu), cập nhật dữ liệu, cuộn vô hạn, bảng số liệu.

## Thông số
- `staggerStep.tight` (30ms) cho SaaS, `normal` (50ms) mặc định, `loose` (80ms) cho marketing.
- Tổng stagger ≤ ~300ms: danh sách dài thì chỉ stagger 6 dòng đầu, các dòng sau hiện cùng dòng thứ 6.
- Mỗi dòng: y `distance.sm` + opacity, dur.md, ease.enter.
- Motion v12+: `transition: { delayChildren: stagger(step) }` ở cha (thay `staggerChildren`).

## Lỗi thường gặp
- Stagger 100ms+ trên 20 dòng: dòng cuối tới sau 2 giây.
- Chạy lại stagger khi đổi filter → cả danh sách "nhảy múa" mỗi lần bấm.
- Kết hợp stagger với skeleton: skeleton biến mất rồi dữ liệu lại hiện từ từ, nhân đôi thời gian chờ cảm nhận.
- Dịch chuyển lớn (32px+) cho từng dòng: trông như các dòng "bay vào", mỏi mắt.

## Ghi chú nền tảng
- **iOS/Android native:** danh sách hệ thống không stagger khi tải; chỉ dùng cho màn hình onboarding hoặc nội dung biên tập.
- **Web:** nội dung SSR sẽ ẩn (opacity 0) tới khi JS chạy; kiểm tra trang khi JS chậm để không bị trống lâu.

## Code (React + Motion — `Animated` là bản dùng; `Plain` để so sánh)
```tsx
import { motion, stagger } from "motion/react";
import { distance, dur, ease, staggerStep } from "../tokens";
import { k, sampleItems, useReduced } from "../demo-kit";

const rowStyle = { display: "flex", justifyContent: "space-between" };

export function Plain() {
  return (
    <div className={k.scroller}>
      <ul className={k.list}>
        {sampleItems.map((it) => (
          <li key={it.id} className={k.card} style={rowStyle}>
            <span>{it.title}</span>
            <span className={k.muted}>{it.meta}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Animated() {
  const reduce = useReduced();
  return (
    <div className={k.scroller}>
      <motion.ul
        className={k.list}
        initial="hidden"
        animate="show"
        // Cha chỉ điều phối nhịp: mỗi dòng trễ 50ms so với dòng trước (4 dòng → tổng trễ 150ms)
        variants={{ hidden: {}, show: { transition: { delayChildren: stagger(staggerStep.normal) } } }}
      >
        {sampleItems.map((it) => (
          <motion.li
            key={it.id}
            className={k.card}
            style={rowStyle}
            // Reduced motion: bỏ dịch chuyển, chỉ fade
            variants={{
              hidden: { opacity: 0, y: reduce ? 0 : distance.sm },
              show: { opacity: 1, y: 0, transition: { duration: dur.md, ease: ease.enter } },
            }}
          >
            <span>{it.title}</span>
            <span className={k.muted}>{it.meta}</span>
          </motion.li>
        ))}
      </motion.ul>
    </div>
  );
}
```

Nguồn: [Motion — stagger](https://motion.dev/docs/stagger) · [Carbon — Motion choreography](https://carbondesignsystem.com/elements/motion/choreography/) · [NN/g — Executing UX Animations: Duration and Motion Characteristics](https://www.nngroup.com/articles/animation-duration/)
