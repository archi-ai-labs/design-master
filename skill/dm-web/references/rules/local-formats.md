<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# local-formats — Số, ngày, đơn vị viết kiểu Việt Nam
Ngôn ngữ & chữ · Nội dung & chữ (content design) · nên

> Viết 1.234.567, 05/12/2026, 19:30, 2.450.000 ₫; số và đơn vị không tách dòng. Việc trong 7 ngày ghi “2 giờ trước”, rê vào thấy giờ chính xác; lịch hẹn ghi đủ ngày giờ.

- **Liên quan:** `one-ui-language`, `numbers-right-aligned`, `example-placeholder`, `right-input-type`, `number-ticker`, `readable-line-length`, `reflow-320`, `tooltip-delay-group`, `sentence-case`, `truncate-with-full-text`, `plain-words`, `keyboard-reachable`, `tooltip-delay`


- **Code và lý do từng phần:** `references/rules/vi-number-date-format.md` (nên), `references/rules/non-breaking-units.md` (nên), `references/rules/relative-time-with-exact.md` (nên)

## Quy tắc
**1. Số, ngày, giờ, tiền theo kiểu Việt Nam** (nên)

- **Số:** dấu chấm ngăn nghìn, dấu phẩy thập phân: `1.234.567`, `12,5`.
- **Phần trăm:** `12,5%`, không có khoảng trắng trước `%`.
- **Tiền:** `2.450.000 ₫`, ký hiệu ₫ đứng **sau** số, cách một khoảng trắng không ngắt dòng. Không dùng "VND 2450000" hay "$".
- **Ngày:** `05/12/2026` (ngày/tháng/năm, ngày và tháng đủ 2 chữ số, năm đủ 4 chữ số).
- **Giờ:** 24 giờ, `09:05`, `19:30`. Không dùng AM/PM. Có cả ngày và giờ thì ngày trước: `05/12/2026 19:30`.
- **Cách làm:** dùng `Intl.NumberFormat("vi-VN")` và `Intl.DateTimeFormat("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" })`, giờ thì `{ hour: "2-digit", minute: "2-digit" }`. Không ghép chuỗi bằng tay, không dùng `toLocaleString()` không truyền locale.
- Không dùng `dateStyle: "short"`: với vi-VN nó cho `5/12/26`, năm 2 chữ số và giờ đứng trước ngày.

**2. Không ngắt dòng giữa số và đơn vị, giữa các phím tắt** (nên)

- Giữa số và đơn vị dùng khoảng trắng không ngắt dòng: `500&nbsp;MB`, `10&nbsp;phút`, `1.280&nbsp;px`, `3&nbsp;bài`. Trong chuỗi JS: `" "`.
- Tổ hợp phím tắt không bị tách: `Ctrl&nbsp;K`, `⌘&nbsp;Enter`. Nếu mỗi phím là một `<kbd>`, bọc cả tổ hợp trong một phần tử `white-space: nowrap`.
- Tiền tệ theo `vi-number-date-format` ("2.450.000 ₫", ₫ sau số, cách bằng khoảng trắng không ngắt); quy tắc này áp cho mọi đơn vị còn lại.
- Hàm định dạng số và đơn vị trả về chuỗi đã có ` `, để không ai phải nhớ chèn tay ở từng chỗ.
- Không dùng `white-space: nowrap` cho cả câu dài: chỉ bọc đúng cụm số và đơn vị, để câu vẫn xuống dòng được ở chỗ khác (`reflow-320`).

**3. Thời gian tương đối kèm thời điểm chính xác** (nên)

- **Việc đã xảy ra trong 7 ngày** (đăng lúc, sửa lúc, bình luận): ghi tương đối, "25 phút trước", "2 giờ trước", "Hôm qua", "3 ngày trước". Mốc 7 ngày là **tự chọn**, các nguồn không nêu số.
- **Cũ hơn 7 ngày:** ghi ngày tuyệt đối `05/11/2026` theo `vi-number-date-format`.
- **Lịch hẹn trong tương lai** (giờ đăng bài, hạn chót, giờ họp): luôn ghi tuyệt đối `02/12/2026 19:30`, không ghi "sau 2 ngày nữa".
- Mọi mốc nằm trong `<time datetime="2026-11-30T13:05+07:00">`, giá trị máy đọc có múi giờ.
- Mốc tương đối: rê chuột **và** focus bàn phím đều hiện thời điểm chính xác `30/11/2026 13:05`. Phần tử nhận focus được (`tabindex="0"`), ô hiện thời điểm nối bằng `aria-describedby` để trình đọc màn hình đọc kèm.
- Ô hiện thời điểm theo WCAG 1.4.13: rê vào không mất, Esc đóng được. Không dùng `title` thay cho ô này.
- Chữ tương đối do `Intl.RelativeTimeFormat("vi-VN", { numeric: "auto" })` tạo. Code tự chọn đơn vị (phút, giờ, ngày), vì hàm này không tự chọn.
- Trang để mở lâu: chữ tương đối tự cập nhật (mỗi phút), không đứng yên ở "Vừa xong".

