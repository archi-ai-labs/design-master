---
id: non-breaking-units
name_vi: Không ngắt dòng giữa số và đơn vị, giữa các phím tắt
rule: "Số và đơn vị đi liền một dòng (\"500 MB\", \"10 phút\", \"3 bài\"), các phím trong một tổ hợp phím tắt cũng vậy (\"Ctrl K\"). Dùng khoảng trắng không ngắt dòng (&nbsp;, U+00A0) hoặc bọc cụm đó bằng white-space: nowrap."
short: "Số với đơn vị, các phím trong một phím tắt đi liền một dòng: dùng `&nbsp;` (U+00A0) hoặc `white-space: nowrap`."
group: content
kind: content
strength: should
origin: proposed
components: [card, button, popover]
interaction: static
related: [vi-number-date-format, readable-line-length, reflow-320, tooltip-delay-group, sentence-case]
status: approved
review_note: ""
verified_at: 2026-12-01
sources:
  - { title: "Vercel Web Interface Guidelines (commit 434b7f9)", url: "https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/AGENTS.md" }
  - { title: "Unicode UAX #14 — Line Breaking Algorithm (class GL: NO-BREAK SPACE)", url: "https://www.unicode.org/reports/tr14/" }
---
## Quy tắc
- Giữa số và đơn vị dùng khoảng trắng không ngắt dòng: `500&nbsp;MB`, `10&nbsp;phút`, `1.280&nbsp;px`, `3&nbsp;bài`. Trong chuỗi JS: `" "`.
- Tổ hợp phím tắt không bị tách: `Ctrl&nbsp;K`, `⌘&nbsp;Enter`. Nếu mỗi phím là một `<kbd>`, bọc cả tổ hợp trong một phần tử `white-space: nowrap`.
- Tiền tệ theo `vi-number-date-format` ("2.450.000 ₫", ₫ sau số, cách bằng khoảng trắng không ngắt); quy tắc này áp cho mọi đơn vị còn lại.
- Hàm định dạng số và đơn vị trả về chuỗi đã có ` `, để không ai phải nhớ chèn tay ở từng chỗ.
- Không dùng `white-space: nowrap` cho cả câu dài: chỉ bọc đúng cụm số và đơn vị, để câu vẫn xuống dòng được ở chỗ khác (`reflow-320`).

## Vì sao
"500" cuối dòng và "MB" đầu dòng sau làm người đọc khựng lại và dễ đọc nhầm giới hạn, nhất là trong cột hẹp hay trên điện thoại. Unicode UAX #14 xếp khoảng trắng không ngắt (U+00A0) vào nhóm cấm ngắt dòng ở cả hai bên, nên trình duyệt luôn giữ hai phần đi cùng nhau. Vercel yêu cầu đúng điều này cho đơn vị đo và phím tắt.

## Sai và đúng
**Sai:** Hai thẻ hẹp: "Tải video lên" ghi "Video tối đa 500 MB, dài tối đa 10 phút." và "Tìm nhanh" ghi "Tìm nhanh bằng Ctrl K ở mọi trang." Dòng đầu kết thúc bằng "500" và "Ctrl"; "MB" và "K" rơi xuống dòng sau.
**Đúng:** Cùng hai thẻ, cùng bề rộng. "500 MB" và "Ctrl K" luôn nằm trọn trên một dòng: cả cụm xuống dòng cùng nhau.
**Tại sao khác:** Người đọc thấy con số đi kèm đơn vị của nó trong một lần nhìn. Câu vẫn xuống dòng bình thường, chỉ không xuống dòng ở giữa cụm.

## Ngoại lệ
- Phần trăm và độ viết liền số, không có khoảng trắng ("30%", "25°C"), nên không cần.
- Ô bảng, nhãn ngắn đã `nowrap` sẵn: không cần thêm.

## Cách kiểm
- Tìm trong chuỗi giao diện các mẫu số + khoảng trắng + đơn vị (MB, GB, phút, giờ, px, bài, người): khoảng trắng là U+00A0.
- Tìm các phím tắt hiển thị (Ctrl, ⌘, Shift, Alt): tổ hợp không thể bị ngắt dòng.
- Thu hẹp cửa sổ dần tới 320 px: không dòng nào bắt đầu bằng một đơn vị hay phím đứng lẻ.
