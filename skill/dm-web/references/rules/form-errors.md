<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# form-errors — Lỗi trong form
Form · Mẫu giải pháp UX (pattern) · bắt buộc

> Rời ô mới báo lỗi, ngay dưới ô, nói cách sửa. Gửi lỗi thì giữ nguyên mọi thứ đã nhập và đưa con trỏ tới ô sai.

- **Liên quan:** `red-means-danger`, `plain-words`, `submit-after-required`, `example-placeholder`, `validation-shake`, `error-state-retry`, `right-input-type`


- **Code và lý do từng phần:** `references/rules/helpful-error-messages.md` (bắt buộc), `references/rules/keep-input-on-error.md` (bắt buộc), `references/rules/validate-on-blur.md` (nên)

## Quy tắc
**1. Thông báo lỗi nói sai gì và sửa thế nào** (bắt buộc)

- **Vị trí:** ngay dưới trường bị lỗi, viền ô chuyển đỏ. Không chỉ báo bằng toast hay một dòng chung ở đầu trang.
- **Nội dung:** nói cái gì sai và cách sửa: "Tháng 2 không có ngày 31. Nhập ngày có thật, VD: 28/02/2026".
- Mỗi loại lỗi một câu riêng (trống, sai định dạng, quá dài…). Không dùng "Dữ liệu không hợp lệ", "Trường này bắt buộc", "Đã xảy ra lỗi".
- Không dùng chữ "không hợp lệ", "vui lòng", "xin lỗi", "oops", không đổ lỗi ("bạn đã nhập sai").
- **Màu:** đỏ (theo `red-means-danger`), luôn kèm icon ⚠ để không chỉ dựa vào màu.
- **Truy cập:** ô có `aria-invalid="true"` và `aria-describedby` trỏ tới dòng lỗi; dòng lỗi bắt đầu bằng chữ ẩn "Lỗi:" cho trình đọc màn hình.

**2. Báo lỗi không xoá dữ liệu đã nhập** (bắt buộc)

- Gửi lỗi thì form hiện lại **đúng như lúc bấm gửi**: mọi ô giữ giá trị, kể cả ô bị lỗi (để người dùng thấy mình đã gõ gì).
- Lỗi nằm cạnh ô sai (`helpful-error-messages`); focus chuyển tới ô sai đầu tiên.
- **Bố cục không nhảy khi báo lỗi:** dòng lỗi hiện vào chỗ đã giữ sẵn (dòng gợi ý dưới ô, lỗi thay chỗ gợi ý), không chèn thêm dòng đẩy nút gửi và các ô bên dưới đi. Câu lỗi ngắn, vừa một dòng.
- Form gửi bằng điều hướng (server action, POST truyền thống): server trả lại giá trị đã nhập để điền lại, không trả form trống.
- Máy chủ lỗi hay mất mạng khi gửi: giữ form và dữ liệu trên màn hình, báo lỗi kèm nút gửi lại. Không chuyển sang trang lỗi làm mất form.
- Form dài hoặc nhiều bước: lưu nháp tạm (trên máy hoặc máy chủ) để tải lại trang không mất dữ liệu.

**3. Kiểm định dạng khi rời ô, không báo lỗi khi đang gõ** (nên)

- **Khi nào kiểm:** lúc người dùng rời ô (`blur`), với ô đã có giá trị. Trong lúc gõ không hiện lỗi định dạng.
- **Khi đã có lỗi:** kiểm lại mỗi lần gõ, tắt lỗi **ngay** khi giá trị đúng, không chờ rời ô lần nữa.
- **Ô bắt buộc còn trống:** rời ô trống không phải là lỗi, không tô đỏ. Nút gửi đang khoá và bong bóng "Còn thiếu: …" trên nút đã nói còn thiếu gì (`submit-after-required`).
- **Ô có độ dài cố định** (mã xác nhận 6 số, số điện thoại): có thể kiểm ngay khi gõ đủ số ký tự, không cần chờ rời ô.
- Câu lỗi theo `helpful-error-messages`: dưới ô, đỏ + icon, nói sửa thế nào.
- Lỗi chỉ biết sau khi gửi (trùng tên, máy chủ từ chối) vẫn báo sau khi gửi, cạnh ô liên quan.

## Vì sao
Lỗi chỉ có ích khi chỉ đúng chỗ và không bắt làm lại từ đầu.

