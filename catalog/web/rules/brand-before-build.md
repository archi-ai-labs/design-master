---
id: brand-before-build
name_vi: Chốt logo và tông màu trước khi dựng giao diện
rule: "Dự án chưa có logo và bảng màu thì trước khi dựng hay sửa giao diện, đưa 2–3 hướng nhận diện (logo kèm tông màu) cho người dùng chọn, ghi lựa chọn vào DESIGN.md, rồi mới làm giao diện."
short: "Chưa có logo, bảng màu: đưa 2–3 hướng nhận diện để chọn, ghi vào DESIGN.md, rồi mới dựng giao diện."
group: process
kind: process
strength: must
origin: user
quote: "thêm issue vào design master vụ tôi thống nhất logo + tone màu trước khi làm việc"
components: []
interaction: static
demo: false
related: [mock-options-on-reject, consult-before-changing, real-brand-logos]
status: approved
review_note: ""
sources: []
---
## Quy tắc
- Trước khi dựng hay sửa giao diện của một dự án, xem DESIGN.md có **logo** và **bảng màu** chưa (`/dm-web init` hỏi việc này đầu tiên).
- Chưa có: dừng dựng, đưa **2–3 hướng nhận diện** đặt cạnh nhau. Mỗi hướng gồm:
  - logo (chữ hoặc hình) ở cỡ thật và cỡ nhỏ (icon tab, avatar);
  - tông màu: màu chính, màu nhấn, nền, chữ;
  - một mẩu giao diện thật của dự án (đầu trang, một nút, một thẻ) dùng hướng đó.
- Các hướng khác nhau về tinh thần, không phải ba sắc độ của một màu (`mock-options-on-reject`).
- Người dùng chọn xong: ghi vào DESIGN.md (mục hướng đi, quyết định, token màu, đường dẫn file logo), rồi mới làm giao diện theo đó.
- Logo, màu đã có thì dùng đúng như vậy, không đưa hướng mới.

## Vì sao
Logo và màu quyết định mọi thứ phía sau: nền, nút, avatar, banner, video. Dựng giao diện trước rồi mới chọn nhận diện thì phải làm lại tất cả theo logo và màu đã chốt, như ở archi-tts: trang, avatar, nền, banner và video đều phải làm lại sau khi chọn hướng "Nhuộm chàm". Chọn một lần ở đầu rẻ hơn nhiều so với sửa lại cả dự án.

## Sai và đúng
**Sai:** Dự án mới chưa có logo. Agent dựng luôn trang thử giọng đọc bằng màu xanh mặc định và chữ tên dự án. Hôm sau người dùng chọn nhận diện mới, và trang, avatar, banner, video đều phải làm lại.
**Đúng:** Agent thấy DESIGN.md chưa có logo, màu. Agent đưa ba hướng cạnh nhau, mỗi hướng có logo, bốn màu và đầu trang thử giọng đọc. Người dùng chọn một, agent ghi vào DESIGN.md rồi mới dựng trang.
**Tại sao khác:** Giao diện được dựng một lần trên nhận diện đã chốt, không phải làm lại.

## Ngoại lệ
- Bản nháp chỉ để thử luồng hay chức năng, người dùng nói rõ chưa cần đẹp: dựng bằng màu trung tính, ghi trong DESIGN.md là chưa có nhận diện.
- Dự án thuộc một thương hiệu đã có bộ nhận diện (công ty mẹ, khách hàng): dùng bộ đó, không đưa hướng mới.

## Cách kiểm
- Mở DESIGN.md trước khi dựng: có logo và bảng màu. Không có thì lần gửi đầu tiên là 2–3 hướng nhận diện, không phải giao diện.
- Sau khi người dùng chọn: DESIGN.md ghi hướng đã chọn, token màu và file logo.
