---
id: scroll-progress-bar
name: Scroll progress bar
name_vi: Thanh tiến độ đọc
category: scroll
purpose: [status, orientation]
components: [page, navigation, badge]
platforms: [web-desktop, web-mobile]
intensity: subtle
cost: low
a11y_risk: low
systems:
  saas: { fit: restrained, note: "Chỉ cho trang tài liệu, changelog, điều khoản dài. Không đặt trên dashboard hay bảng (thanh cuộn native đã đủ)." }
  marketing: { fit: recommended, note: "Blog, case study, bài dài: cho biết còn bao nhiêu để đọc. Mảnh 2–3px, màu accent, không trang trí thêm." }
  ecommerce: { fit: avoid, note: "Trang danh mục và chi tiết sản phẩm không phải nội dung đọc tuyến tính; thanh tiến độ không trả lời câu hỏi nào của người mua." }
  fintech: { fit: restrained, note: "Hợp cho điều khoản, hợp đồng cần đọc hết trước khi đồng ý. Không thay cho việc ghi nhận đã đọc ở phía server." }
params:
  duration: "Không có duration: gắn scrollYProgress; spring.snappy (~200ms) chỉ để làm mượt nấc lăn chuột"
  easing: "spring.snappy qua useSpring (bounce 0). Reduced motion: giá trị thô"
  other: "scaleX 0→1, transformOrigin trái, cao 2–3px, nằm ngoài vùng cuộn"
reduced_motion: "Giữ thanh (là chỉ báo trạng thái, không gây khó chịu tiền đình) nhưng bỏ spring, dùng giá trị cuộn thô."
interaction: scroll
related: [progress-indicator, header-shrink, sticky-scrollytelling]
status: approved
review_note: ""
sources:
  - { title: "Motion — useScroll", url: "https://motion.dev/docs/react-use-scroll" }
  - { title: "Motion — Scroll animations", url: "https://motion.dev/docs/react-scroll-animations" }
  - { title: "NN/g — The Role of Animation and Motion in UX", url: "https://www.nngroup.com/articles/animation-purpose-ux/" }
---

## Là gì
Một vạch mảnh ở mép trên dài dần theo vị trí cuộn: 0% ở đầu bài, 100% khi đọc hết.

## So với bản thuần
**Bản thuần:** Chỉ có thanh cuộn native. Trên macOS và mobile nó tự ẩn khi không cuộn; trong container lồng nhau nó nhỏ và lệch về mép. Người đọc khó biết bài còn dài bao nhiêu.

**Có hiệu ứng:** Vạch accent luôn hiện ở mép trên, dài theo tiến độ đọc. Nhìn lướt là biết "đã đọc khoảng 60%".

**Tại sao khác:**
- *Hiển thị trạng thái hệ thống:* người dùng dễ kiên nhẫn hơn khi thấy điểm kết thúc. Bài dài mà không biết còn bao xa tạo cảm giác "đọc mãi không hết".
- *Phản hồi tức thì, nhân quả 1:1:* vạch dịch đúng lúc tay cuộn, không có độ trễ cảm nhận, nên não coi đó là chỉ báo tin cậy chứ không phải trang trí.
- *Spring mượt nấc lăn:* con lăn chuột cuộn theo bậc 50–100px; không làm mượt thì vạch nhảy cóc. Spring snappy (không nảy) che bậc mà không gây trễ thấy được.

**Khi bản thuần tốt hơn:** Trang ngắn (dưới ~2 màn hình), trang không đọc tuyến tính (danh mục, dashboard, kết quả tìm kiếm), hoặc trang có infinite scroll: tổng chiều dài đổi liên tục nên vạch nhảy lùi, nói sai sự thật.

## Khi dùng / khi tránh
- **Dùng:** bài viết dài, tài liệu, điều khoản, hướng dẫn nhiều phần.
- **Tránh:** infinite scroll; trang ngắn; đặt vạch dày (≥6px) hoặc nhiều màu như progress bar của tác vụ tải (gây hiểu nhầm là đang tải).

## Thông số
- Cao 2–3px, `scaleX` + `transformOrigin: 0% 50%`. Không animate `width`.
- `useSpring(scrollYProgress, spring.snappy)`; không dùng spring có bounce (vạch vượt quá 100% rồi lùi lại).
- Đặt vạch ngoài phần tử cuộn (sibling, `position: absolute/fixed`), nếu không nó cuộn mất cùng nội dung.
- `aria-hidden`: đây là chỉ báo thị giác bổ sung; screen reader đã có vị trí đọc riêng.

## Lỗi thường gặp
- Tính tiến độ theo cả footer/bình luận: tới cuối bài vạch mới 70%. Dùng `target` là phần thân bài với `offset`.
- Spring quá mềm: vạch trễ rõ sau tay cuộn, cảm giác lỏng lẻo.
- Đặt vạch dưới header sticky nhưng z-index thấp hơn: vạch bị che khi header đổ bóng.

## Ghi chú nền tảng
- **Web:** CSS `animation-timeline: scroll()` làm được hoàn toàn bằng CSS, chạy trên compositor; dùng Motion khi cần container riêng hoặc làm mượt.
- **Web mobile:** thanh địa chỉ co giãn làm thay đổi chiều cao viewport; với cuộn window, đo lại khi resize.
- **Native app:** hiếm dùng; reader app thường hiện "còn 4 phút" bằng chữ, rõ hơn vạch.
