---
id: same-content-same-look
name_vi: Cùng loại nội dung, cùng cách thể hiện trên mọi trang
rule: "Nội dung cùng loại (bước, hỏi đáp, thẻ, đầu phần) thể hiện cùng một cách trên mọi trang; đổi một trang thì đổi mọi chỗ cùng loại trong lần đó. Kiểu vẽ đã chọn (vd. vẽ tay) áp cho tranh, icon, nút, ảnh bài viết và video."
short: "Nội dung cùng loại cùng một cách trên mọi trang; đổi một trang thì đổi hết; kiểu vẽ đã chọn áp cho mọi loại hình."
group: style
kind: guideline
strength: must
origin: user
quote: "tôi k muốn những sản phẩm sau thiết kế không đồng bộ thế này"
components: [page, card, list, image]
interaction: static
demo: true
related: [consistent-placement, illustration-beside-text]
status: approved
review_note: ""
sources:
  - { title: "NN/g — 10 Usability Heuristics (#4 Consistency and Standards)", url: "https://www.nngroup.com/articles/ten-usability-heuristics/" }
---
## Quy tắc
- Cùng loại nội dung thì cùng component, cùng kiểu tranh và icon, cùng mức chi tiết ở mọi trang. Vd. các bước ở trang chủ có tranh thì các bước ở trang giá và trang giới thiệu cũng có tranh.
- Người dùng duyệt một kiểu mới ở một trang: **tìm mọi chỗ cùng loại trong sản phẩm và đổi trong cùng lần làm**. Chưa đổi được chỗ nào thì nói rõ chỗ đó, không im lặng.
- Làm phần mới thì xem trang khác đã có phần cùng loại chưa; có rồi thì dùng lại component đó, không dựng kiểu thứ hai.
- Tranh, icon là một phần của kiểu: component dùng chung nên **bắt buộc** nhận tranh (kiểu dữ liệu không cho bỏ trống), để trang mới không thể thiếu.
- Nội dung tranh đổi theo trang (hỏi về giá thì vẽ chuyện giá), cách vẽ giữ nguyên.
- **Một thương hiệu, một kiểu vẽ.** Khi dự án chọn một kiểu vẽ riêng (vẽ tay, nét chì, màu sáp…), kiểu đó áp cho mọi loại hình trong cùng khu: tranh, icon, nút, ảnh bài viết, và video của thương hiệu. Đổi kiểu thì liệt kê mọi loại hình đang có rồi đổi hết trong một lần.
- Ảnh và video cùng nội dung thì xuất từ cùng một nguồn vẽ (vd. ảnh trong bài lấy từ chính cảnh của video), để hai bản không lệch nhau.
- **Kiểu vẽ tay là tuỳ chọn, không phải mặc định.** Nó hợp phần công khai của sản phẩm cho trẻ em, trang marketing, thương hiệu có tranh vẽ tay. App làm việc, SaaS, fintech giữ nét sạch. Dự án chọn kiểu nào thì ghi trong DESIGN.md.

## Vì sao
Một trang được làm đẹp còn trang bên cạnh để kiểu cũ thì cả sản phẩm trông như ghép từ nhiều nơi. Người dùng phải đi từng trang và nhắc lại cùng một góp ý, trong khi ý đó đã được duyệt từ lần đầu.

## Sai và đúng
**Sai:** Trang chủ kể ba bước bằng ba ô tranh. Trang giá cũng có ba bước nhưng chỉ là ba số nối bằng một đường kẻ.
**Đúng:** Cả hai trang kể ba bước bằng cùng kiểu ô tranh, tên bước nằm dưới. Tranh khác nhau theo nội dung từng trang.
**Tại sao khác:** Người xem nhận ra ngay đây là cùng một sản phẩm, và chỉ cần học cách đọc một lần.

## Ngoại lệ
- Khu làm việc (quản trị, bảng điều khiển) và trang giới thiệu được khác kiểu khi DESIGN.md ghi rõ hai khu; trong mỗi khu vẫn phải cùng một cách.
- Bản thử để người dùng chọn phong cách: đổi một trang trước, chọn xong thì áp cho mọi trang.
- Đã chọn vẽ tay cho phần công khai: khu đăng nhập, quản trị vẫn giữ nút phẳng, icon nét sạch. Chữ thân bài vẫn dùng font dễ đọc, không dùng chữ viết tay.

## Cách kiểm
- Liệt kê mọi trang cùng khu (vd. các mục trên menu) và mọi phần cùng loại với phần vừa sửa.
- Chụp các trang đó ở cùng bề rộng, xếp cạnh nhau: không trang nào còn kiểu cũ.
- Tìm trong code: mỗi loại nội dung chỉ có một component, không có hai component cùng việc.
- Dự án có kiểu vẽ riêng: xếp tranh, icon, nút, ảnh bài viết và một khung video của khu công khai cạnh nhau: cùng một kiểu vẽ.
