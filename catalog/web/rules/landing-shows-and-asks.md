---
id: landing-shows-and-asks
name_vi: "Trang giới thiệu: nói bằng hình, có nút ngay đó"
rule: "Trên trang giới thiệu (marketing, landing), mỗi ý là một hình kèm vài chữ; chữ đầy đủ để ở trang con. Phần nào thuyết phục xong thì kết bằng lời mời và nút hành động chính ngay tại đó, cùng nhãn và cùng kiểu trên cả trang."
short: "Landing: mỗi ý một hình + vài chữ, chữ dài để trang con; phần thuyết phục xong có nút chính ngay đó, cùng nhãn cả trang."
group: style
kind: pattern
strength: should
origin: user
quote: "Giảm chữ tăng giải thích bằng hình ảnh cho landing page"
components: [hero, image, button]
interaction: static
related: [illustration-beside-text, one-primary-action, no-dead-ends, consistent-placement, landing-entrance-once]
status: approved
review_note: ""
sources: []
---
## Quy tắc
- Trên trang giới thiệu, **mỗi ý là một hình** (tranh vẽ hoặc ảnh chụp thật của sản phẩm) **kèm tên vài chữ**, thêm tối đa một câu ngắn.
- Chữ giải thích đầy đủ để ở **trang con** (trang tính năng, trang hỏi đáp), có link từ ý tương ứng.
- Phần nào **thuyết phục xong** (cách học, kết quả, bảng giá, lời khách hàng) thì kết bằng **một lời mời ngắn và nút hành động chính ngay bên dưới**, không bắt người đọc cuộn lên đầu trang tìm nút.
- Nút hành động chính **cùng nhãn, cùng kiểu** ở mọi phần của trang (vd. luôn "Học thử", nút đặc màu nhấn), theo `consistent-placement`; mỗi phần chỉ một nút chính (`one-primary-action`).
- Hình mang ý thì có `alt` nói ý đó; tên ý đã nằm ngay cạnh hình thì hình để `alt=""` hoặc `aria-hidden`.

## Vì sao
Người đọc trang giới thiệu lướt chứ không đọc, nên một hình kèm vài chữ truyền ý nhanh hơn cả đoạn văn. Đúng lúc vừa bị thuyết phục là lúc họ sẵn sàng bấm nhất; nếu phần đó không có nút, họ phải đi tìm và nhiều người bỏ đi luôn. Nút giống nhau trên cả trang thì người đọc nhận ra ngay đó là cùng một bước tiếp theo.

## Sai và đúng
**Sai:** Phần "Mỗi ngày học thế nào" gồm tiêu đề và ba đoạn văn dài, mỗi đoạn mở bằng "Nghe bài", "Nói lại", "Được chữa" rồi tới nhiều dòng chữ. Hết phần không có nút nào.
**Đúng:** Cùng phần đó. Ba ý thành ba ô, mỗi ô một hình nhỏ và tên "Nghe bài", "Nói lại", "Được chữa". Ngay dưới là lời mời "Thử một buổi xem sao" và nút "Học thử".
**Tại sao khác:** Lướt qua là hiểu cả ba ý, và đọc xong thì nút bắt đầu nằm ngay dưới mắt.

## Ngoại lệ
- Không mâu thuẫn với `illustration-beside-text`: quy tắc đó nói về minh hoạ trang trí trong app, phải phụ so với dữ liệu; ở đây hình chính là lời giải thích, nên hình đứng đầu ô và chữ chỉ là tên.
- Chỉ cho trang giới thiệu, landing, trang chủ công khai. Trong app làm việc người dùng đã biết sản phẩm, chữ rõ ràng và dữ liệu quan trọng hơn hình.
- Trang con, trang hỏi đáp, điều khoản là nơi để chữ đầy đủ: không ép thành hình.
- Phần chỉ để định hướng (menu, chân trang) không cần nút hành động chính.

## Cách kiểm
- Rà từng phần của trang giới thiệu: ý nào đang là đoạn văn trên hai câu thì đổi thành hình kèm tên vài chữ, chuyển phần chữ dài sang trang con.
- Đọc hết mỗi phần thuyết phục: ngay cuối phần có lời mời và nút hành động chính.
- So mọi nút hành động chính trên trang: cùng nhãn, cùng kiểu, cùng màu.
- Mỗi phần có tối đa một nút đặc.
