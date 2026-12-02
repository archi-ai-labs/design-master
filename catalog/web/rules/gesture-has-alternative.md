---
id: gesture-has-alternative
name_vi: Kéo, vuốt luôn có cách bấm thay thế
rule: "Mọi thao tác kéo, vuốt, chụm đều làm được bằng một lần bấm (nút, menu) và bằng bàn phím. Cử chỉ chỉ là lối tắt, không phải đường duy nhất."
short: "Mọi thao tác kéo, vuốt, chụm đều làm được bằng một lần bấm (nút, menu) và bằng bàn phím."
group: controls
kind: guideline
strength: must
scope: fixed
origin: proposed
components: [list, card, sheet]
interaction: tap
related: [keyboard-reachable, control-beside-target, delete-on-item, touch-target-size, motion-has-purpose-and-respects-reduced, swipe-actions, drag-reorder, carousel-snap-drag, bottom-sheet-drag, pull-to-refresh]
autoplay:
  - [drag, "drag", -150, 0]
  - [wait, 1200]
  - [click, "text=Lưu trữ"]
  - [wait, 1600]
status: approved
review_note: ""
sources:
  - { title: "WCAG 2.2 Understanding 2.5.7: Dragging Movements", url: "https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html" }
  - { title: "WCAG 2.2 Understanding 2.5.1: Pointer Gestures", url: "https://www.w3.org/WAI/WCAG22/Understanding/pointer-gestures.html" }
  - { title: "WCAG 2.2 Understanding 2.1.1: Keyboard", url: "https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html" }
---
## Quy tắc
- Việc làm bằng kéo (sắp xếp lại, vuốt dòng để xoá, kéo carousel, kéo sheet, kéo thanh trượt) phải làm được bằng **một con trỏ, không kéo**: bấm nút, chọn trong menu (WCAG 2.5.7, mức AA).
- Cử chỉ nhiều ngón hoặc theo đường (chụm để phóng to, vuốt hai ngón) có cách làm bằng một lần chạm: nút +/−, nút mũi tên (WCAG 2.5.1, mức A).
- Việc đó cũng làm được bằng bàn phím theo `keyboard-reachable`: Tab tới, rồi Enter, Space hoặc phím mũi tên.
- Nút thay thế nằm ngay trên đối tượng (`control-beside-target`):
  - dòng kéo được có menu ⋯ với "Chuyển lên", "Chuyển xuống", "Xoá";
  - carousel có nút ‹ ›;
  - sheet có nút đóng, nút mở rộng.
- Tay cầm ⋮⋮, mép kéo chỉ là gợi ý có thể kéo; không giấu nút thay thế sau cử chỉ.

## Vì sao
Người run tay, người trỏ bằng đầu hay bằng giọng nói, và người chỉ dùng bàn phím không kéo giữ chính xác được. WCAG 2.5.7 vì vậy yêu cầu mọi chức năng kéo có cách làm bằng một con trỏ không kéo. Cử chỉ còn vô hình: người không biết có thể vuốt sẽ không bao giờ tìm ra việc đó, còn nút thì nhìn thấy.

## Sai và đúng
**Sai:** Danh sách "Bài nháp" ghi "Vuốt trái để lưu trữ". Vuốt dòng là cách duy nhất: không có nút nào trên dòng, Tab không tới được việc lưu trữ.
**Đúng:** Cùng danh sách, vuốt trái vẫn lưu trữ được. Mỗi dòng có thêm nút "Lưu trữ": bấm một lần (hoặc Tab tới rồi Enter) cho đúng kết quả như vuốt, kèm dòng "✓ Đã lưu trữ".
**Tại sao khác:** Người vuốt được vẫn dùng lối tắt nhanh. Người không kéo được, chỉ dùng bàn phím, hoặc không biết có thể vuốt vẫn làm được cùng việc bằng một lần bấm.

## Ngoại lệ
- Việc mà đường kéo là chính nội dung (vẽ tay, ký tên, chỉnh đường cong): WCAG 2.5.7 không đòi cách thay thế.
- Cử chỉ của hệ điều hành, trình duyệt (vuốt mép để quay lại) không thuộc quy tắc này.
- Kéo để cuộn trang hay cuộn danh sách: thanh cuộn và phím cuộn đã là cách thay thế.

## Cách kiểm
- Liệt kê mọi chỗ có kéo, vuốt, chụm trên màn hình (`drag`, `onPan`, `Reorder`, thư viện swipe).
- Làm lại từng việc chỉ bằng các lần bấm chuột đơn, không giữ kéo.
- Làm lại lần nữa chỉ bằng bàn phím.
- Bật trình đọc màn hình: nút thay thế có tên rõ ("Chuyển xuống", "Xoá Hoá đơn #1042").
