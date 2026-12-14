---
id: newcomer-guide
name_vi: Người mới có hướng dẫn, quản trị thì không tự bật
rule: "App cho khách, nhất là người không rành công nghệ, có hướng dẫn người mới: video ngắn và chỉ từng bước ngay trên trang, mở lại được từ nút “Hướng dẫn”. Khu quản trị, nhân sự không tự bật hướng dẫn; chỉ có nút để mở khi cần."
short: "App cho khách có hướng dẫn người mới (video ngắn, chỉ từng bước), mở lại bằng nút Hướng dẫn; quản trị không tự bật."
group: page
kind: pattern
strength: should
origin: user
quote: "Có cả video và hướng dẫn trực tiếp với người mới / admin thì k cần bật hướng dẫn luôn"
components: [page, popover, button]
interaction: static
related: [focus-return, separate-staff-login, consistent-placement]
status: approved
review_note: ""
sources: []
---
## Quy tắc
- Lần đầu khách vào app (hoặc vào một tính năng mới), hiện thẻ chỉ từng bước đặt ngay cạnh nút hay ô nó nói tới ("Bước 1/3: Bấm Đăng ký học…"), có nút "Tiếp" và "Bỏ qua".
- Kèm **video ngắn** quay đúng màn hình đó, mở từ thẻ hướng dẫn. Video có phụ đề, không tự phát tiếng.
- Nút **"Hướng dẫn"** (icon kèm chữ) luôn ở cùng một chỗ trên header, mở lại cả video và các bước bất cứ lúc nào (`consistent-placement`).
- Bỏ qua hay làm xong thì nhớ lại, không tự hiện lại mỗi lần vào.
- Thẻ hướng dẫn không che kín màn: phần còn lại của trang vẫn thấy và bấm được. Mở thẻ thì focus vào thẻ, đóng thì focus về chỗ cũ (`focus-return`).
- Thẻ hiện ra nhẹ, không bay từ xa; bật giảm chuyển động thì hiện ngay.
- Khu quản trị, nhân sự **không bao giờ tự bật** hướng dẫn hay lớp phủ chỉ dẫn; chỉ có nút "Hướng dẫn" ở header.

## Vì sao
Người không rành công nghệ mở app lần đầu thường không biết bắt đầu từ đâu, và chỉ tận tay trên chính màn hình giúp họ làm được việc đầu tiên mà không phải gọi hỏi. Video hợp với người muốn xem trước, thẻ từng bước hợp với người muốn làm luôn. Nhân sự dùng app hằng ngày và đã được hướng dẫn riêng, nên một lớp phủ tự bật chỉ chắn việc của họ; họ cần nút để tự mở khi gặp chỗ chưa quen.

## Sai và đúng
**Sai:** Hai màn chồng nhau. Màn phụ huynh chỉ có nút "Đăng ký học", không có hướng dẫn hay nút mở hướng dẫn. Màn quản trị bị lớp tối phủ kín, giữa màn là thẻ hướng dẫn tự bật "Bước 1/5".
**Đúng:** Cùng hai màn. Màn phụ huynh có thẻ "Bước 1/3" chỉ vào nút "Đăng ký học", kèm nút "Xem video", "Tiếp" và nút ✕ để bỏ qua; header có nút "Hướng dẫn". Màn quản trị không có lớp phủ, header chỉ có nút "Hướng dẫn".
**Tại sao khác:** Người mới được chỉ đúng việc đầu tiên ngay trên trang, còn nhân sự làm việc ngay mà vẫn mở được hướng dẫn khi cần.

## Ngoại lệ
- Công cụ chỉ dành cho nhân sự đã được đào tạo: chỉ cần nút "Hướng dẫn", không cần thẻ từng bước tự hiện.
- Tính năng mới đổi hẳn cách làm một việc quen ở khu quản trị: được hiện một dòng báo nhỏ, không che trang, kèm link mở hướng dẫn; vẫn không tự bật các bước.

## Cách kiểm
- Mở app khách bằng tài khoản mới: thẻ bước 1 hiện cạnh đúng nút đầu tiên cần bấm, có video và nút "Bỏ qua".
- Bỏ qua rồi tải lại trang: hướng dẫn không tự hiện lại; bấm "Hướng dẫn" trên header thì mở lại được.
- Đăng nhập khu quản trị bằng tài khoản mới: không có lớp phủ hay thẻ nào tự bật; header có nút "Hướng dẫn".
- Dùng phím Tab mở rồi đóng thẻ hướng dẫn: focus vào thẻ khi mở, về nút cũ khi đóng.
- Bật giảm chuyển động: thẻ hiện ngay, không trượt hay phóng to.
