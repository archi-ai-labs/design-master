---
id: no-vertical-text-labels
name_vi: Nhãn điều hướng nằm ngang, không xoay chữ dọc
rule: "Nhãn tab, mục điều hướng và tiêu đề cột luôn nằm ngang. Không xoay chữ 90° để nhét vừa cột hẹp; thiếu chỗ thì rút gọn nhãn, dùng icon có nhãn ngắn bên dưới, hoặc đổi sang danh sách dọc chữ ngang."
short: "Nhãn tab, điều hướng, tiêu đề cột luôn ngang, không xoay 90°; hẹp thì rút gọn, icon kèm nhãn ngắn hoặc danh sách dọc."
group: layout
kind: guideline
strength: should
origin: proposed
components: [tabs, list]
interaction: tap
autoplay:
  - [click, "[data-nav=binh-luan]"]
  - [wait, 1300]
  - [click, "[data-nav=bao-cao]"]
  - [wait, 1200]
  - [click, "[data-nav=overview]"]
  - [wait, 900]
related: [recognizable-icons, truncate-with-full-text, current-location-visible]
status: approved
review_note: ""
sources:
  - { title: "Material Design 3: Navigation rail", url: "https://m3.material.io/components/navigation-rail/overview" }
  - { title: "Apple HIG: Sidebars", url: "https://developer.apple.com/design/human-interface-guidelines/sidebars" }
---
## Quy tắc
- Chữ trong điều hướng (tab, chương, mục menu, nhãn cột) đọc theo chiều ngang. Không dùng `writing-mode: vertical-*` hay xoay 90° cho chữ cần đọc.
- Cột điều hướng hẹp: dùng icon kèm nhãn ngắn nằm ngang bên dưới (kiểu navigation rail), hoặc danh sách dọc mà mỗi dòng là chữ ngang.
- Nhiều mục hơn chỗ có: cho cột cuộn, gập theo nhóm, hoặc dời vào mục lục mở bằng nút. Không thu nhỏ chữ dưới 12px để nhét vừa.

## Vì sao
Mắt đọc tiếng Việt theo dòng ngang. Chữ xoay dọc phải nghiêng đầu hoặc đọc từng chữ cái, chậm hơn hẳn. Cột chữ dọc còn gãy chữ khi màn thấp ("Điều" một dòng, "khiển" một dòng) và cắt mất nhãn dài, nên người dùng đoán thay vì đọc.

## Sai và đúng
**Sai:** Cột tab hẹp mép trái, chữ xoay dọc: "Tổng quan", "Chiến dịch" gãy thành hai cột chữ; "Lịch đăng bài", "Bình luận khách hàng", "Báo cáo hiệu quả" mất nửa sau, phải mở ra mới biết là trang gì.
**Đúng:** Cùng cột hẹp kiểu navigation rail: mỗi mục là icon kèm nhãn ngắn nằm ngang bên dưới ("Lịch đăng", "Bình luận", "Báo cáo"); mục đang mở có nền xám sau icon và chữ đậm.
**Tại sao khác:** Đọc lướt được cả cột trong một lần nhìn. Nhãn không gãy, không bị cắt, biết ngay mình đang ở trang nào.

## Ngoại lệ
- Nhãn trục biểu đồ dọc được xoay khi trục hẹp và nhãn ngắn (đơn vị, tên trục).
- Chữ trang trí trong minh hoạ hay banner, không dùng để điều hướng.

## Cách kiểm
- Tìm `writing-mode`, `rotate(` trong CSS của phần điều hướng: có là sai.
- Thu chiều cao cửa sổ còn 700px: mọi nhãn điều hướng vẫn đọc đủ, không gãy, không cắt.
