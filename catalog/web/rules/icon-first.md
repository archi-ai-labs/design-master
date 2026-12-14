---
id: icon-first
name_vi: Icon trước chữ, khi icon nhận ra ngay
rule: "Mọi nút, mục menu, tab và tiêu đề section/card có icon, nếu icon nhận ra ngay; không có icon rõ nghĩa thì để chữ. Icon tự nói rõ thì bỏ chữ, giữ aria-label + title. CTA chính, mục menu, tab và chú giải giữ chữ."
short: "Mọi nút, mục menu, tab, tiêu đề section/card có icon nếu dễ nhận; icon tự rõ: bỏ chữ, giữ aria-label, trừ CTA chính."
group: icons
kind: guideline
strength: must
origin: user
quote: "lại quên mỗi cái này phải có icon rồi"
components: [button, card, hero, navigation, tabs]
interaction: static
related: [recognizable-icons, icon-near-object, real-brand-logos, sidebar-app-nav]
status: approved
review_note: ""
sources: []
---
## Quy tắc
Người dùng thích nhìn icon hơn đọc chữ. Vì vậy:
- **Mọi nút và mọi tiêu đề section/card có icon**, với điều kiện icon **nhận ra ngay**. **Không có icon rõ nghĩa thì để chữ**, đừng ép một icon mơ hồ vào.
- **Mục menu và tab cũng có icon**, đứng trước chữ. Giữ cả chữ; chỉ ẩn chữ khi menu thu gọn, lúc đó mỗi mục có `aria-label` và `title`.
- **Icon tự nói rõ** (logo nền tảng, trạng thái, sửa, xoá) → có thể **bỏ chữ**, nhưng giữ tên truy cập: `aria-label` nói rõ hành động và đối tượng ("Xoá Video hậu trường"), `title` để hiện tooltip khi rê chuột.
- **Giữ chữ cho CTA chính** (icon + chữ, ví dụ "+ Tạo bài") và cho **chú giải** (legend biểu đồ, ghi chú).

## Vì sao
Icon quen thuộc được nhận ra nhanh hơn đọc chữ, nhất là khi lặp lại trên từng dòng: một cột icon bút chì và thùng rác đọc lướt nhanh hơn nhiều so với cột chữ "Sửa Xoá Sửa Xoá". Nhưng icon chỉ nhanh khi người dùng không phải đoán. CTA chính là hành động quan trọng nhất trang, nên phải không thể hiểu nhầm, và một dấu "+" đứng một mình thì không nói được "+ cái gì". Bỏ chữ mà không có `aria-label` thì trình đọc màn hình chỉ đọc được "nút".

## Sai và đúng
**Sai:** Danh sách "Bài sắp đăng" có nút chữ "Sửa", "Xoá" trên từng dòng, tiêu đề section và ba tab "Sắp đăng", "Đã đăng", "Nháp" không có icon, còn nút tạo chính lại chỉ còn dấu "+".
**Đúng:** Tiêu đề có icon lịch, mỗi tab có icon đứng trước chữ. Mỗi dòng có icon bút chì và thùng rác, mỗi nút có `aria-label` ("Sửa Ra mắt khoá học") và `title`. Nút chính là "+ Tạo bài" có cả icon lẫn chữ. "Xem tất cả" không có icon rõ nghĩa nên vẫn là chữ.
**Tại sao khác:** Hành động lặp lại trên mỗi dòng gọn thành icon nên quét nhanh, còn hành động chính của trang vẫn đọc được rõ. Chỗ nào không có icon rõ nghĩa thì vẫn để chữ.

## Ngoại lệ
- Icon mơ hồ hoặc chỉ một nhóm người dùng hiểu thì để chữ, hoặc icon + chữ. Xem `recognizable-icons`.
- Icon đứng một mình mà không rõ tác động vào đâu thì phải đặt cạnh đối tượng hoặc thêm chữ, xem `icon-near-object`.
- Nút xoá chỉ icon vẫn màu đỏ và vẫn phải qua dialog xác nhận.

## Cách kiểm
- Đi qua mọi nút, mục menu, tab và tiêu đề section/card: có icon chưa? Nếu không, có phải vì không có icon rõ nghĩa không?
- Mọi nút chỉ có icon có `aria-label` (nói rõ hành động + đối tượng) và `title`.
- CTA chính của mỗi trang có chữ. Chú giải biểu đồ có chữ.
