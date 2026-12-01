---
id: drawer-slide
name: Drawer slide
name_vi: Drawer trượt từ cạnh
category: overlay
purpose: [orientation, continuity]
components: [sheet, navigation]
platforms: [web-desktop, web-mobile, ios, android]
intensity: moderate
cost: low
a11y_risk: medium
systems:
  saas: { fit: recommended, note: "Nav trên mobile, panel chi tiết từ phải trên desktop. Rút còn dur.md vào / dur.sm ra vì mở đóng liên tục khi duyệt bản ghi." }
  marketing: { fit: recommended, note: "Menu mobile. Có thể dùng ease.expressive, nhưng không stagger từng link quá 300ms tổng: người dùng mở menu để đi, không để xem." }
  ecommerce: { fit: recommended, note: "Menu danh mục, giỏ hàng trượt từ phải. Vuốt về để đóng trên mobile nên có." }
  fintech: { fit: restrained, note: "Ưu tiên nav cố định (tab bar). Drawer chỉ cho mục phụ; không đặt thao tác chuyển tiền trong drawer dễ bị vuốt đóng." }
params:
  duration: "Modal: vào dur.lg (400ms), ra dur.md (240ms), backdrop cùng nhịp. Không modal (chi tiết): vào dur.md (240ms), ra dur.sm (150ms), không backdrop"
  easing: "Vào ease.enter; ra ease.exit; backdrop vào ease.standard"
  other: "x '-100%' → 0 hoặc '100%' → 0 (trượt đúng bằng chiều rộng drawer, không bay từ ngoài xa); backdrop chỉ opacity, chỉ có ở bản modal"
reduced_motion: "Thay trượt bằng fade opacity dur.sm (chuyển động ngang toàn chiều cao là dịch chuyển lớn)."
interaction: tap
related: [bottom-sheet-drag, modal-scale-fade, sidebar-collapse, detail-in-drawer, unsaved-changes-guard, entry-form-in-dialog]
status: approved
review_note: ""
sources:
  - { title: "WAI-ARIA APG — Dialog (Modal) pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/" }
  - { title: "NN/g — Hamburger Menus and Hidden Navigation", url: "https://www.nngroup.com/articles/hamburger-menus/" }
  - { title: "Motion — AnimatePresence", url: "https://motion.dev/docs/react-animate-presence" }
---

## Là gì
Panel cao bằng màn hình trượt vào từ một cạnh. Đóng thì trượt về đúng cạnh đó, nhanh hơn lúc vào. Có hai biến thể:
- **Modal** (nav mobile, giỏ hàng, sheet chặn trang): trượt từ trái hoặc phải, đè lên trang, làm tối nền, giữ focus trong drawer. Vào `dur.lg`.
- **Không modal** (xem chi tiết một mục, theo rule `detail-in-drawer`): trượt từ phải, không có nền tối, danh sách phía sau vẫn thấy và bấm được, focus không bị nhốt. Vào `dur.md`. Bấm mục khác chỉ đổi nội dung, drawer không trượt lại.

Khi nào dùng drawer, có modal hay không, focus đi đâu là việc của rule `detail-in-drawer`. Hiệu ứng này chỉ lo thời lượng, easing và bản giảm chuyển động.

## So với bản thuần
**Bản thuần:** Bấm ☰, nửa màn hình bị panel thay thế trong 1 frame. Không có tín hiệu panel đến từ đâu, nằm ở lớp nào, đóng thì đi về đâu.

**Có hiệu ứng:** Panel trượt ra từ mép trái, nơi có nút ☰, trong khi trang phía sau tối dần. Đóng thì panel bị kéo về mép trái.

**Tại sao khác:**
- *Bản đồ không gian:* hướng trượt cho người dùng biết menu "cất" ở ngoài cạnh trái. Lần sau họ đoán được có thể vuốt từ mép để mở và vuốt về để đóng.
- *Phân lớp:* nền tối dần cùng nhịp với panel nói rằng trang vẫn còn bên dưới. Đây là lớp tạm, không phải chuyển trang.
- *Ra nhanh hơn vào:* chọn xong mục menu, người dùng muốn thấy trang đích ngay.

**Khi bản thuần tốt hơn:** Panel chi tiết mở/đóng liên tục khi duyệt danh sách (master–detail trong SaaS): mỗi lần trượt 400ms cộng lại thành chậm. Lúc đó dùng bản không modal: chỉ trượt `dur.md` lúc mở, sau đó giữ panel mở và chỉ đổi nội dung, hoặc rút còn fade `dur.sm`.

## Khi dùng / khi tránh
- **Dùng:** bản modal cho nav trên mobile, giỏ hàng, bộ lọc nhiều tuỳ chọn. Bản không modal cho panel chi tiết bản ghi.
- **Tránh:** drawer cho nav chính trên desktop rộng (giấu nav làm giảm khám phá); trượt từ cạnh không liên quan tới trigger; drawer chồng drawer.

## Thông số
- `x: "-100%"` → 0 (trái) hoặc `"100%"` → 0 (phải). Đơn vị % theo chính chiều rộng panel.
- **Modal:** vào dur.lg + ease.enter; ra dur.md + ease.exit. Personality precise có thể dùng dur.md / dur.sm. Backdrop chỉ opacity, không blur động. Focus trap, Esc để đóng, trả focus về nút ☰.
- **Không modal:** vào dur.md + ease.enter; ra dur.sm + ease.exit. Không backdrop, không focus trap. Mở thì focus vào drawer, Esc hoặc ✕ đóng, trả focus về dòng đã mở nó (`detail-in-drawer`). `key` của drawer cố định để đổi mục không chạy lại animation.

## Lỗi thường gặp
- Animate `left`/`width` thay vì `x` → reflow mỗi frame, giật trên mobile.
- Đẩy cả trang sang (push) thay vì đè (overlay) trên mobile → hai vật lớn cùng chuyển động, dễ gây khó chịu tiền đình.
- Exit dài bằng enter; hoặc stagger từng mục menu làm người dùng chờ để bấm.
- Dùng bản modal (nền tối, focus trap) cho panel chi tiết: danh sách bị che, muốn xem mục kế tiếp phải đóng rồi mở lại.

## Ghi chú nền tảng
- **iOS:** ít dùng drawer; ưu tiên tab bar hoặc sheet. Nếu có, hỗ trợ vuốt từ mép.
- **Android:** Material navigation drawer (modal) trượt từ cạnh đầu dòng, có scrim.
- **Web:** dùng `x` (transform) và `position: fixed`; khoá cuộn body khi mở.
