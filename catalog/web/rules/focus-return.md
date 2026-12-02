---
id: focus-return
name_vi: Focus vào lớp phủ khi mở, về đúng chỗ khi đóng
rule: "Dialog, drawer, menu mở ra thì focus vào bên trong; dialog modal giữ Tab quay vòng trong nó. Đóng thì focus về nút đã mở; nút đó không còn (mục vừa xoá) thì về chỗ hợp lý kế tiếp, không rơi về đầu trang."
short: "Dialog/drawer/menu mở: focus vào trong, modal giữ Tab quay vòng; đóng: focus về nút mở, nút mất thì chỗ hợp lý kế tiếp."
group: controls
kind: pattern
strength: must
origin: proposed
components: [modal, sheet, popover, button]
interaction: tap
related: [keyboard-reachable, visible-focus, confirm-delete-and-edit, delete-on-item, detail-in-drawer, entry-form-in-dialog, unsaved-changes-guard, custom-dropdown]
autoplay:
  - [click, "text=Xoá bài Ưu đãi Black Friday"]
  - [wait, 1000]
  - [click, "text=Huỷ"]
  - [wait, 1100]
  - [click, "text=Xoá bài Ưu đãi Black Friday"]
  - [wait, 800]
  - [click, "[data-confirm]"]
  - [wait, 1500]
status: approved
review_note: ""
verified_at: 2026-12-01
sources:
  - { title: "Vercel Web Interface Guidelines (commit 434b7f9)", url: "https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/AGENTS.md" }
  - { title: "WAI-ARIA APG — Dialog (Modal) Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/" }
  - { title: "WAI-ARIA APG — Menu and Menubar Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/menubar/" }
  - { title: "WCAG 2.2 Understanding 2.4.3 Focus Order (A)", url: "https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html" }
---
## Quy tắc
- **Mở:** focus chuyển vào trong lớp phủ. Chỗ đặt focus đầu tiên theo quy tắc của từng loại: Huỷ (`confirm-delete-and-edit`), Ở lại (`unsaved-changes-guard`), ô đầu tiên (`entry-form-in-dialog`), drawer (`detail-in-drawer`).
- **Dialog modal** (`aria-modal="true"`, có lớp nền che): Tab ở phần tử cuối quay về phần tử đầu trong dialog, Shift+Tab ở phần tử đầu quay về phần tử cuối. Phần trang phía sau đặt `inert` để chuột và bàn phím không chạm tới.
- **Drawer không modal** (`detail-in-drawer`, danh sách phía sau vẫn dùng được): không giữ Tab bên trong; chỉ cần focus vào khi mở và về khi đóng.
- **Menu:** Esc đóng menu và trả focus về nút mở menu; Tab đi ra khỏi menu và đóng menu, không quay vòng.
- **Đóng** (Esc, Huỷ, ✕, bấm ra ngoài, hoặc sau khi xong việc): focus về đúng nút đã mở lớp phủ.
- **Nút đã mở không còn** (vừa xoá mục chứa nó, danh sách vừa lọc lại): focus tới chỗ tiếp tục làm việc hợp lý: cùng nút ở mục kế tiếp, không có thì mục trước, danh sách rỗng thì tiêu đề danh sách (`tabindex="-1"`).
- Không bao giờ để focus rơi về `<body>`: lần Tab sau sẽ bắt đầu lại từ đầu trang.
- Gọi `focus()` kèm `{ preventScroll: true }` khi trang không cần cuộn tới chỗ đó.

## Vì sao
Đóng lớp phủ mà focus không về chỗ cũ thì người dùng bàn phím và trình đọc màn hình bị đưa về đầu trang, phải Tab lại từ đầu tới chỗ đang làm. WCAG 2.4.3 (mức A) lấy đúng ví dụ dialog: mở thì focus vào trong, đóng thì focus về nút đã mở. Mẫu Dialog của WAI-ARIA APG thêm hai điều: Tab và Shift+Tab quay vòng trong dialog, và khi nút đã mở không còn thì focus về một phần tử giữ được mạch công việc. Mẫu Menu của APG cho Esc trả focus về nơi mở menu, còn Tab thì rời và đóng menu.

## Sai và đúng
**Sai:** Danh sách "Bài chờ duyệt", bấm ✕ của "Ưu đãi Black Friday" mở hộp thoại xác nhận nhưng focus vẫn ở nút ✕ phía sau lớp phủ. Bấm Huỷ: hộp thoại đóng, dòng "Focus" báo focus đã rơi về đầu trang. Xoá thật: dòng biến mất, focus cũng mất theo.
**Đúng:** Cùng thao tác. Mở hộp thoại thì focus ở Huỷ, Tab chỉ đi giữa Huỷ và Xoá. Bấm Huỷ: focus về đúng nút ✕ của "Ưu đãi Black Friday". Xoá thật: focus sang nút ✕ của dòng kế tiếp "Lịch khai giảng tháng 12".
**Tại sao khác:** Sau mỗi lần đóng, người dùng đứng đúng chỗ đang làm và nhấn tiếp được ngay. Không lần nào phải Tab lại từ đầu trang.

## Ngoại lệ
- Lớp phủ mở ra để dẫn sang trang khác (bấm một mục trong bảng lệnh rồi điều hướng): focus theo trang mới, không cần trả về.
- Thông báo tự tắt (toast, `success-fades-error-stays`): không lấy focus khi mở nên không cần trả.

## Cách kiểm
- Chỉ dùng bàn phím: Tab tới nút mở dialog, nhấn Enter: focus ở trong dialog, đúng chỗ quy tắc của loại đó nói.
- Trong dialog modal, nhấn Tab liên tục rồi Shift+Tab liên tục: focus chỉ quay vòng trong dialog, không ra trang phía sau.
- Nhấn Esc: dialog đóng, vòng focus nằm trên đúng nút đã mở.
- Mở menu, nhấn Esc: focus về nút mở menu. Mở lại, nhấn Tab: menu đóng, focus sang phần tử kế tiếp trên trang.
- Xoá một mục qua dialog: focus nằm ở mục kế tiếp (hoặc mục trước, hoặc tiêu đề danh sách), Tab tiếp không quay về đầu trang.
- Trong DevTools Console gõ `document.activeElement` sau mỗi lần đóng: không bao giờ là `<body>`.
