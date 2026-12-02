---
id: keep-input-on-error
name_vi: Báo lỗi không xoá dữ liệu đã nhập
rule: "Khi gửi form bị lỗi (lỗi kiểm tra hay lỗi máy chủ), giữ nguyên mọi giá trị người dùng đã nhập, cả ô đúng lẫn ô sai. Báo lỗi cạnh ô sai và đưa focus tới đó. Không reset form, không tải lại trang trắng, không để dòng lỗi đẩy nút đi."
short: "Gửi form lỗi thì giữ mọi giá trị đã nhập, báo lỗi cạnh ô sai, focus tới đó; không reset form, không tải lại trang trắng."
group: form
kind: pattern
strength: must
origin: proposed
components: [input, page]
interaction: tap
related: [helpful-error-messages, validate-on-blur, submit-after-required, error-state-retry]
autoplay:
  - [click, "text=Lên lịch"]
  - [wait, 2600]
status: approved
review_note: ""
sources:
  - { title: "NN/g — Error-Message Guidelines: preserve the user's input", url: "https://www.nngroup.com/articles/error-message-guidelines/" }
  - { title: "GOV.UK Design System — Error message", url: "https://design-system.service.gov.uk/components/error-message/" }
  - { title: "GOV.UK Design System — Problem with the service pages", url: "https://design-system.service.gov.uk/patterns/problem-with-the-service-pages/" }
---
## Quy tắc
- Gửi lỗi thì form hiện lại **đúng như lúc bấm gửi**: mọi ô giữ giá trị, kể cả ô bị lỗi (để người dùng thấy mình đã gõ gì).
- Lỗi nằm cạnh ô sai (`helpful-error-messages`); focus chuyển tới ô sai đầu tiên.
- **Bố cục không nhảy khi báo lỗi:** dòng lỗi hiện vào chỗ đã giữ sẵn (dòng gợi ý dưới ô, lỗi thay chỗ gợi ý), không chèn thêm dòng đẩy nút gửi và các ô bên dưới đi. Câu lỗi ngắn, vừa một dòng.
- Form gửi bằng điều hướng (server action, POST truyền thống): server trả lại giá trị đã nhập để điền lại, không trả form trống.
- Máy chủ lỗi hay mất mạng khi gửi: giữ form và dữ liệu trên màn hình, báo lỗi kèm nút gửi lại. Không chuyển sang trang lỗi làm mất form.
- Form dài hoặc nhiều bước: lưu nháp tạm (trên máy hoặc máy chủ) để tải lại trang không mất dữ liệu.

## Vì sao
Xoá dữ liệu đã nhập chỉ vì một ô sai bắt người dùng làm lại cả form cho một lỗi chỉ cần sửa một chỗ. NN/g khuyên cho người dùng sửa lỗi bằng cách chỉnh lại thao tác ban đầu thay vì làm lại từ đầu. GOV.UK ghi rõ không xoá các ô khi báo lỗi, giữ cả câu trả lời đúng lẫn sai.

## Sai và đúng
**Sai:** Form "Lên lịch bài" đã điền Tiêu đề, Nội dung và Ngày đăng "31/11/2026". Bấm "Lên lịch": máy báo lỗi ngày và xoá trắng cả ba ô, nút gửi khoá lại, phải gõ lại từ đầu.
**Đúng:** Cùng form, cùng lỗi. Ba ô vẫn giữ nguyên chữ, lỗi "Tháng 11 chỉ có 30 ngày" thay chỗ dòng gợi ý dưới ô Ngày đăng nên nút "Lên lịch" đứng yên, focus nhảy vào ô đó. Chỉ cần sửa một số.
**Tại sao khác:** Chi phí của một lỗi nhỏ chỉ là sửa đúng chỗ sai. Bản sai biến một chữ số gõ nhầm thành việc làm lại cả form.

## Ngoại lệ
- Mật khẩu và mã bảo mật thẻ có thể bị xoá vì lý do bảo mật. Khi đó nói rõ trong câu lỗi: "Nhập lại mật khẩu".
- Người dùng chủ động bấm "Xoá hết" / "Làm lại": xoá theo ý họ.

## Cách kiểm
- Điền đủ form, cố ý làm sai một ô, gửi: mọi ô còn nguyên giá trị, focus ở ô sai.
- Cùng lúc đó nhìn nút gửi và các ô bên dưới ô sai: không xê dịch khi dòng lỗi hiện ra.
- Tắt mạng (DevTools → Offline), gửi form: dữ liệu vẫn trên màn hình, có cách gửi lại.
- Với form gửi qua server: tắt JavaScript, gửi sai một ô, trang trả về vẫn điền sẵn giá trị.