## Vì sao
Con số viết lạ kiểu bắt người đọc dịch lại trong đầu, và dễ đọc nhầm nghìn với triệu.

## Sai và đúng
**Sai:** Học phí ghi "VND 2,450,000", dung lượng bị ngắt thành hai dòng, giờ sửa ghi "2026-12-03T07:30Z".
**Đúng:** Học phí ghi "2.450.000 ₫", "500 MB" nằm liền một dòng, giờ sửa ghi "2 giờ trước" và rê vào thấy 03/12/2026 14:30.
**Tại sao khác:** Đọc một lần là hiểu, không phải đổi đơn vị hay múi giờ.

## Ngoại lệ
**1. Số, ngày, giờ, tiền theo kiểu Việt Nam** (nên)

- Giá trị máy đọc (thuộc tính `value` của input, URL, file xuất CSV cho hệ thống khác): giữ dạng máy (`2450000`, `2026-12-05`). Chỉ phần hiển thị theo vi-VN.
- Dự án có người dùng quốc tế: định dạng theo locale của người dùng, cũng bằng `Intl`.
- Số liệu rất lớn trên thẻ tóm tắt có thể rút gọn ("2,4 tỷ ₫"), vẫn dùng phẩy thập phân.

**2. Không ngắt dòng giữa số và đơn vị, giữa các phím tắt** (nên)

- Phần trăm và độ viết liền số, không có khoảng trắng ("30%", "25°C"), nên không cần.
- Ô bảng, nhãn ngắn đã `nowrap` sẵn: không cần thêm.

**3. Thời gian tương đối kèm thời điểm chính xác** (nên)

- Bảng cần sắp xếp hoặc so sánh nhiều mốc (nhật ký thay đổi, đối soát): ghi tuyệt đối cho mọi dòng, có thể thêm tương đối ở dòng phụ.
- Màn hình in, xuất tệp, gửi email: luôn tuyệt đối, vì người đọc mở ra vào lúc khác.
- Mốc trong cùng ngày có thể ghi giờ trần "13:05" thay cho "2 giờ trước" nếu cả trang đều làm vậy.

## Cách kiểm
**1. Số, ngày, giờ, tiền theo kiểu Việt Nam** (nên)

- Tìm `toLocaleString()`, `toFixed(`, `.toString()` dùng để hiện số, và chuỗi ghép tay `+ " VND"`, `"$"`.
- Mở trang có tiền, ngày, giờ: dấu chấm ngăn nghìn, ₫ sau số, ngày dd/mm/yyyy, giờ 24h.
- Đổi ngôn ngữ trình duyệt sang tiếng Anh: số và ngày trong giao diện tiếng Việt vẫn giữ kiểu Việt.

**2. Không ngắt dòng giữa số và đơn vị, giữa các phím tắt** (nên)

- Tìm trong chuỗi giao diện các mẫu số + khoảng trắng + đơn vị (MB, GB, phút, giờ, px, bài, người): khoảng trắng là U+00A0.
- Tìm các phím tắt hiển thị (Ctrl, ⌘, Shift, Alt): tổ hợp không thể bị ngắt dòng.
- Thu hẹp cửa sổ dần tới 320 px: không dòng nào bắt đầu bằng một đơn vị hay phím đứng lẻ.

**3. Thời gian tương đối kèm thời điểm chính xác** (nên)

- Mở danh sách hoạt động: mốc dưới 7 ngày ghi tương đối, mốc cũ hơn ghi `dd/mm/yyyy`.
- Rê chuột vào một mốc tương đối: hiện ngày giờ đầy đủ. Tab tới nó: cũng hiện. Esc: ô đóng.
- Xem bài đã hẹn giờ: ghi `dd/mm/yyyy hh:mm`, không có "sau …", "ngày mai".
- Kiểm tra mã: mỗi mốc là `<time datetime>` có múi giờ.
- Để trang mở 2 phút: "Vừa xong" đổi thành "2 phút trước".

Nguồn: [MDN — Intl.NumberFormat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat) · [MDN — Intl.DateTimeFormat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat) · [Vercel Web Interface Guidelines (commit 434b7f9)](https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/AGENTS.md) · [Unicode UAX #14 — Line Breaking Algorithm (class GL: NO-BREAK SPACE)](https://www.unicode.org/reports/tr14/) · [MDN — <time>: The (Date) Time element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/time) · [MDN — Intl.RelativeTimeFormat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/RelativeTimeFormat) · [WCAG 2.2 Understanding 1.4.13 Content on Hover or Focus](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html)
