---
id: bar-morph-update
name: Bar morph update
name_vi: Cột co giãn khi đổi dữ liệu
category: data
purpose: [comprehension, continuity]
components: [chart]
platforms: [web-desktop, web-mobile, ios, android]
intensity: subtle
cost: low
a11y_risk: low
systems:
  saas: { fit: recommended, note: "Đổi khoảng thời gian, segment, so sánh kỳ: cột co giãn tới giá trị mới giúp thấy ngay cột nào tăng/giảm." }
  marketing: { fit: restrained, note: "Ít biểu đồ tương tác trên landing. Dùng khi có toggle so sánh gói/năm." }
  ecommerce: { fit: restrained, note: "Phân bố đánh giá sao, so sánh kích cỡ. Giữ nhanh, không nảy." }
  fintech: { fit: recommended, note: "So sánh chi tiêu theo tháng/danh mục. Bounce 0 bắt buộc: cột vượt đích là hiện số tiền không có thật." }
params:
  duration: "spring.snappy (~200ms, bounce 0)"
  easing: "spring.snappy (bị ngắt khi bấm liên tục, nối mượt từ vận tốc hiện tại)"
  other: "scaleY = value / max, transform-origin đáy (originY: 1); initial={false} để lần đầu không chạy"
reduced_motion: "Giữ: co giãn tại chỗ, ngắn, không dịch chuyển vị trí. Có thể chuyển thẳng nếu muốn tuyệt đối."
interaction: tap
related: [chart-draw-in, number-ticker, tab-indicator-shared, filter-layout-shift, bar-axis-from-zero, chart-direct-labels]
status: approved
review_note: ""
sources:
  - { title: "Motion — Animation (transition, spring)", url: "https://motion.dev/docs/react-animation" }
  - { title: "Carbon — Data visualization", url: "https://carbondesignsystem.com/data-visualization/getting-started/" }
  - { title: "NN/g — Change Blindness in UX: Definition", url: "https://www.nngroup.com/articles/change-blindness-definition/" }
---

## Là gì
Khi bộ dữ liệu của biểu đồ cột đổi (đổi tuần, đổi segment), mỗi cột co hoặc giãn từ chiều cao cũ tới chiều cao mới thay vì bị thay tức thì.

## So với bản thuần
**Bản thuần:** Bấm "Tuần trước" → 7 cột đổi chiều cao trong 1 frame. Người xem thấy một biểu đồ mới, phải đọc lại từ đầu và so sánh trong trí nhớ.

**Có hiệu ứng:** Cột T3 co xuống, T5 vọt lên. Hướng và biên độ chuyển động chính là phần chênh lệch giữa 2 kỳ.

**Tại sao khác:**
- *Liên tục vật thể:* cột được nhìn như cùng một vật đổi kích thước, không phải 7 vật mới. Mắt giữ được "cột thứ 3 là T3" qua lần đổi.
- *Change blindness:* đổi tức thì nhiều cột cùng lúc, não chỉ bắt được 1-2 thay đổi lớn nhất. Chuyển động cho thấy mọi thay đổi, kể cả cột chỉ nhích nhẹ.
- *Spring không bounce:* bấm liên tục giữa 2 kỳ, cột đổi hướng mượt từ vận tốc đang có. Có bounce thì cột vượt đích rồi tụt lại, trong khoảnh khắc đó biểu đồ nói sai.

**Khi bản thuần tốt hơn:** Khi 2 bộ dữ liệu không cùng cấu trúc (khác số cột, khác thứ tự danh mục): morph lúc đó tạo liên kết giả giữa các cột không liên quan, chuyển thẳng hoặc crossfade trung thực hơn. Cũng không cần khi dữ liệu stream liên tục.

## Khi dùng / khi tránh
- **Dùng:** toggle kỳ so sánh, đổi chỉ số trên cùng trục danh mục, sắp xếp lại (kết hợp layout).
- **Tránh:** đổi sang bộ danh mục khác hẳn; dùng bounce; chạy lại từ 0 mỗi lần đổi (đó là draw-in, xoá mất trạng thái trước).

## Thông số
- Animate `scaleY` với `originY: 1` (đáy). Cột luôn cao bằng max, chỉ scale. Không animate `height`.
- spring.snappy: ~200ms, bounce 0. Dataset lớn có thể stagger rất nhỏ (staggerStep.tight) theo thứ tự trục x.
- `initial={false}`: lần render đầu hiện đúng giá trị; draw-in lần đầu là việc của effect khác.
- Nhãn giá trị đặt ngoài phần tử bị scale (nếu không chữ cũng bị kéo dãn).

## Lỗi thường gặp
- Animate `height`: layout reflow mỗi frame, và đẩy nhãn bên dưới nhảy theo.
- Bo góc lớn bị méo khi scaleY nhỏ (góc thành elip). Giữ bo ≤4px, hoặc tách đầu cột thành phần tử riêng.
- Trục y tự co giãn theo max mới trong cùng lúc với cột: mọi cột đổi dù dữ liệu không đổi. Cố định trục hoặc animate trục trước.
- Nhãn số đổi tức thì trong khi cột còn đang chạy: lệch nhau 200ms, chấp nhận được; nếu dùng number-ticker cho nhãn thì cùng thời lượng.

## Ghi chú nền tảng
- **iOS:** Swift Charts tự animate khi dữ liệu đổi trong `withAnimation`; dùng `.snappy` không bounce.
- **Android:** Compose `animateFloatAsState` cho từng cột với `spring(dampingRatio = 1f)`.
- **Web:** nếu dùng thư viện chart, map duration/easing về token, tắt "elastic" mặc định.
