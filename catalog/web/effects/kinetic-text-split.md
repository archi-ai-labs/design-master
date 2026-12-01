---
id: kinetic-text-split
name: Kinetic text split
name_vi: Chữ tách từ trồi lên
category: brand
purpose: [delight, hierarchy]
components: [hero]
platforms: [web-desktop, web-mobile]
intensity: expressive
cost: low
a11y_risk: medium
systems:
  saas: { fit: avoid, note: "Tiêu đề trang trong app phải đọc được ngay. Chữ trồi lên mỗi lần chuyển trang là chậm và thừa." }
  marketing: { fit: restrained, note: "Một headline hero duy nhất, chạy 1 lần. Không áp cho mọi heading của trang." }
  ecommerce: { fit: restrained, note: "Chỉ tiêu đề trang chiến dịch/lookbook. Tên sản phẩm, giá và heading danh mục phải hiện ngay." }
  fintech: { fit: avoid, note: "Kể cả trang marketing, chữ chuyển động làm thông điệp kém nghiêm túc. Tiêu đề tĩnh + typography tốt hiệu quả hơn." }
params:
  duration: "Mỗi từ dur.lg (400ms); stagger staggerStep.normal (50ms), tổng stagger ≤300ms; câu 7 từ xong sau ~700ms"
  easing: "ease.enter (đi vào, chậm dần khi đáp)"
  other: "Tách theo TỪ, mỗi từ trong mặt nạ overflow:hidden, y 110% → 0; aria-label trên heading, span aria-hidden"
reduced_motion: "Không dịch chuyển: cả câu fade opacity cùng lúc, không stagger."
interaction: auto
related: [text-mask-reveal, list-stagger-reveal, scroll-reveal, svg-path-draw]
status: approved
review_note: ""
sources:
  - { title: "Motion — stagger", url: "https://motion.dev/docs/stagger" }
  - { title: "Motion — Accessibility", url: "https://motion.dev/docs/react-accessibility" }
  - { title: "WCAG 2.2 — Understanding 2.3.3 Animation from Interactions", url: "https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html" }
---

## Là gì
Headline được tách thành từng từ; mỗi từ trồi lên từ dưới một mặt nạ vô hình, lần lượt cách nhau 50ms, tạo nhịp như câu đang được nói ra.

Biến thể của `text-mask-reveal`. Khác ở chỗ: tách theo **từ** để tạo nhịp đọc, còn `text-mask-reveal` tách theo **dòng** và giữ nguyên dòng chữ. Một tiêu đề chỉ dùng một trong hai.

## So với bản thuần
**Bản thuần:** Headline hiện ngay, đầy đủ. Người dùng đọc trong ~1s theo nhịp của mình.

**Có hiệu ứng:** Từng từ trồi lên trái sang phải, câu 7 từ hoàn chỉnh sau ~700ms. Headline trở thành khoảnh khắc mở màn của trang.

**Tại sao khác:**
- *Nhịp đọc áp đặt:* stagger theo thứ tự đọc biến headline thành một câu "được nói", nhấn vào thời điểm trang mở. Đây là giá trị biểu cảm của thương hiệu.
- *Phân cấp:* chuyển động duy nhất trên hero kéo mắt vào headline trước mọi thứ khác.
- *Chi phí:* trong ~700ms, người đọc nhanh phải chờ chữ. Câu dài hơn 8-10 từ thì chờ lâu hơn thời gian đọc.
- *Dấu hiệu "AI slop":* split text animation là hiệu ứng mặc định của rất nhiều template landing. Áp cho mọi heading, nó cho thấy trang được lắp ráp, không được thiết kế.

**Khi bản thuần tốt hơn:** Mọi heading ngoài hero; mọi app; nội dung đọc dài; câu dài; và khi người dùng quay lại trang lần thứ hai (đã biết câu đó, giờ chỉ phải chờ).

## Khi dùng / khi tránh
- **Dùng:** 1 headline hero ngắn (≤8 từ) trên landing/campaign, chạy 1 lần khi tải.
- **Tránh:** tách theo **ký tự** (xem Lỗi thường gặp); áp cho đoạn văn; chạy lại khi cuộn lên xuống; kết hợp với nhiều hiệu ứng chữ khác.

## Thông số
- Tách theo từ. Mỗi từ là `inline-block` trong một mặt nạ `overflow: hidden`, `y: "110%"` → 0.
- dur.lg mỗi từ, stagger staggerStep.normal; tổng stagger ≤300ms. Câu dài: giảm stagger (staggerStep.tight) chứ không để tổng thời gian tăng.
- `aria-label` chứa câu đầy đủ trên heading, các span `aria-hidden`: screen reader đọc 1 câu liền.
- Tiếng Việt: chừa `padding-top` cho mặt nạ (và `margin-top` âm để bù) để không cắt mất dấu chồng (ế, ỗ, ẫ).

## Lỗi thường gặp
- Tách theo ký tự: tiếng Việt có thể dùng dấu tổ hợp (NFD), tách theo code point làm dấu rời khỏi chữ; screen reader đọc từng chữ cái nếu thiếu `aria-label`; line-break sai vì mỗi ký tự là inline-block.
- Mặt nạ `overflow: hidden` với `line-height` chặt: cắt mất dấu và phần dưới chữ g, y.
- Dấu cách nằm trong `inline-block` → bị nuốt, các từ dính nhau. Đặt dấu cách ngoài mặt nạ.
- Nội dung ẩn khi SSR/JS lỗi: headline trống. Kiểm tra trang khi JS tắt.

## Ghi chú nền tảng
- **Web mobile:** giảm khoảng dịch (mặt nạ vẫn giữ) và giữ tổng <700ms; trên mạng chậm chữ đã trễ sẵn.
- **iOS / Android native:** gần như không dùng; chữ native hiện ngay. Nếu cần, chỉ cho màn hình chào mừng 1 lần.