## Sai và đúng
**Sai:** Một dòng "Dữ liệu không hợp lệ" ở đầu form, và mọi ô bị xoá trắng.
**Đúng:** Ngày sinh viền đỏ, ngay dưới ghi "Tháng 2 không có ngày 31" kèm ví dụ. Họ tên đã nhập vẫn còn.
**Tại sao khác:** Sửa đúng một ô là xong.

## Ngoại lệ
**1. Thông báo lỗi nói sai gì và sửa thế nào** (bắt buộc)

- Trường bắt buộc còn trống trước khi gửi: không báo lỗi đỏ, vì nút gửi còn khoá và bong bóng trên nút đã nói thiếu gì (`submit-after-required`).
- Form dài, nhiều lỗi cùng lúc: thêm một bảng tóm tắt lỗi ở đầu form (GOV.UK), mỗi mục là link tới ô; lỗi cạnh ô vẫn giữ.
- Lỗi không nằm ở một ô nào (mất kết nối, máy chủ lỗi): xem `error-state-retry`.

**2. Báo lỗi không xoá dữ liệu đã nhập** (bắt buộc)

- Mật khẩu và mã bảo mật thẻ có thể bị xoá vì lý do bảo mật. Khi đó nói rõ trong câu lỗi: "Nhập lại mật khẩu".
- Người dùng chủ động bấm "Xoá hết" / "Làm lại": xoá theo ý họ.

**3. Kiểm định dạng khi rời ô, không báo lỗi khi đang gõ** (nên)

- Ô cần phản hồi liên tục để người dùng chọn giá trị (độ mạnh mật khẩu, tên tài khoản còn trống hay không): hiện gợi ý trung tính khi gõ, không dùng đỏ cho tới khi rời ô.
- Ô có độ dài cố định: kiểm khi đủ ký tự, như ở phần Quy tắc.

## Cách kiểm
**1. Thông báo lỗi nói sai gì và sửa thế nào** (bắt buộc)

- Nhập sai định dạng vào từng ô rồi rời ô: lỗi hiện ngay dưới đúng ô đó, không phải ở đầu trang.
- Đọc câu lỗi: có nói sai gì và phải nhập gì không; không có "không hợp lệ", "vui lòng".
- Chuyển ảnh sang đen trắng: vẫn nhận ra ô lỗi nhờ icon và chữ.
- Bật trình đọc màn hình, focus vào ô lỗi: nghe tên ô, "không hợp lệ" do `aria-invalid`, và nội dung lỗi.

**2. Báo lỗi không xoá dữ liệu đã nhập** (bắt buộc)

- Điền đủ form, cố ý làm sai một ô, gửi: mọi ô còn nguyên giá trị, focus ở ô sai.
- Cùng lúc đó nhìn nút gửi và các ô bên dưới ô sai: không xê dịch khi dòng lỗi hiện ra.
- Tắt mạng (DevTools → Offline), gửi form: dữ liệu vẫn trên màn hình, có cách gửi lại.
- Với form gửi qua server: tắt JavaScript, gửi sai một ô, trang trả về vẫn điền sẵn giá trị.

**3. Kiểm định dạng khi rời ô, không báo lỗi khi đang gõ** (nên)

- Gõ chậm một email sai vào ô: không có chữ đỏ nào hiện khi đang gõ.
- Nhấn Tab rời ô: lỗi hiện dưới ô.
- Quay lại ô và sửa đúng: lỗi tắt ngay ở phím cuối cùng, trước khi rời ô.
- Tab qua một ô bắt buộc mà không gõ gì: ô không đỏ; rê chuột hoặc Tab tới nút gửi đang khoá thì bong bóng vẫn nêu tên ô đó.

Nguồn: [W3C — Understanding SC 3.3.1 Error Identification (A)](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html) · [W3C — Understanding SC 3.3.3 Error Suggestion (AA)](https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion.html) · [NN/g — Error-Message Guidelines: preserve the user's input](https://www.nngroup.com/articles/error-message-guidelines/) · [GOV.UK Design System — Error message](https://design-system.service.gov.uk/components/error-message/) · [GOV.UK Design System — Problem with the service pages](https://design-system.service.gov.uk/patterns/problem-with-the-service-pages/) · [Baymard — Usability Testing of Inline Form Validation](https://baymard.com/blog/inline-form-validation) · [NN/g — 10 Design Guidelines for Reporting Errors in Forms](https://www.nngroup.com/articles/errors-forms-design-guidelines/)
