---
id: control-beside-target
name_vi: Điều khiển nằm ngay cạnh thứ nó điều khiển
rule: "Điều khiển đặt ngay cạnh thứ nó điều khiển (vd. ‹ Hôm nay › ở header lịch), không đặt ở hero cạnh tiêu đề trang. Hero chỉ chứa hành động tạo chính của trang."
short: "Điều khiển đặt ngay cạnh thứ nó điều khiển, không đặt ở hero cạnh tiêu đề; hero chỉ chứa hành động tạo chính của trang."
group: controls
kind: pattern
strength: must
origin: user
components: [button, hero, card]
interaction: tap
related: [no-extra-control-row, icon-near-object, key-control-prominent, gesture-has-alternative]
autoplay:
  - [click, "text=Tuần sau"]
  - [wait, 1100]
  - [click, "text=Tuần sau"]
  - [wait, 1100]
  - [click, "text=Hôm nay"]
  - [wait, 1100]
status: approved
review_note: ""
sources: []
---
## Quy tắc
- Mỗi điều khiển nằm **sát thứ nó tác động**: nút chuyển tuần ‹ Hôm nay › nằm ở header của lịch, cạnh nhãn "Tuần 49"; nút sắp xếp nằm trên đầu bảng; nút làm mới nằm trên card số liệu.
- **Hero (đầu trang) chỉ chứa hành động tạo chính** của trang (ví dụ "+ Tạo bài"). Không đặt ở hero các điều khiển của một phần cụ thể bên dưới.
- Nhóm các nút điều khiển liên quan bằng `role="group"` có nhãn. Nút chỉ có mũi tên cần `aria-label` ("Tuần trước", "Tuần sau").

## Vì sao
Người dùng tìm điều khiển ở gần thứ họ muốn đổi. Khi ‹ › nằm ở đầu trang cạnh tiêu đề, họ phải đoán nó đổi cái gì: cả trang, bộ lọc, hay lịch? Bấm xong, mắt phải nhảy từ đầu trang xuống lịch để xem kết quả. Đặt nút ngay cạnh nhãn tuần thì nguyên nhân và kết quả nằm cùng một chỗ. Hero gọn lại, chỉ còn một hành động chính nên hành động đó nổi rõ.

## Sai và đúng
**Sai:** Hàng tiêu đề trang có "Lịch đăng ‹ Hôm nay › + Tạo bài". Bấm › thì nhãn "Tuần 49" ở card lịch bên dưới đổi, cách xa nút.
**Đúng:** Hàng tiêu đề chỉ có "Lịch đăng" và "+ Tạo bài". ‹ Hôm nay › nằm ở header card lịch, ngay sau "Tuần 49 · 30/11 – 6/12".
**Tại sao khác:** Nút và thứ nó đổi nằm cạnh nhau, nên không phải đoán nút làm gì và không phải dời mắt để thấy kết quả. Hero chỉ còn đúng một việc.

## Ngoại lệ
- Điều khiển tác động lên **cả trang** (khoảng thời gian chung cho mọi biểu đồ, chọn workspace) thì đặt ở đầu trang là đúng chỗ, vì thứ nó điều khiển chính là cả trang.
- Màn hẹp: điều khiển có thể xuống dòng dưới nhãn, nhưng vẫn nằm trong khối của thứ nó điều khiển.

## Cách kiểm
- Với mỗi điều khiển, hỏi: "nó đổi cái gì?". Đường từ nút tới thứ đó phải ngắn, cùng một khối (card, section, header bảng).
- Hero: chỉ có tiêu đề, mô tả và hành động tạo chính. Mọi nút khác phải có lý do tác động lên cả trang.
