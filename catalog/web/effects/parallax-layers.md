---
id: parallax-layers
name: Parallax layers
name_vi: Các lớp trôi lệch tốc độ khi cuộn
category: scroll
purpose: [delight, hierarchy]
components: [hero, image]
platforms: [web-desktop, web-mobile]
intensity: expressive
cost: medium
a11y_risk: high
systems:
  saas: { fit: avoid, note: "Không có giá trị tác vụ. Trong app làm việc, nội dung trôi lệch so với tay cuộn chỉ là nhiễu và tốn GPU." }
  marketing: { fit: restrained, note: "Một hero, tối đa 2–3 lớp, chênh tốc độ ≤50%. Bắt buộc tắt khi reduced motion. Không áp cho mọi section." }
  ecommerce: { fit: avoid, note: "Người mua cuộn nhanh để quét sản phẩm; lớp trôi lệch làm ảnh sản phẩm khó nhìn và nặng trên điện thoại tầm trung." }
  fintech: { fit: avoid, note: "Cảm giác kém chắc chắn, và người dùng có rối loạn tiền đình không nên bị buộc chịu nó trong app quản lý tiền." }
params:
  duration: "Không có duration: gắn trực tiếp vào scrollY (scroll-linked), 0 độ trễ"
  easing: "Tuyến tính theo vị trí cuộn (useTransform); không spring để không trễ sau tay cuộn"
  other: "Lớp xa +45% quãng cuộn, lớp giữa +20%, lớp chữ -10%. Chỉ transform y"
reduced_motion: "BẮT BUỘC: mọi lớp về [0,0], hero cuộn như một ảnh phẳng."
interaction: scroll
related: [scroll-reveal, sticky-scrollytelling, header-shrink, motion-has-purpose-and-respects-reduced]
status: approved
review_note: ""
sources:
  - { title: "NN/g — What Parallax Lacks", url: "https://www.nngroup.com/articles/parallax-usability/" }
  - { title: "NN/g — Scrolljacking 101", url: "https://www.nngroup.com/articles/scrolljacking-101/" }
  - { title: "WCAG 2.3.3 — Animation from Interactions", url: "https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html" }
---

## Là gì
Hero gồm nhiều lớp (nền, hình giữa, chữ). Khi cuộn, các lớp dịch với tốc độ khác nhau: lớp xa trôi chậm, lớp gần trôi nhanh, tạo ảo giác chiều sâu.

## So với bản thuần
**Bản thuần:** Hero là một mặt phẳng: cuộn 100px thì mọi thứ trong hero lên đúng 100px, như một tấm ảnh trong trang tài liệu.

**Có hiệu ứng:** Cuộn 100px, khối tròn phía sau chỉ lên ~55px, "đồi" lên ~80px, chữ lên ~110px. Các lớp tách nhau, hero có chiều sâu như cửa sổ nhìn ra phong cảnh.

**Tại sao khác:**
- *Thị sai chuyển động (motion parallax):* não dùng chênh lệch tốc độ để suy ra khoảng cách, như cảnh vật ngoài cửa sổ tàu. Đây là tín hiệu chiều sâu mạnh, nên hero trông "có không gian" mà không cần 3D.
- *Phân cấp:* lớp chữ chạy khác nền nên tách khỏi nền, đọc nổi lên trên.
- *Cái giá — xung đột cảm giác:* tay cuộn một lượng nhưng mắt thấy nhiều lượng chuyển động khác nhau. Với người có rối loạn tiền đình, xung đột thị giác–cơ thể này gây chóng mặt, buồn nôn, đúng loại WCAG 2.3.3 cảnh báo.
- *Rủi ro scrolljacking:* NN/g ghi nhận parallax và các hiệu ứng chiếm quyền cuộn làm người dùng mất cảm giác kiểm soát, khó đoán còn bao nhiêu nội dung, và thường làm nội dung khó đọc. Bản này không chặn cuộn (cuộn native vẫn 1:1) nhưng vẫn kế thừa phần lớn rủi ro thị giác.

**Khi bản thuần tốt hơn:** Gần như mọi nơi ngoài một hero marketing có chủ đích: app làm việc, trang sản phẩm, nội dung dài, và luôn luôn khi người dùng bật reduced motion. NN/g kết luận lợi ích thẩm mỹ hiếm khi bù được chi phí khả dụng.

## Khi dùng / khi tránh
- **Dùng:** một hero hoặc một section kể chuyện trên landing/portfolio, khi chiều sâu là một phần thông điệp thương hiệu.
- **Tránh:** chữ dài đặt trên lớp đang trôi; nhiều hơn 3 lớp; parallax ngang; đặt trên mobile không kiểm thử thiết bị tầm trung; bất kỳ màn nào trong app SaaS/fintech.

## Thông số
- Chênh tốc độ lớp xa 20–50% quãng cuộn. Trên 50% bắt đầu "trượt" khỏi trang, dễ gây khó chịu.
- Chỉ `y` (transform). Không animate `background-position`, `top`, không dùng `background-attachment: fixed` (repaint, iOS không hỗ trợ).
- `useScroll({ container: ref })` trong container riêng; ở trang thật dùng `target` + `offset` cho section hero.
- Không bọc bằng `useSpring`: lớp trễ sau tay cuộn làm cảm giác "dính", còn khó chịu hơn.

## Lỗi thường gặp
- Quên reduced motion: lỗi a11y nghiêm trọng nhất của hiệu ứng này. Lint bắt buộc `useReducedMotion`, nhưng phải thật sự đổi giá trị về `[0, 0]`.
- Lớp xa trôi khỏi khung để lộ khoảng trống ở đáy hero: lớp cần cao hơn khung đúng bằng quãng dịch.
- Áp parallax cho ảnh sản phẩm/nội dung: cắt mất phần ảnh, người dùng không thấy hết.
- Chạy useTransform cho hàng chục phần tử: tốn main thread khi cuộn. Giới hạn 2–3 lớp.

## Ghi chú nền tảng
- **Web mobile:** cuộn quán tính nhanh làm lớp trôi giật nếu frame rớt; thử trên Android tầm trung. Nhiều đội chọn tắt hẳn parallax dưới 768px.
- **Web:** CSS scroll-driven animations (`animation-timeline: scroll()`) chạy trên compositor, mượt hơn JS; vẫn phải có `@media (prefers-reduced-motion)`.
- **Native app:** hầu như không dùng ngoài header ảnh co giãn (stretchy header).
