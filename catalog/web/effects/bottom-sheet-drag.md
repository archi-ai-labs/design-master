---
id: bottom-sheet-drag
name: Bottom sheet drag
name_vi: Bottom sheet kéo để đóng
category: overlay
purpose: [continuity, orientation, feedback]
components: [sheet, modal]
platforms: [web-mobile, ios, android]
intensity: moderate
cost: low
a11y_risk: low
systems:
  saas: { fit: restrained, note: "Chỉ ở bản mobile của app (bộ lọc, hành động nhanh). Trên desktop dùng modal hoặc popover; sheet kéo bằng chuột là ngược thói quen." }
  marketing: { fit: restrained, note: "Ít khi cần. Hợp cho chọn ngôn ngữ/chia sẻ trên mobile; không dùng để chứa form đăng ký dài." }
  ecommerce: { fit: recommended, note: "Mẫu chuẩn trên mobile: chọn size, giỏ hàng nhanh, chọn phương thức giao. Ngón cái với tới, vuốt xuống là đóng." }
  fintech: { fit: recommended, note: "Hợp cho chọn tài khoản nguồn, phương thức. Bước xác nhận chuyển tiền thì KHÔNG cho vuốt đóng nhầm: tắt drag hoặc hỏi lại." }
params:
  duration: "Vào/ra spring.smooth (visualDuration 350ms, bounce 0.1). Backdrop vào dur.md (240ms), ra dur.sm (150ms)"
  easing: "spring.smooth cho sheet (bị kéo, bị ngắt); backdrop ease.standard vào, ease.exit ra"
  other: "drag='y', dragConstraints top 0 bottom 0, dragElastic top 0.05 / bottom 1. Đóng khi offset.y > 56px (~1/3 chiều cao) HOẶC velocity.y > 500px/s; dưới ngưỡng spring về 0"
reduced_motion: "Giữ kéo theo tay (người dùng tự điều khiển, WCAG 2.3.3 không cấm). Thay spring vào/ra bằng fade opacity dur.sm, hoặc MotionConfig reducedMotion='user'."
interaction: drag
related: [modal-scale-fade, drawer-slide, swipe-actions, pull-to-refresh, gesture-has-alternative]
status: approved
review_note: ""
sources:
  - { title: "NN/g — Bottom Sheets: Definition and UX Guidelines", url: "https://www.nngroup.com/articles/bottom-sheet/" }
  - { title: "Apple HIG — Sheets", url: "https://developer.apple.com/design/human-interface-guidelines/sheets" }
  - { title: "Motion — Drag", url: "https://motion.dev/docs/react-drag" }
---

## Là gì
Tấm panel trượt lên từ đáy màn hình. Có thể đóng bằng nút, chạm nền tối, hoặc kéo xuống. Kéo đủ xa hoặc vuốt đủ nhanh thì sheet trôi xuống đóng; kéo ít thì sheet bật về chỗ cũ.

## So với bản thuần
**Bản thuần:** Sheet bật ra trong 1 frame, đóng chỉ bằng nút "Đóng" hoặc chạm nền. Ngón tay kéo vào sheet không có tác dụng gì.

**Có hiệu ứng:** Sheet trồi lên từ đáy, bám theo ngón tay 1:1 khi kéo xuống. Thả nhanh là nó trôi tiếp theo đà; thả chậm, chưa đủ xa thì nó lò xo về.

**Tại sao khác:**
- *Thao tác trực tiếp:* vật đi theo tay không trễ là phản hồi mạnh nhất có thể. Người dùng không cần tìm nút "Đóng" ở góc khó với.
- *Trọng lượng/vật lý:* đóng theo *vận tốc* chứ không chỉ khoảng cách, nên một cú vuốt ngắn mà nhanh cũng đóng được. Đây là kỳ vọng hình thành từ hệ điều hành mobile. Exit dùng spring nên tiếp tục đúng vận tốc ngón tay, không bị "giật phanh" rồi chạy lại.
- *Định hướng:* sheet đến từ đáy, nằm đè lên trang và đi về đáy. Người dùng hiểu trang phía sau vẫn còn và không mất ngữ cảnh.
- *Có thể huỷ:* kéo dở rồi đổi ý thì thả ra, sheet về chỗ cũ. Ngưỡng 1/3 chiều cao tránh đóng nhầm khi chỉ chạm cuộn.

**Khi bản thuần tốt hơn:** Desktop có chuột: kéo panel là thao tác lạ, nút đóng + Esc nhanh hơn. Sheet chứa form đã nhập dở hoặc bước xác nhận tiền: vuốt nhầm làm mất dữ liệu, nên tắt kéo để đóng.

## Khi dùng / khi tránh
- **Dùng:** lựa chọn ngắn trên mobile (size, phương thức thanh toán, bộ lọc), hành động phụ của một mục.
- **Tránh:** nội dung cuộn dài bên trong sheet mà không xử lý xung đột cuộn/kéo; nội dung chính của luồng (nên là trang riêng); desktop.

## Thông số
- `drag="y"`, `dragConstraints={{ top: 0, bottom: 0 }}`, `dragElastic={{ top: 0.05, bottom: 1 }}`: không kéo lên được, kéo xuống bám tay.
- Ngưỡng đóng: offset > ~1/3 chiều cao (56px với sheet 168px) **hoặc** velocity > 500px/s. Đặt tên hằng số, không rải số.
- Dưới ngưỡng: `animate(y, 0, spring.smooth)`. Vào/ra: `spring.smooth`; backdrop chỉ fade opacity.
- Tuỳ chọn: liên kết opacity backdrop với `y` bằng `useTransform` để nền sáng dần khi kéo.

## Lỗi thường gặp
- Chỉ xét offset, bỏ velocity → vuốt nhanh mà sheet bật ngược lại, cảm giác "không nghe lời".
- Exit bằng tween cố định thay vì spring → khi thả tay đang nhanh, sheet chững lại rồi mới chạy.
- Sheet có nội dung cuộn: kéo xuống luôn đóng sheet thay vì cuộn lên. Chỉ cho kéo-đóng khi nội dung đang ở đỉnh, hoặc chỉ kéo từ tay nắm (`useDragControls`).
- Dùng mép dưới sát 0: spring nảy nhẹ làm lộ khe ở đáy. Cho sheet dư xuống dưới vài px.

## Ghi chú nền tảng
- **iOS:** `UISheetPresentationController` có sẵn detents (medium/large) và kéo-đóng; dùng native thay vì tự làm.
- **Android:** Material `BottomSheetDialog`/`ModalBottomSheet` (Compose) có hành vi tương tự.
- **Web mobile:** cẩn thận vùng vuốt về của trình duyệt và thanh địa chỉ co giãn; đặt `touch-action` phù hợp trên tay nắm.
