---
id: right-input-type
name_vi: Ô nhập khai đúng type, inputmode, autocomplete
rule: "Ô nhập thông tin của người dùng khai autocomplete đúng mục đích (WCAG 1.3.5) và type/inputmode đúng loại: email, tel, số. Số tiền, số lượng dùng inputmode=\"numeric\", không dùng type=\"number\"."
short: "Ô nhập khai đúng autocomplete, type/inputmode; tiền, số lượng dùng `inputmode=\"numeric\"`, không `type=\"number\"`."
group: form
kind: guideline
strength: must
origin: proposed
components: [input]
interaction: focus
related: [validate-on-blur, vi-number-date-format, aligned-form-grid, example-placeholder]
autoplay:
  - [focus, "input[name=phone]"]
  - [wait, 1600]
  - [focus, "input[name=deposit]"]
  - [wait, 1600]
status: approved
review_note: ""
sources:
  - { title: "W3C — Understanding SC 1.3.5 Identify Input Purpose (AA)", url: "https://www.w3.org/WAI/WCAG22/Understanding/identify-input-purpose.html" }
  - { title: "MDN — HTML attribute: autocomplete", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/autocomplete" }
  - { title: "MDN — inputmode", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/inputmode" }
  - { title: "GOV.UK Design System — Text input: asking for numbers", url: "https://design-system.service.gov.uk/components/text-input/" }
---
## Quy tắc
- **Họ tên:** `autocomplete="name"`.
- **Email:** `type="email" autocomplete="email"`.
- **Số điện thoại:** `type="tel" autocomplete="tel"`.
- **Mã xác nhận qua SMS:** `inputmode="numeric" autocomplete="one-time-code"`.
- **Số tiền, số lượng (số nguyên):** `type="text" inputmode="numeric"`.
- **Số có phần thập phân:** `type="text" inputmode="decimal"`.
- **Địa chỉ, tên công ty:** `autocomplete="street-address"`, `autocomplete="organization"`.

- Không dùng `type="number"` cho tiền, số lượng, số điện thoại: theo GOV.UK, người dùng dễ vô tình tăng giảm số khi đang làm việc khác, và ô không báo rõ khi gõ phải ký tự không phải số.
- Tắt kiểm chính tả (`spellcheck="false"`) cho email, mã, tên riêng.
- Ô tiền hiện lại theo kiểu Việt khi rời ô ("2.000.000"), xem `vi-number-date-format`; giá trị gửi đi là số trơn.

## Vì sao
Khai đúng mục đích ô thì trình duyệt tự điền được và điện thoại mở đúng bàn phím, người dùng gõ ít hơn và ít sai hơn. WCAG 1.3.5 (mức AA) yêu cầu mục đích của ô thu thông tin người dùng phải đọc được bằng máy, và `autocomplete` là cách làm được W3C nêu. MDN ghi `inputmode` quyết định bàn phím ảo: `tel` mở bàn phím số có `*` và `#`, `numeric` chỉ có số 0–9.

## Sai và đúng
**Sai:** Form giữ chỗ lớp học: ô Số điện thoại và ô Tiền đặt cọc đều là `type="text"` trơn. Chạm vào ô nào cũng bật bàn phím chữ cái, trình duyệt không gợi ý số điện thoại đã lưu.
**Đúng:** Cùng form. Ô Số điện thoại khai `type="tel" autocomplete="tel"` nên bật bàn phím quay số. Ô Tiền đặt cọc khai `inputmode="numeric"` nên bật bàn phím chỉ có số.
**Tại sao khác:** Người dùng gõ số trên bàn phím số, không phải chuyển bàn phím. Trình duyệt và công cụ hỗ trợ biết ô nào là số điện thoại để điền sẵn.

## Ngoại lệ
- Ô không hỏi thông tin của chính người dùng (tên chiến dịch, ghi chú bài): không bắt buộc `autocomplete` theo 1.3.5, nhưng vẫn nên đặt type/inputmode đúng.
- Số có thể âm: bỏ `inputmode` vì một số bàn phím số không có dấu trừ (theo GOV.UK).
- Ngày tháng và lựa chọn một-trong-nhiều không nằm trong quy tắc này: theo các quy tắc riêng của dự án (`custom-dropdown`).

## Cách kiểm
- Tìm `type="number"`: mỗi chỗ phải có lý do được ghi lại.
- Mỗi ô hỏi tên, email, số điện thoại, địa chỉ có `autocomplete` đúng giá trị trong danh sách trên.
- Mở trên điện thoại thật, chạm từng ô: email có phím `@`, số điện thoại và số tiền ra bàn phím số.
- Thử tự điền của trình duyệt: các ô tên, email, số điện thoại được điền đúng chỗ.
