---
id: popover-origin-scale
name: Popover origin scale
name_vi: Popover nở ra từ trigger
category: overlay
purpose: [orientation, continuity]
components: [popover]
platforms: [web-desktop, web-mobile, ios, android]
intensity: subtle
cost: low
a11y_risk: low
systems:
  saas: { fit: recommended, note: "Dropdown, menu hành động, date picker. Có thể rút vào dur.sm/ra dur.xs vì mở hàng trăm lần mỗi ngày." }
  marketing: { fit: recommended, note: "Menu điều hướng, chọn ngôn ngữ. Giữ scale 0.95; mega-menu lớn thì chỉ fade + y nhỏ thay vì scale." }
  ecommerce: { fit: recommended, note: "Sắp xếp, chọn biến thể, mini-cart trên desktop. Trên mobile chuyển thành bottom-sheet-drag." }
  fintech: { fit: recommended, note: "Menu tài khoản, chọn kỳ báo cáo. Không nảy; số liệu trong popover phải đọc được ngay khi nở xong." }
params:
  duration: "Vào dur.md (240ms); ra dur.sm (150ms). SaaS có thể vào dur.sm, ra dur.xs"
  easing: "Vào ease.enter; ra ease.exit"
  other: "scale 0.95 → 1 + opacity; ra scale 0.98. transformOrigin = góc gần trigger (top left / bottom right...), lấy theo placement thực tế sau khi lật/căn"
reduced_motion: "Bỏ scale, giữ fade opacity (MotionConfig reducedMotion='user')."
interaction: tap
related: [modal-scale-fade, tooltip-delay, bottom-sheet-drag, custom-dropdown]
status: approved
review_note: ""
sources:
  - { title: "MDN — transform-origin", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/transform-origin" }
  - { title: "Carbon — Popover usage", url: "https://carbondesignsystem.com/components/popover/usage/" }
  - { title: "Motion — AnimatePresence", url: "https://motion.dev/docs/react-animate-presence" }
---

## Là gì
Popover/dropdown xuất hiện bằng cách phóng nhẹ từ 95% lên 100% kèm fade, với điểm gốc phóng (`transform-origin`) đặt ở góc gần nút đã mở nó. Menu mở xuống từ nút ở góc trên trái thì nở từ góc trên trái; menu mở lên từ nút góc dưới phải thì nở từ góc dưới phải.

## So với bản thuần
**Bản thuần:** Menu bật ra trong 1 frame cạnh nút. Khi có nhiều nút mở menu gần nhau, người dùng phải nhìn lại để biết menu này của nút nào.

**Có hiệu ứng:** Menu "mọc" ra từ đúng chỗ nút trong 240ms. Khi đóng, nó co nhanh về phía đó.

**Tại sao khác:**
- *Nhân quả không gian:* chuyển động có điểm xuất phát trùng với điểm vừa chạm. Não gắn "cái này sinh ra từ cái kia" mà không cần đọc. Scale từ tâm (mặc định) làm menu như hiện ra giữa không trung, mất liên kết với nút.
- *Định hướng khi bị lật:* popover gần mép thường bị lật lên trên hoặc sang trái. Origin đi theo placement thực tế cho người dùng biết menu đã mở về hướng nào.
- *Biên độ nhỏ:* 0.95 là đủ để thấy hướng nở. Scale lớn hơn (từ 0.5) trông như zoom, gây chú ý thừa cho một thành phần dùng liên tục.

**Khi bản thuần tốt hơn:** Menu ngữ cảnh (chuột phải) và autocomplete gõ phím liên tục: danh sách gợi ý đổi mỗi phím bấm, animation mỗi lần là nhiễu. Hiện tức thì hoặc chỉ fade dur.xs.

## Khi dùng / khi tránh
- **Dùng:** dropdown, menu "…", select tuỳ biến, date picker, mini-cart.
- **Tránh:** origin cố định "top" khi thư viện định vị đã lật popover lên trên (nở ngược hướng); popover rất lớn (mega-menu) — scale làm chữ nhoè, chỉ fade + y 4–8px.

## Thông số
- Vào: opacity 0 → 1, scale 0.95 → 1, dur.md, ease.enter. Ra: opacity → 0, scale 0.98, dur.sm, ease.exit.
- `transformOrigin` lấy từ placement thực tế. Floating UI/Radix có biến origin sẵn (vd `--radix-popover-content-transform-origin`).
- Exit cần `AnimatePresence`.

## Lỗi thường gặp
- Để mặc định origin tâm → menu nở từ giữa, không liên quan tới nút.
- Exit bằng cùng thời lượng với enter: đóng menu cảm giác dính.
- Animate `top/left` để "trượt ra" thay vì transform → reflow và giật trên danh sách dài.
- Quên trả focus về trigger khi đóng bằng Esc.

## Ghi chú nền tảng
- **iOS:** popover/menu hệ thống (UIMenu) nở từ điểm chạm với spring; trên iPhone popover thường thành sheet.
- **Android:** Material menu mở bằng scale + fade từ góc neo, đúng như mô tả này.
- **Web:** kết hợp với lib định vị (Floating UI); đọc placement cuối cùng rồi mới đặt origin.
