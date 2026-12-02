---
id: helpful-error-messages
name_vi: Thông báo lỗi nói sai gì và sửa thế nào
rule: "Thông báo lỗi nằm ngay dưới trường bị lỗi, màu đỏ kèm icon, nói rõ sai ở đâu và sửa thế nào. Không dùng câu chung chung như \"Dữ liệu không hợp lệ\" ở đầu trang."
short: "Lỗi nằm ngay dưới trường bị lỗi, đỏ kèm icon, nói sai ở đâu và sửa thế nào; không dùng câu chung chung ở đầu trang."
group: content
kind: content
strength: must
origin: proposed
components: [input, toast]
interaction: static
related: [red-means-danger, validate-on-blur, keep-input-on-error, plain-words, submit-after-required, example-placeholder, validation-shake]
status: approved
review_note: ""
sources:
  - { title: "W3C — Understanding SC 3.3.1 Error Identification (A)", url: "https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html" }
  - { title: "W3C — Understanding SC 3.3.3 Error Suggestion (AA)", url: "https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion.html" }
  - { title: "NN/g — Error-Message Guidelines", url: "https://www.nngroup.com/articles/error-message-guidelines/" }
  - { title: "GOV.UK Design System — Error message", url: "https://design-system.service.gov.uk/components/error-message/" }
---
## Quy tắc
- **Vị trí:** ngay dưới trường bị lỗi, viền ô chuyển đỏ. Không chỉ báo bằng toast hay một dòng chung ở đầu trang.
- **Nội dung:** nói cái gì sai và cách sửa: "Tháng 2 không có ngày 31. Nhập ngày có thật, VD: 28/02/2026".
- Mỗi loại lỗi một câu riêng (trống, sai định dạng, quá dài…). Không dùng "Dữ liệu không hợp lệ", "Trường này bắt buộc", "Đã xảy ra lỗi".
- Không dùng chữ "không hợp lệ", "vui lòng", "xin lỗi", "oops", không đổ lỗi ("bạn đã nhập sai").
- **Màu:** đỏ (theo `red-means-danger`), luôn kèm icon ⚠ để không chỉ dựa vào màu.
- **Truy cập:** ô có `aria-invalid="true"` và `aria-describedby` trỏ tới dòng lỗi; dòng lỗi bắt đầu bằng chữ ẩn "Lỗi:" cho trình đọc màn hình.

## Vì sao
Người dùng chỉ sửa được lỗi khi biết lỗi ở ô nào và phải nhập gì thay vào. WCAG 3.3.1 (mức A) yêu cầu chỉ ra và mô tả lỗi; 3.3.3 (mức AA) yêu cầu đưa gợi ý sửa khi hệ thống biết cách sửa. NN/g và GOV.UK cùng khuyên đặt lỗi sát nguồn lỗi, vì thông báo ở xa bắt người dùng nhớ lỗi rồi đi tìm ô.

## Sai và đúng
**Sai:** Form "Lên lịch bài" có ô Ngày đăng ghi "31/02/2026". Lỗi là một dải đỏ ở đầu form: "Dữ liệu không hợp lệ". Ô sai không có dấu hiệu gì.
**Đúng:** Cùng form, cùng giá trị. Ô Ngày đăng viền đỏ, ngay dưới là "⚠ Tháng 2 không có ngày 31. Nhập ngày có thật, VD: 28/02/2026". Ô Tiêu đề không bị ảnh hưởng.
**Tại sao khác:** Mắt đi thẳng tới ô cần sửa, và câu lỗi đã kèm sẵn cách sửa. Bản sai bắt người dùng đoán ô nào sai và sai thế nào.

## Ngoại lệ
- Trường bắt buộc còn trống trước khi gửi: không báo lỗi đỏ, vì nút gửi còn khoá và bong bóng trên nút đã nói thiếu gì (`submit-after-required`).
- Form dài, nhiều lỗi cùng lúc: thêm một bảng tóm tắt lỗi ở đầu form (GOV.UK), mỗi mục là link tới ô; lỗi cạnh ô vẫn giữ.
- Lỗi không nằm ở một ô nào (mất kết nối, máy chủ lỗi): xem `error-state-retry`.

## Cách kiểm
- Nhập sai định dạng vào từng ô rồi rời ô: lỗi hiện ngay dưới đúng ô đó, không phải ở đầu trang.
- Đọc câu lỗi: có nói sai gì và phải nhập gì không; không có "không hợp lệ", "vui lòng".
- Chuyển ảnh sang đen trắng: vẫn nhận ra ô lỗi nhờ icon và chữ.
- Bật trình đọc màn hình, focus vào ô lỗi: nghe tên ô, "không hợp lệ" do `aria-invalid`, và nội dung lỗi.
