<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# form-submit — Nút gửi form
Form · Mẫu giải pháp UX (pattern) · bắt buộc

> Nút gửi luôn hiện, khoá khi còn thiếu ô bắt buộc và nói rõ thiếu gì. Đang gửi thì khoá và đổi chữ “Đang lưu…”. Enter gửi như bấm nút.

- **Liên quan:** `disabled-explains-why`, `required-mark-warm`, `confirm-delete-and-edit`, `entry-form-in-dialog`, `validation-shake`, `tooltip-delay`, `response-time-feedback`, `keep-input-on-error`, `success-fades-error-stays`, `button-state-morph`, `optimistic-update`, `keyboard-reachable`, `custom-dropdown`


- **Code và lý do từng phần:** `references/rules/submit-after-required.md` (bắt buộc), `references/rules/busy-submit.md` (nên), `references/rules/enter-submits.md` (nên)

## Quy tắc
**1. Khoá nút gửi tới khi điền đủ, rê vào để biết thiếu gì** (bắt buộc)

- Nút gửi chính của form (Tạo, Lưu, Gửi) **luôn hiện**, không ẩn. Khi còn trường bắt buộc trống, nút **bị khoá**.
- Cách khoá, cách trông khi khoá và cơ chế bong bóng (`aria-disabled`, `role="tooltip"`, Esc, WCAG 1.4.13, màn cảm ứng) theo `disabled-explains-why`. Quy tắc này chỉ nói phần riêng của form:
- Bong bóng nói **"Còn thiếu: …"** và chỉ nêu tên các trường bắt buộc còn trống ("Còn thiếu: Tiêu đề bài và Ngày đăng"). Điền tới đâu, bong bóng bớt tên tới đó.
- **Không** thêm dòng gợi ý riêng trên form để báo thiếu gì.
- Bấm (hoặc Enter, Space) vào nút đang khoá: không gửi; **focus nhảy tới ô đầu tiên còn thiếu**; các ô còn thiếu **viền cam**. Ô nào điền xong thì hết viền cam.
- Điền đủ thì nút mở khoá ngay, bong bóng biến mất.

**2. Nút gửi khoá lại khi đang gửi** (nên)

- Áp cho nút gửi chính của form, sau khi nút đã mở khoá (`submit-after-required`). Form sửa thì trạng thái đang gửi bắt đầu sau khi người dùng xác nhận trong dialog của `confirm-delete-and-edit`.
- Khoá **ngay lúc gửi**, không đợi qua mốc chờ nào: bỏ qua mọi lần bấm hay Enter tiếp theo cho tới khi có kết quả.
- Khoá bằng `aria-disabled="true"` và chặn trong hàm xử lý gửi, để focus vẫn ở trên nút. Nút `disabled` thì rời khỏi thứ tự Tab, trình đọc màn hình mất chỗ đứng.
- Cùng lúc khoá, nút đổi chữ theo việc đang làm ("Đang lưu…", "Đang tạo…"). Vòng xoay nhỏ trong nút thì theo mốc thời gian chờ của `response-time-feedback`.
- Một dòng `role="status"` báo cho trình đọc màn hình biết đang gửi rồi kết quả.
- **Giữ bề rộng nút:** dành sẵn chỗ cho chữ dài hơn trong hai chữ (ví dụ xếp cả hai chữ chồng trong một ô lưới, ẩn chữ không dùng). Nút không co giãn, chữ xung quanh không nhảy.
- **Lỗi:** mở khoá nút, trả lại chữ cũ, giữ nguyên dữ liệu (`keep-input-on-error`), báo lỗi theo `success-fades-error-stays`.
- **Thành công:** báo kết quả theo `success-fades-error-stays`.
- Máy chủ cũng chặn gửi trùng (khoá theo mã yêu cầu), vì khoá ở giao diện không chạy khi JavaScript lỗi hay tắt.

**3. Enter gửi ô một dòng, Ctrl/⌘ Enter gửi ô nhiều dòng** (nên)

- Ô nhập một dòng nằm trong `<form>` thật, có `<button type="submit">`. Trình duyệt tự cho Enter gửi form; không tự viết `onKeyDown` để bắt Enter.
- Enter đi đúng đường của nút gửi chính: nút đang khoá (`submit-after-required`) thì Enter không gửi mà đưa focus tới ô thiếu; nút đang gửi (`busy-submit`) thì Enter lần hai bị bỏ qua; form cần xác nhận thì Enter mở cùng dialog đó.
- Trong `<textarea>` (nội dung bài, bình luận dài): Enter xuống dòng. Ctrl Enter (Windows) hoặc ⌘ Enter (Mac) gửi. Ghi lối tắt đó cạnh nút gửi, vd. "Gửi (Ctrl Enter)".
- Bắt phím tắt trong textarea thì bỏ qua khi `event.isComposing` đúng: Enter lúc bộ gõ đang ghép chữ là để chốt chữ, không phải để gửi.
- Form có nhiều ô thì vẫn phải có nút gửi: theo chuẩn HTML, form có nhiều ô một dòng mà không có nút gửi thì Enter không làm gì.

## Vì sao
Một nút gửi phải trả lời được ba câu: còn thiếu gì, đã nhận chưa, và gõ xong thì bấm gì.

