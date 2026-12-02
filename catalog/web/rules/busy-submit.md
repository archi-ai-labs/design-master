---
id: busy-submit
name_vi: Nút gửi khoá lại khi đang gửi
rule: "Bấm gửi form thì nút khoá ngay (không nhận bấm hay Enter lần hai), đổi chữ thành \"Đang lưu…\" kèm chỉ báo, giữ nguyên bề rộng. Lỗi thì mở lại nút và báo lỗi. Máy chủ cũng phải chặn gửi trùng."
short: "Bấm gửi thì khoá nút ngay (cả Enter), đổi “Đang lưu…” kèm chỉ báo, giữ bề rộng; lỗi thì mở lại; máy chủ cũng chặn trùng."
group: feedback
kind: pattern
strength: should
origin: proposed
components: [button, input]
interaction: tap
related: [response-time-feedback, submit-after-required, keep-input-on-error, success-fades-error-stays, confirm-delete-and-edit, disabled-explains-why, button-state-morph, optimistic-update]
autoplay:
  - [click, "[data-submit]"]
  - [wait, 150]
  - [click, "[data-submit]"]
  - [wait, 2600]
status: approved
review_note: ""
sources:
  - { title: "GOV.UK Design System — Button: stop users sending information more than once", url: "https://design-system.service.gov.uk/components/button/" }
  - { title: "WCAG 2.2 Understanding 4.1.3 — Status Messages", url: "https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html" }
  - { title: "MDN — aria-disabled", url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-disabled" }
---
## Quy tắc
- Áp cho nút gửi chính của form, sau khi nút đã mở khoá (`submit-after-required`). Form sửa thì trạng thái đang gửi bắt đầu sau khi người dùng xác nhận trong dialog của `confirm-delete-and-edit`.
- Khoá **ngay lúc gửi**, không đợi qua mốc chờ nào: bỏ qua mọi lần bấm hay Enter tiếp theo cho tới khi có kết quả.
- Khoá bằng `aria-disabled="true"` và chặn trong hàm xử lý gửi, để focus vẫn ở trên nút. Nút `disabled` thì rời khỏi thứ tự Tab, trình đọc màn hình mất chỗ đứng.
- Cùng lúc khoá, nút đổi chữ theo việc đang làm ("Đang lưu…", "Đang tạo…"). Vòng xoay nhỏ trong nút thì theo mốc thời gian chờ của `response-time-feedback`.
- Một dòng `role="status"` báo cho trình đọc màn hình biết đang gửi rồi kết quả.
- **Giữ bề rộng nút:** dành sẵn chỗ cho chữ dài hơn trong hai chữ (ví dụ xếp cả hai chữ chồng trong một ô lưới, ẩn chữ không dùng). Nút không co giãn, chữ xung quanh không nhảy.
- **Lỗi:** mở khoá nút, trả lại chữ cũ, giữ nguyên dữ liệu (`keep-input-on-error`), báo lỗi theo `success-fades-error-stays`.
- **Thành công:** báo kết quả theo `success-fades-error-stays`.
- Máy chủ cũng chặn gửi trùng (khoá theo mã yêu cầu), vì khoá ở giao diện không chạy khi JavaScript lỗi hay tắt.

## Vì sao
Nút còn nhận bấm trong lúc gửi thì một cú bấm đúp hay mạng chậm sinh ra hai bài, hai hoá đơn, hai lần trừ tiền. GOV.UK ghi nhận người dùng bấm đúp vì thói quen hệ điều hành, mạng chậm hay khó khăn vận động. Đổi chữ trên nút cho người dùng biết máy đã nhận lệnh nên không cần bấm lại. Giữ bề rộng để nút không nhảy dưới con trỏ ngay lúc người dùng có thể bấm tiếp.

## Sai và đúng
**Sai:** Form "Tạo bài" đã điền đủ. Bấm "Tạo bài" hai lần liền: nút không đổi gì, cả hai lần đều được gửi. Lát sau hiện hai dòng "✓ Đã tạo bài Ra mắt khoá IELTS": lịch có hai bài trùng.
**Đúng:** Cùng form, cùng hai lần bấm. Lần đầu nút đổi ngay thành vòng xoay + "Đang tạo…", cùng bề rộng, và khoá lại; lần bấm thứ hai bị bỏ qua. Xong chỉ có một dòng "✓ Đã tạo bài".
**Tại sao khác:** Một ý định tạo đúng một bài. Người dùng thấy máy đang làm nên không bấm lại, và nút không đổi kích thước dưới tay họ.

## Ngoại lệ
- Thao tác cập nhật lạc quan (thích, đánh dấu xong): hiện kết quả ngay, không có trạng thái đang gửi; xem `response-time-feedback`.
- Thao tác lặp lại có chủ đích (tăng số lượng, gửi tin nhắn liên tiếp): không khoá cả nút, chỉ chống gửi trùng cùng một nội dung ở máy chủ.

## Cách kiểm
- Bật mạng chậm (DevTools → Slow 3G), điền đủ form, bấm nút gửi hai lần thật nhanh: chỉ một yêu cầu gửi đi (xem tab Network), chỉ một bản ghi được tạo.
- Bấm gửi rồi bấm Enter liên tục: không có yêu cầu thứ hai.
- Lúc đang gửi: nút ghi "Đang …" có vòng xoay, bề rộng nút và vị trí các phần tử xung quanh không đổi.
- Lúc đang gửi, Tab và Shift+Tab: focus vẫn dừng được ở nút; trình đọc màn hình đọc trạng thái đang gửi.
- Tắt mạng (DevTools → Offline) rồi gửi: nút mở lại với chữ cũ, có lỗi, dữ liệu còn nguyên.
