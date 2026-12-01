---
id: list-stagger-reveal
name: List stagger reveal
name_vi: Danh sách hiện lần lượt
category: layout
purpose: [hierarchy, continuity, delight]
components: [list, card]
platforms: [web-desktop, web-mobile, ios, android]
intensity: subtle
cost: low
a11y_risk: low
systems:
  saas: { fit: restrained, note: "Chỉ lần tải đầu của một màn hình, tối đa ~6 dòng đầu, staggerStep.tight. Không chạy lại khi phân trang, lọc, sắp xếp hay polling." }
  marketing: { fit: recommended, note: "Lưới tính năng, logo khách hàng, bảng giá. staggerStep.normal–loose, tổng ≤ 300ms; kết hợp scroll-reveal cho section dưới fold." }
  ecommerce: { fit: restrained, note: "Lần đầu mở danh mục/giỏ hàng thì được. Lưới sản phẩm cuộn vô hạn thì KHÔNG: người dùng quét nhanh, mỗi trang mới phải có ngay." }
  fintech: { fit: avoid, note: "Danh sách giao dịch, số dư là dữ liệu cần đọc ngay và đối chiếu. Hiện lần lượt tạo cảm giác số liệu chưa tải xong, làm giảm tin cậy." }
params:
  duration: "Mỗi dòng dur.md (240ms); stagger staggerStep.normal (50ms). 4 dòng: tổng ~390ms"
  easing: "ease.enter"
  other: "y 8px (distance.sm) + opacity; delayChildren: stagger(...) ở cha; tổng stagger ≤ 300ms → danh sách dài chỉ stagger N dòng đầu"
reduced_motion: "Bỏ y, giữ fade; hoặc hiện cả danh sách cùng lúc không stagger."
interaction: auto
related: [scroll-reveal, content-fade-in, skeleton-shimmer, list-add-remove]
status: approved
review_note: ""
sources:
  - { title: "Motion — stagger", url: "https://motion.dev/docs/stagger" }
  - { title: "Carbon — Motion choreography", url: "https://carbondesignsystem.com/elements/motion/choreography/" }
  - { title: "NN/g — Executing UX Animations: Duration and Motion Characteristics", url: "https://www.nngroup.com/articles/animation-duration/" }
---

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