## Sai và đúng
**Sai:** Nút Tạo bài mờ đi, không nói còn thiếu ô nào.
**Đúng:** Chưa đủ thì nút khoá kèm "Còn thiếu: Ngày đăng". Đang gửi thì ghi "Đang lưu…". Đủ rồi thì bấm hoặc Enter đều gửi.
**Tại sao khác:** Lúc nào nhìn nút cũng biết việc tiếp theo là gì.

## Ngoại lệ
**1. Khoá nút gửi tới khi điền đủ, rê vào để biết thiếu gì** (bắt buộc)

- Form không có trường bắt buộc: nút mở khoá ngay từ đầu.
- Lỗi chỉ biết được sau khi gửi (trùng tên, máy chủ từ chối) vẫn báo sau khi gửi, bằng màu đỏ cạnh trường lỗi.
- Nút phụ (Huỷ, Lưu nháp) không khoá; quy tắc chỉ áp cho hành động chính.
- Màn cảm ứng không có rê chuột: chạm vào nút đang khoá vẫn đưa focus tới ô thiếu đầu tiên và tô cam; bong bóng mở theo `disabled-explains-why`.
- Form tạo mới đi theo quy tắc này thì không cần dialog xác nhận khi gửi, xem `confirm-delete-and-edit`.

**2. Nút gửi khoá lại khi đang gửi** (nên)

- Thao tác cập nhật lạc quan (thích, đánh dấu xong): hiện kết quả ngay, không có trạng thái đang gửi; xem `response-time-feedback`.
- Thao tác lặp lại có chủ đích (tăng số lượng, gửi tin nhắn liên tiếp): không khoá cả nút, chỉ chống gửi trùng cùng một nội dung ở máy chủ.

**3. Enter gửi ô một dòng, Ctrl/⌘ Enter gửi ô nhiều dòng** (nên)

- Ô đang mở danh sách gợi ý hay dropdown tự vẽ (`custom-dropdown`): Enter chọn mục đang trỏ, không gửi form.
- Ô một dòng đứng riêng để lọc ngay khi gõ (lọc danh sách tại chỗ): không cần nút, không cần Enter.

## Cách kiểm
**1. Khoá nút gửi tới khi điền đủ, rê vào để biết thiếu gì** (bắt buộc)

- Mở form trống: nút gửi chính hiện, trông khoá rõ ràng; trên form không có dòng "Điền … để …" nào.
- Chạy các bước kiểm của `disabled-explains-why` trên nút gửi (khoá bằng `aria-disabled`, Tab tới được, Esc tắt bong bóng).
- Rê chuột hoặc Tab tới nút: bong bóng "Còn thiếu: …" nêu đủ tên trường bắt buộc còn trống.
- Bấm nút khi còn thiếu: không có yêu cầu gửi đi; focus ở ô thiếu đầu tiên; các ô thiếu viền cam, không đỏ, không lắc.
- Điền từng trường: bong bóng bớt dần tên trường; điền đủ thì nút mở khoá. Xoá trắng một trường: nút khoá lại.

**2. Nút gửi khoá lại khi đang gửi** (nên)

- Bật mạng chậm (DevTools → Slow 3G), điền đủ form, bấm nút gửi hai lần thật nhanh: chỉ một yêu cầu gửi đi (xem tab Network), chỉ một bản ghi được tạo.
- Bấm gửi rồi bấm Enter liên tục: không có yêu cầu thứ hai.
- Lúc đang gửi: nút ghi "Đang …" có vòng xoay, bề rộng nút và vị trí các phần tử xung quanh không đổi.
- Lúc đang gửi, Tab và Shift+Tab: focus vẫn dừng được ở nút; trình đọc màn hình đọc trạng thái đang gửi.
- Tắt mạng (DevTools → Offline) rồi gửi: nút mở lại với chữ cũ, có lỗi, dữ liệu còn nguyên.

**3. Enter gửi ô một dòng, Ctrl/⌘ Enter gửi ô nhiều dòng** (nên)

- Ở mỗi form, đứng trong một ô một dòng và nhấn Enter: form gửi như bấm nút chính.
- Để trống một ô bắt buộc rồi nhấn Enter: không gửi, focus tới ô thiếu, giống bấm nút đang khoá.
- Nhấn Enter hai lần thật nhanh: chỉ có một yêu cầu gửi đi.
- Trong textarea, nhấn Enter: xuống dòng. Nhấn Ctrl Enter hoặc ⌘ Enter: gửi.
- Bật bộ gõ tiếng Việt kiểu Telex trên máy có bộ gõ dùng ô ghép chữ, gõ chữ rồi Enter để chốt: form không bị gửi.

Nguồn: [GOV.UK Design System — Button: stop users sending information more than once](https://design-system.service.gov.uk/components/button/) · [WCAG 2.2 Understanding 4.1.3 — Status Messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) · [MDN — aria-disabled](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-disabled) · [Vercel Web Interface Guidelines (commit 434b7f9)](https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/AGENTS.md) · [WHATWG HTML — 4.10.22.2 Implicit submission](https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#implicit-submission) · [MDN — KeyboardEvent.isComposing](https://developer.mozilla.org/en-US/docs/Web/API/KeyboardEvent/isComposing)
