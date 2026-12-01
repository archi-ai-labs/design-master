---
id: svg-path-draw
name: SVG path draw
name_vi: Vẽ nét minh hoạ SVG
category: brand
purpose: [delight, hierarchy]
components: [hero, image]
platforms: [web-desktop, web-mobile, ios, android]
intensity: expressive
cost: low
a11y_risk: low
systems:
  saas: { fit: restrained, note: "Chỉ minh hoạ empty state hoặc màn hình hoàn tất onboarding, 1 lần. Không cho icon trong UI làm việc." }
  marketing: { fit: recommended, note: "Logo, minh hoạ hero, sơ đồ kể chuyện khi cuộn tới. Có giá trị khi nét vẽ là một phần ngôn ngữ thương hiệu (line-art)." }
  ecommerce: { fit: restrained, note: "Minh hoạ trang chiến dịch, hoặc dấu ✓ đặt hàng thành công. Không cho lưới sản phẩm." }
  fintech: { fit: restrained, note: "Dấu ✓ thanh toán thành công tự vẽ trong ≤dur.md là hợp lý. Minh hoạ trang trí trong app thì tránh." }
params:
  duration: "Nét chính dur.xl (700ms), nét phụ dur.md-dur.lg; tổng chuỗi ~1.5s, chỉ cho hero chạy 1 lần. Dấu ✓ trong UI: dur.md"
  easing: "ease.standard (nét đi đều tốc độ, như tay vẽ)"
  other: "pathLength 0 → 1 lần lượt từng nét; phần tô (fill) fade sau khi nét khép; chữ không chờ hình"
reduced_motion: "Không vẽ nét: cả hình fade opacity dur.md."
interaction: auto
related: [chart-draw-in, kinetic-text-split, celebration-confetti, copy-confirm, illustration-plays-once]
status: approved
review_note: ""
sources:
  - { title: "Motion — SVG animation (pathLength)", url: "https://motion.dev/docs/react-svg-animation" }
  - { title: "MDN — stroke-dashoffset", url: "https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/stroke-dashoffset" }
  - { title: "NN/g — The Role of Animation and Motion in UX", url: "https://www.nngroup.com/articles/animation-usability/" }
---

## Là gì
Các nét của một hình SVG (logo, minh hoạ, dấu ✓) lần lượt hiện ra như được vẽ bằng tay, rồi phần màu tô xuất hiện sau cùng.

## So với bản thuần
**Bản thuần:** Logo/minh hoạ hiện nguyên vẹn ngay. Rõ ràng, nhưng là một hình tĩnh như mọi hình khác.

**Có hiệu ứng:** Chân trời, rồi dãy núi, rồi mặt trời lần lượt được vẽ ra trong ~1.5s. Người xem thấy hình được "tạo ra", chú ý tới cấu trúc của nó.

**Tại sao khác:**
- *Thứ tự xây dựng:* vẽ từng nét dẫn mắt theo thứ tự tác giả chọn (nền → chủ thể → điểm nhấn), giống người vẽ phác trên giấy. Hình được đọc theo cấu trúc, không chỉ theo tổng thể.
- *Dấu vết bàn tay:* nét chạy đều tốc độ gợi cảm giác thủ công. Hợp với thương hiệu có ngôn ngữ line-art.
- *Dấu ✓ thành công:* một nét tự vẽ ngắn (≤240ms) xác nhận hoàn thành rõ hơn icon xuất hiện tức thì, vì người dùng thấy nó "xảy ra".
- *Chi phí:* minh hoạ chưa hoàn chỉnh trong 1-1.5s. Nếu hình mang thông tin (sơ đồ), người dùng phải chờ.

**Khi bản thuần tốt hơn:** Icon trong UI (mọi icon tự vẽ = cả giao diện chờ), minh hoạ xuất hiện lặp lại mỗi lần vào trang, logo trên header mỗi lần chuyển trang, và hình có nét tô (fill) là chủ đạo: vẽ viền một hình khối đặc trông lạ.

## Khi dùng / khi tránh
- **Dùng:** logo/minh hoạ hero 1 lần, sơ đồ khi cuộn tới, empty state, dấu ✓ thành công.
- **Tránh:** icon hệ thống; hình nhiều chục path vẽ cùng lúc; chạy lại mỗi lần re-render; bắt nội dung chữ chờ hình vẽ xong.

## Thông số
- `motion.path` / `motion.circle` với `pathLength` 0 → 1. Motion tự đặt `stroke-dasharray`, không cần đo `getTotalLength()`.
- Nét dài lâu hơn nét ngắn (cùng tốc độ vẽ). Nét sau bắt đầu khi nét trước gần xong (cộng dồn delay).
- Tổng chuỗi ≤1.5s cho hero; ≤dur.md cho dấu ✓ trong UI.
- Chữ đi kèm hiện ngay hoặc gần như ngay: thông tin không bị khoá sau trang trí.
- `role="img"` + `aria-label` trên `svg`.

## Lỗi thường gặp
- Path có `fill` đang hiện trong lúc vẽ viền: khối màu xuất hiện trước, nét vẽ vô nghĩa. Tách fill ra lớp riêng, fade sau.
- Path xuất từ Figma/Illustrator là outline (2 đường biên của 1 nét): vẽ ra 2 đường song song. Cần path dạng stroke.
- Hướng path ngược (vẽ từ phải sang trái) do thứ tự điểm khi xuất file.
- `strokeLinecap` mặc định butt: đầu nét cụt, trông máy móc. Dùng round.

## Ghi chú nền tảng
- **iOS:** SwiftUI `trim(from:to:)` trên Shape cho cùng hiệu ứng; dấu ✓ kết hợp haptic `.success`.
- **Android:** `AnimatedVectorDrawable` với `trimPathEnd`, hoặc Compose `PathMeasure`.
- **Web:** Lottie là lựa chọn khi minh hoạ phức tạp, nhưng thêm ~50KB runtime; vài path thì Motion là đủ.
