---
id: aligned-form-grid
name_vi: Ô trong form rộng đều, canh theo lưới
rule: "Các ô trong form rộng và dài đồng nhất, canh theo một lưới cột, nhãn luôn nằm trên ô. Responsive: màn hẹp xếp chồng gọn một cột, không tràn, không cắt."
short: "Ô trong form rộng, dài đồng nhất theo lưới cột, nhãn luôn trên ô; màn hẹp xếp một cột, không tràn, không cắt."
group: form
kind: guideline
strength: must
origin: user
components: [input, popover]
interaction: static
related: [custom-dropdown, required-mark-warm, example-placeholder, equal-height-cards]
status: approved
review_note: ""
sources: []
---
## Quy tắc
- Form đặt trên **một lưới cột** (thường 2 cột ở màn rộng). Mọi ô cùng hàng rộng bằng nhau; ô dài (ghi chú, mô tả) chiếm trọn hàng.
- Nhãn nằm **trên** ô, canh trái theo mép ô. Không đặt nhãn bên cạnh với độ dài khác nhau.
- Mọi loại điều khiển cùng chiều cao và cùng rộng theo ô lưới: ô nhập, dropdown tự vẽ (xem `custom-dropdown`), ô ngày.
- **Responsive:** dùng lưới tự xuống dòng (`repeat(auto-fit, minmax(…, 1fr))`) hoặc container query. Màn hẹp xếp thành một cột, ô rộng 100%, không cuộn ngang, không bị cắt.

## Vì sao
Mắt đọc form theo cột. Khi mép trái và mép phải các ô thẳng hàng, người dùng quét từ trên xuống một mạch và thấy ngay còn bao nhiêu ô. Ô dài ngắn lộn xộn tạo cảm giác form lắp ghép tạm, và ô hẹp hơn nội dung thường dẫn tới chữ bị cắt. Nhãn bên cạnh với độ dài khác nhau đẩy ô lệch theo từng hàng.

## Sai và đúng
**Sai:** Form "Thông tin dự án": nhãn đứng cạnh ô, mỗi ô một độ rộng tuỳ nội dung đoán trước, ô "Ghi chú" hẹp như ô ngày. Mép phải lởm chởm, mắt phải nhảy từng hàng.
**Đúng:** Cùng năm ô, xếp lưới 2 cột rộng đều, nhãn trên ô, "Ghi chú" chiếm trọn hàng. Khung hẹp lại thì tự xếp thành một cột.
**Tại sao khác:** Mép ô thẳng thành hai đường dọc, form đọc như một bảng gọn. Độ rộng đến từ lưới, không đến từ từng ô, nên thêm ô mới cũng không phá bố cục.

## Ngoại lệ
- Cặp ô gắn liền về nghĩa (mã vùng + số điện thoại, số + đơn vị) có thể chia một ô lưới theo tỉ lệ, nhưng tổng vẫn bằng một ô.
- Form tìm kiếm một dòng hoặc thanh lọc không phải form nhập liệu; theo `compact-filter-bar`.

## Cách kiểm
- Kẻ đường dọc theo mép trái và mép phải các ô: phải thẳng hàng theo cột.
- Không có `width` cố định trên từng ô; độ rộng do lưới quyết định.
- Thu khung còn 320px: một cột, không có thanh cuộn ngang, không chữ nào bị cắt.
