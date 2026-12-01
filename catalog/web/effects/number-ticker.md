---
id: number-ticker
name: Number ticker
name_vi: Số chạy tới giá trị mới
category: data
purpose: [comprehension, attention]
components: [chart, card]
platforms: [web-desktop, web-mobile, ios, android]
intensity: moderate
cost: low
a11y_risk: low
systems:
  saas: { fit: restrained, note: "KPI card lớn trên dashboard khi số liệu cập nhật. Không dùng trong ô bảng: 50 ô cùng đếm là hỗn loạn." }
  marketing: { fit: recommended, note: "Khối số liệu (10.000+ khách hàng, 99,9% uptime) khi cuộn tới. Chạy 1 lần." }
  ecommerce: { fit: restrained, note: "Điểm thưởng vừa cộng, số người đang xem. Không cho giá và tổng tiền giỏ hàng: người dùng phải đọc được ngay." }
  fintech: { fit: avoid, note: "Số dư, số tiền giao dịch, giá: số trung gian là số SAI. Chụp màn hình giữa chừng, đọc nhầm, nghi ngờ hệ thống. Hiện ngay giá trị cuối." }
params:
  duration: "dur.xl (700ms) cho thay đổi lớn; dur.lg (400ms) nếu cập nhật thường xuyên"
  easing: "ease.enter (nhanh đầu, chậm cuối để đọc được chữ số cuối). Tween, không spring có bounce"
  other: "font-variant-numeric: tabular-nums; làm tròn ở bước format; giá trị cuối cho screen reader qua aria-live"
reduced_motion: "mv.jump(target): nhảy thẳng tới giá trị cuối, không đếm."
interaction: tap
related: [bar-morph-update, chart-draw-in, row-highlight-flash, numbers-right-aligned, vi-number-date-format]
status: approved
review_note: ""
sources:
  - { title: "Motion — useTransform", url: "https://motion.dev/docs/react-use-transform" }
  - { title: "Motion — animate()", url: "https://motion.dev/docs/animate" }
  - { title: "MDN — font-variant-numeric", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/font-variant-numeric" }
---

## Là gì
Khi một con số đổi, nó không nhảy thẳng tới giá trị mới mà "chạy" qua các giá trị trung gian trong ~700ms, nhanh lúc đầu và chậm dần khi gần tới đích.

## So với bản thuần
**Bản thuần:** 12.450.000 ₫ đổi thành 15.980.000 ₫ trong 1 frame. Nếu người dùng không nhớ số cũ, họ không biết số tăng hay giảm, nhiều hay ít.

**Có hiệu ứng:** Số chạy lên từ 12,4 triệu tới 15,9 triệu. Chiều chạy cho biết tăng/giảm, tốc độ chạy cho cảm giác về độ lớn của thay đổi.

**Tại sao khác:**
- *Liên tục thay cho thay thế:* não theo dõi một con số đang chuyển dễ hơn so sánh hai con số tĩnh trong trí nhớ ngắn hạn. Thay đổi được "thấy", không phải "suy ra".
- *Change blindness:* chuỗi chữ số mới cùng độ dài trông gần giống chuỗi cũ. Chuyển động trên các chữ số báo rằng có gì đó vừa đổi.
- *Chậm dần ở cuối:* các chữ số hàng cao ổn định trước, hàng thấp chạy sau cùng. Mắt đọc được giá trị cuối ngay khi nó dừng.
- *Rủi ro:* trong 700ms đó, màn hình hiển thị các số **không có thật**. Với số mang nghĩa tiền tệ, đó là thông tin sai được hiển thị, dù ngắn.

**Khi bản thuần tốt hơn:** Mọi con số người dùng cần đọc chính xác ngay: số dư, số tiền chuyển, giá, tổng thanh toán, số liệu trong bảng. Cũng tốt hơn khi số cập nhật nhiều lần mỗi giây (số sẽ không bao giờ dừng). Fintech: để số đứng yên, dùng row-highlight-flash hoặc mũi tên ▲▼ để báo thay đổi.

## Khi dùng / khi tránh
- **Dùng:** KPI lớn trên dashboard, số liệu marketing, điểm thưởng/streak, bộ đếm mang tính trình diễn.
- **Tránh:** số tiền giao dịch, giá, ô bảng, số mà người dùng có thể chụp màn hình làm bằng chứng, số thay đổi liên tục.

## Thông số
- `useMotionValue` + `animate(mv, target, { duration: dur.xl, ease: ease.enter })` + `useTransform` để format. Hoặc `useSpring` với `bounce: 0`.
- `tokens.ts` ghi `dur.xl` không dùng cho UI lặp lại. Vì vậy `dur.xl` chỉ cho lần đếm khi tải hoặc thay đổi lớn hiếm gặp. Số cập nhật thường xuyên (polling, realtime, mỗi lần người dùng lọc) dùng `dur.lg` hoặc ngắn hơn.
- **Không dùng spring có bounce:** vượt đích = hiện con số lớn hơn thực tế rồi tụt lại.
- `font-variant-numeric: tabular-nums`: mọi chữ số cùng bề rộng, số không rung ngang khi đếm.
- Làm tròn trong hàm format (`Math.round`), không hiện phần lẻ trung gian.
- Phần tử số đang chạy `aria-hidden`; giá trị cuối nằm trong vùng `aria-live="polite"` riêng.

## Lỗi thường gặp
- `setState` mỗi frame để render số: re-render cả cây 60 lần/giây. Dùng motion value render trực tiếp.
- Font không tabular: chữ số "1" hẹp hơn "8", con số co giãn liên tục.
- Đếm từ 0 mỗi lần cập nhật: người dùng thấy doanh thu "rơi về 0" rồi lên lại.
- Đếm theo đơn vị format khác giá trị cuối (12.450.000 vs 12,45 tr): nhảy định dạng ở frame cuối.

## Ghi chú nền tảng
- **iOS:** SwiftUI có `.contentTransition(.numericText())` cho hiệu ứng tương tự, chuẩn hệ thống.
- **Android:** Compose `animateIntAsState` + `AnimatedContent`; vẫn cần font tabular.
- **Web:** `Intl.NumberFormat` theo locale (vi-VN dùng dấu chấm hàng nghìn).
