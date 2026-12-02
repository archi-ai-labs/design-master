---
id: consistent-placement
name_vi: Cùng hành động, cùng vị trí trên mọi trang
rule: "Thành phần lặp lại giữa các trang (menu, hành động tạo chính, tìm kiếm, trợ giúp) nằm cùng vị trí và cùng thứ tự trên mọi trang, gọi cùng một tên. Người dùng không phải tìm lại nút quen ở trang mới."
short: "Thành phần lặp lại (menu, hành động tạo chính, tìm kiếm, trợ giúp) cùng vị trí, cùng thứ tự, cùng tên trên mọi trang."
group: layout
kind: guideline
strength: should
origin: proposed
components: [page, navigation, button]
interaction: tap
related: [control-beside-target, delete-on-item, icon-first, current-location-visible, one-primary-action]
autoplay:
  - [wait, 600]
  - [click, "nav button:nth-child(2)"]
  - [wait, 1800]
  - [click, "nav button:nth-child(1)"]
  - [wait, 1400]
status: approved
review_note: ""
sources:
  - { title: "NN/g — 10 Usability Heuristics (#4 Consistency and Standards)", url: "https://www.nngroup.com/articles/ten-usability-heuristics/" }
  - { title: "WCAG 2.2 — Understanding SC 3.2.3 Consistent Navigation (AA)", url: "https://www.w3.org/WAI/WCAG22/Understanding/consistent-navigation.html" }
---
## Quy tắc
- **Menu điều hướng** lặp lại trên nhiều trang giữ cùng thứ tự các mục (WCAG 3.2.3, mức AA). Thêm hay bớt mục ở một trang được, miễn các mục còn lại giữ thứ tự.
- **Hành động tạo chính** của trang (Tạo bài, Thêm kênh) nằm cùng một chỗ trên mọi trang, vd. luôn ở góc phải hàng tiêu đề.
- Tìm kiếm, trợ giúp, tài khoản: cùng vị trí trong khung trang ở mọi trang.
- Cùng một chức năng thì cùng tên và cùng icon ở mọi nơi; không chỗ ghi "Xoá", chỗ ghi "Gỡ bỏ".
- Hành động trên từng mục (sửa, xoá) nằm cùng vị trí trên mọi mục và mọi danh sách, ngay trên mục đó (xem `delete-on-item`).
- Quy tắc này nói về vị trí **giữa các trang**; điều khiển vẫn đặt cạnh thứ nó điều khiển (xem `control-beside-target`).

## Vì sao
Người dùng tìm nút theo trí nhớ vị trí, nên nút quen đổi chỗ ở trang mới thì họ phải dò lại cả màn hình, hoặc tưởng trang đó không có chức năng ấy. NN/g xếp tính nhất quán là heuristic số 4: không bắt người dùng tự hỏi các chữ, tình huống, hành động khác nhau có cùng nghĩa không, vì mỗi điểm không nhất quán là một thứ phải học lại. WCAG 3.2.3 (AA) yêu cầu riêng phần menu lặp lại giữ cùng thứ tự.

## Sai và đúng
**Sai:** Trang "Lịch đăng" có nút "+ Tạo bài" ở góc phải tiêu đề. Sang trang "Kênh", nút "+ Thêm kênh" lại nằm dưới danh sách, bên trái.
**Đúng:** Cùng hai trang. Nút tạo chính của cả hai đều ở góc phải hàng tiêu đề; chuyển trang, nút đứng yên chỗ cũ, chỉ đổi chữ.
**Tại sao khác:** Học một lần, dùng mọi trang: mắt về đúng góc quen là thấy hành động chính, không phải dò.

## Ngoại lệ
- Trang có mục đích khác hẳn (trang đăng nhập, trình hướng dẫn từng bước) được bố cục riêng, nhưng vẫn giữ các thành phần chung nếu có.
- Người dùng tự sắp xếp lại menu hay thanh công cụ: theo thứ tự họ chọn.

## Cách kiểm
- Mở lần lượt các trang cùng cấp, chụp màn hình, xếp cạnh nhau: menu cùng thứ tự, nút tạo chính cùng góc.
- Liệt kê tên các hành động giống nhau trên mọi trang: cùng một chữ, cùng một icon.
- Thêm một trang mới: dùng chung khung trang (layout) với trang cũ, không tự đặt lại vị trí nút.
