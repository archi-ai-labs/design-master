---
id: link-vs-button
name_vi: Đi tới là link, làm việc là nút
rule: "Đi tới trang hoặc địa chỉ khác dùng <a href> với URL thật, trông như link. Làm một việc tại chỗ (lưu, duyệt, mở dialog, xoá) dùng <button>, trông như nút. Không đổi vai cho nhau."
short: "Điều hướng: `<a href>` có URL thật, trông như link; làm việc tại chỗ: `<button>`, trông như nút; không đổi vai."
group: controls
kind: guideline
strength: should
origin: proposed
components: [button, navigation, list]
interaction: static
related: [keyboard-reachable, url-keeps-state, one-primary-action, clear-breadcrumb]
status: approved
review_note: ""
sources:
  - { title: "MDN — <a>: links used as buttons", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/a" }
  - { title: "MDN — ARIA button role", url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/button_role" }
---
## Quy tắc
- **Điều hướng** (mở trang chi tiết, sang tab là trang riêng, về danh sách): `<a href="/đường-dẫn-thật">`. Trong React dùng component Link của router, vẫn ra `<a href>`.
- **Hành động** (lưu, duyệt, gửi, mở dialog, xoá, bật tắt): `<button type="button">` (hoặc `type="submit"` trong form).
- Không dùng `<a href="#">` hay `href="javascript:void(0)"` cho hành động. Không dùng `<button onClick={() => router.push(…)}>` cho điều hướng.
- Hình thức theo vai: link trông như link (chữ, gạch chân hoặc nằm trong menu), nút trông như nút. Ngoại lệ: CTA điều hướng chính được phép trông như nút, nhưng vẫn là `<a href>`.

## Vì sao
Link thật cho người dùng những thứ họ quen: mở tab mới, sao chép đường dẫn, đánh dấu trang, nút Back. Nút giả làm link mất hết những thứ đó, còn link giả làm nút thì Space không bấm được và trình đọc màn hình báo sai vai trò. Trình duyệt chỉ làm đúng khi phần tử nói thật nó là gì.

## Sai và đúng
**Sai:** Thẻ "Bài ra mắt khoá học" có "Xem chi tiết →" là `<button onClick>` dạng nút đặc, còn "Duyệt bài" là `<a href="#">` dạng chữ gạch chân. Không mở được chi tiết ở tab mới; bấm Duyệt bằng Space không chạy.
**Đúng:** Cùng thẻ. "Xem chi tiết →" là `<a href="/schedule/…">` dạng link; "✓ Duyệt bài" là `<button>` dạng nút đặc.
**Tại sao khác:** Hình thức khớp với việc xảy ra khi bấm: link đưa đi nơi khác, nút làm việc tại chỗ. Người dùng đoán đúng trước khi bấm, và trình duyệt cho đủ tính năng của từng loại.

## Ngoại lệ
- CTA chính dẫn sang trang khác ("Bắt đầu", "Lên lịch đăng →") được trông như nút, nhưng vẫn là `<a href>`.
- Nút ‹ quay lại trong breadcrumb là điều hướng: dùng `<a href>` tới trang cha, dù trông như nút tròn (xem `clear-breadcrumb`).
- Tab đổi khung nội dung trong trang theo mẫu tablist (`role="tab"`) thì theo mẫu đó; tab đang chọn vẫn ghi vào URL (xem `url-keeps-state`).

## Cách kiểm
- Bấm chuột giữa (hoặc Cmd/Ctrl + bấm) vào mọi thứ dẫn sang trang khác: phải mở được tab mới.
- Rê chuột lên đó: góc dưới trình duyệt hiện đường dẫn thật.
- Tìm `href="#"`, `javascript:void` và `onClick` có `router.push` / `navigate(` trên `<button>`: phải không còn.
- Tab tới một nút hành động, nhấn Space: hành động chạy.
