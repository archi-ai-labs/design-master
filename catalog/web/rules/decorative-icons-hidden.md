---
id: decorative-icons-hidden
name_vi: Icon trang trí cạnh chữ được ẩn khỏi trình đọc màn hình
rule: "Icon, ký tự hay emoji đứng cạnh chữ cùng nghĩa (＋ Tạo bài, 📅 Lịch đăng, Xem báo cáo →) nằm trong phần tử aria-hidden=\"true\", để tên đọc lên chỉ còn chữ. Không ẩn icon trạng thái mang nghĩa riêng, không đặt aria-hidden lên thứ focus được."
short: "Icon/emoji cạnh chữ cùng nghĩa bọc trong `aria-hidden=\"true\"`; không ẩn icon trạng thái mang nghĩa hay thứ focus được."
group: icons
kind: guideline
strength: should
origin: proposed
components: [button, card, navigation]
interaction: static
related: [icon-first, alt-text-for-meaning, not-color-alone, recognizable-icons, real-brand-logos]
status: approved
review_note: ""
verified_at: 2026-12-01
sources:
  - { title: "Vercel Web Interface Guidelines (commit 434b7f9)", url: "https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/AGENTS.md" }
  - { title: "WCAG 2.2 Understanding 1.1.1 Non-text Content (A)", url: "https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html" }
  - { title: "MDN — aria-hidden", url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-hidden" }
---
## Quy tắc
- Icon đứng cạnh chữ nói cùng một ý (trong nút, link, tiêu đề, nhãn, mục menu) là trang trí: bọc trong `<span aria-hidden="true">`. Áp cho mọi loại: SVG inline, font icon, ký tự Unicode (＋ ✓ ✎ → ›), emoji.
- Đặt `aria-hidden` lên **chính icon**, không lên nút hay link chứa nó: MDN cấm `aria-hidden="true"` trên phần tử focus được và trên phần tử cha của nó.
- Nút chỉ có icon: tên nằm ở `aria-label` của nút theo `icon-first` ("Sửa bài Ra mắt khoá IELTS"); icon bên trong vẫn `aria-hidden`.
- Icon mang nghĩa mà chữ bên cạnh không nói (icon trạng thái ✓ ◷ ! theo `not-color-alone`, logo nền tảng không kèm tên theo `real-brand-logos`): **không** ẩn, cho nó tên bằng `aria-label` hoặc `role="img"` + `aria-label`.
- Ảnh `<img>` trang trí dùng `alt=""` theo `alt-text-for-meaning`; quy tắc này lo icon và ký tự.
- Nghĩa của chữ không được nằm trong icon: "→ Tiếp" mà ẩn → thì chữ "Tiếp" vẫn phải đủ nghĩa.

## Vì sao
Icon đứng cạnh chữ cùng nghĩa mà không ẩn thì lọt vào tên của nút hay tiêu đề, khiến trình đọc màn hình đọc thừa hoặc gây khó hiểu. WCAG 1.1.1 (mức A) yêu cầu nội dung chỉ để trang trí phải được làm sao cho công nghệ hỗ trợ bỏ qua được, và tính cả ASCII art, emoticon là nội dung không phải chữ (kỹ thuật H86 áp cho cả emoji). MDN lấy đúng ví dụ icon cạnh chữ trong nút: thêm `aria-hidden="true"` cho icon để nó không vào tên truy cập, vì để lộ ra sẽ thừa hoặc gây khó hiểu.

## Sai và đúng
**Sai:** Bốn thứ trên thẻ "Lịch đăng": nút "＋ Tạo bài", tiêu đề "📅 Lịch đăng tuần này", link "Xem báo cáo →" và nút chỉ có ✎. Dòng "Tên truy cập" đo từ DOM cho thấy ký tự lọt vào tên: "＋ Tạo bài", "📅 Lịch đăng tuần này", "Xem báo cáo →", còn nút sửa chỉ có tên "✎".
**Đúng:** Cùng bốn thứ, trông y hệt. Icon nằm trong `aria-hidden`, nút sửa có `aria-label`. Tên truy cập còn lại: "Tạo bài", "Lịch đăng tuần này", "Xem báo cáo", "Sửa bài Ra mắt khoá IELTS".
**Tại sao khác:** Người nhìn vẫn thấy icon, người nghe chỉ nghe chữ có nghĩa. Nút chỉ có icon có tên nói rõ việc nó làm và đối tượng.

## Ngoại lệ
- Emoji là nội dung người dùng viết (bình luận, tiêu đề bài do người dùng nhập): giữ nguyên, không ẩn.
- Icon là thông tin duy nhất (trạng thái, logo không kèm tên): đặt tên, không ẩn, như trên.

## Cách kiểm
- Mở DevTools → Accessibility (hoặc cây trợ năng đầy đủ), chọn từng nút, link, tiêu đề có icon: tên (Name) chỉ chứa chữ, không có ký tự icon hay emoji.
- Chọn từng nút chỉ có icon: tên là hành động và đối tượng, không phải tên ký tự hay rỗng.
- Tìm trong mã `aria-hidden="true"`: không có cái nào nằm trên `<button>`, `<a href>`, ô nhập hay phần tử cha của chúng.
- Icon trạng thái ✓ ◷ ! vẫn có tên đọc được.
