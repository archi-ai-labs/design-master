---
id: page-banner-always
name_vi: Banner đầu trang luôn hiện, minh hoạ phủ kín chiều cao
rule: "Banner đầu trang luôn hiện, không có nút ẩn/hiện. Màn rộng: minh hoạ bên phải phủ kín chiều cao banner (cắt thay vì để khoảng trống), mép trái mờ dần vào nền. Màn hẹp: dải gọn."
short: "Banner đầu trang luôn hiện, không nút ẩn; màn rộng minh hoạ phải phủ kín chiều cao, mép trái mờ dần; màn hẹp: dải gọn."
group: illustration
kind: pattern
strength: must
origin: user
quote: "khoảng trống rất khó chịu"
components: [hero, image, page]
interaction: static
demo: true
related: [illustration-beside-text, no-fake-numbers, illustration-plays-once]
status: approved
review_note: ""
sources:
  - { title: "MDN — mask-image", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/mask-image" }
  - { title: "MDN — preserveAspectRatio (slice)", url: "https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/preserveAspectRatio" }
---
## Quy tắc
- **Luôn hiện.** Banner đầu trang không có nút ẩn, thu gọn hay đóng.
- **Màn rộng:**
  - bên trái: tiêu đề lớn, mô tả đầy đủ, CTA chính nằm dưới mô tả;
  - bên phải: minh hoạ **phủ kín chiều cao banner ở mọi độ cao**. Thiếu chỗ thì cắt minh hoạ (`object-fit: cover`, SVG `preserveAspectRatio="… slice"`), không thu nhỏ để hở khoảng trống trên dưới;
  - mép trái của minh hoạ mờ dần vào nền banner (`mask-image: linear-gradient(to right, transparent, #000 …)`), không có cạnh cắt cứng.
- **Màn hẹp:** banner thành một dải gọn với minh hoạ nhỏ; CTA ở cuối dải hoặc xuống dòng.
- Số đo cụ thể (chiều cao banner rộng, chiều cao dải hẹp) ghi trong DESIGN.md của dự án. Ví dụ ở Marketing Agents: khoảng 150px khi rộng, khoảng 90px khi hẹp.

## Vì sao
Người dùng thấy nút đóng/mở banner là vô nghĩa: banner là phần đầu cố định của trang, mỗi lần vào lại phải quyết định ẩn hay hiện chỉ thêm việc. Minh hoạ thu nhỏ lọt thỏm giữa banner để lại khoảng trống trên dưới, làm banner trông như chưa làm xong. Cắt minh hoạ cho đầy chiều cao và làm mờ mép trái giữ banner liền một khối, chữ bên trái không bị cạnh hình cứng đè lên.

## Sai và đúng
**Sai:** Banner "Lịch đăng bài" có nút "▴ Ẩn" ở góc. Minh hoạ tờ lịch là một ô nhỏ đặt giữa bên phải, phía trên và phía dưới hở trống.
**Đúng:** Cùng tiêu đề, mô tả, nút "+ Tạo bài" và cùng minh hoạ. Không có nút ẩn. Minh hoạ chiếm hết chiều cao bên phải, bị cắt bớt hai bên, mép trái mờ dần vào nền trắng của banner.
**Tại sao khác:** Banner đọc thành một mảng liền: chữ bên trái, hình tràn bên phải. Không còn khoảng trống thừa, không còn điều khiển không ai cần.

## Ngoại lệ
- Thông báo tạm thời (bảo trì, lỗi đồng bộ, lời mời dùng thử) không phải banner đầu trang: được có nút đóng, theo quy tắc của thông báo.
- Minh hoạ có chi tiết không được cắt (ví dụ ảnh sản phẩm thật): chọn hoặc vẽ lại minh hoạ có lề an toàn để cắt vẫn đủ ý, không quay về để khoảng trống.

## Cách kiểm
- Tìm nút ẩn, thu gọn, đóng trong component banner đầu trang: phải không có.
- Kéo độ rộng và chiều cao banner qua nhiều cỡ: minh hoạ luôn chạm mép trên và mép dưới, không có dải nền trống.
- Nhìn mép trái minh hoạ: phải mờ dần, không có cạnh thẳng cứng.
- Thu hẹp màn hình: banner thành dải gọn, CTA vẫn thấy được ở cuối dải hoặc dòng dưới.
