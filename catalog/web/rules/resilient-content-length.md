---
id: resilient-content-length
name_vi: Bố cục đứng vững với nội dung rất ngắn, vừa và rất dài
rule: "Mỗi chỗ hiện nội dung người dùng nhập (tên, tiêu đề, số tiền, ghi chú) được dựng và kiểm với ba mức: rất ngắn, bình thường, rất dài, và cả khi trống. Không chữ chồng lên nhau, không đẩy nút ra ngoài, không cắt mất số."
short: "Chỗ hiện nội dung người dùng nhập phải kiểm với rất ngắn, vừa, rất dài và trống; không chồng chữ, tràn nút, cắt số."
group: layout
kind: guideline
strength: should
origin: proposed
components: [card, list]
interaction: tap
related: [truncate-with-full-text, min-width-truncate, reflow-320, equal-height-cards, hide-empty-sections, vi-number-date-format]
autoplay:
  - [click, "text=Ngắn"]
  - [wait, 1300]
  - [click, "text=Vừa"]
  - [wait, 1300]
  - [click, "text=Dài"]
  - [wait, 1500]
status: approved
review_note: ""
verified_at: 2026-12-01
sources:
  - { title: "Vercel Web Interface Guidelines (commit 434b7f9)", url: "https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/AGENTS.md" }
  - { title: "W3C Internationalization — Text size in translation", url: "https://www.w3.org/International/articles/article-text-size" }
---
## Quy tắc
- Mỗi thẻ, dòng danh sách, ô bảng hiện dữ liệu người dùng nhập phải được xem với **bốn bộ dữ liệu**: rất ngắn ("An"), bình thường, rất dài (tên bốn chữ, tiêu đề cả câu, số tiền hàng trăm triệu), và trống.
- Bộ dữ liệu mẫu (seed, fixture, Storybook) có sẵn cả bốn mức, không chỉ mức bình thường.
- Không đặt chiều cao cố định hay bề rộng cố định bằng px cho khối chứa chữ người dùng nhập; để khối cao theo nội dung.
- Chữ dài: xuống dòng hoặc cắt kèm xem đầy đủ theo `truncate-with-full-text`; cột chữ trong flex/grid có `min-width: 0` theo `min-width-truncate`; chuỗi không khoảng trắng ngắt theo `reflow-320`.
- Số và tiền không bao giờ bị cắt hay xuống giữa số: `white-space: nowrap` cho riêng số, phần chữ bên cạnh co lại thay.
- Nhãn trạng thái, nút, icon cạnh chữ dài giữ nguyên kích thước (`flex: none`), không bị đẩy ra ngoài hay chồng lên chữ.
- Chữ rất ngắn không để lại khoảng trống lệch: thẻ cùng hàng vẫn cao bằng nhau theo `equal-height-cards`.
- Trống: hiện dấu "—" hoặc gợi ý nhập, hoặc ẩn cả phần theo `hide-empty-sections`; không để nhãn đứng một mình cạnh chỗ trắng.

## Vì sao
Thiết kế chỉ thử với dữ liệu mẫu vừa vặn sẽ vỡ ngay lần đầu gặp một cái tên dài hay một số tiền lớn của người dùng thật. Vercel Web Interface Guidelines yêu cầu bố cục chịu được nội dung người dùng ngắn, trung bình và rất dài, và không vỡ khi chuỗi hay danh sách trống. Bài của W3C về độ dài chữ khi dịch khuyên cho chữ tự xuống dòng, tránh khung bề rộng cố định quá chật, và cũng kiểm cả trường hợp chữ ngắn hơn nhiều để khỏi để lại khoảng trống khó coi.

## Sai và đúng
**Sai:** Thẻ học viên dựng cho tên vừa vặn: chiều cao cố định, tên và khoá học không xuống dòng, số tiền trong ô bề rộng cố định. Bấm "Dài": tên chồng lên nhãn "Đã đóng", tên khoá học bị xén giữa chữ, số tiền tràn tới mép thẻ và bị cắt mất.
**Đúng:** Cùng thẻ, cùng ba bộ dữ liệu. Với "Dài", tên và khoá học xuống dòng trong cột của chúng, nhãn và số tiền giữ nguyên chỗ, thẻ cao thêm theo nội dung. Với "Ngắn", thẻ vẫn gọn, không lệch.
**Tại sao khác:** Mỗi phần tử có cách co giãn riêng: chữ thì xuống dòng, số và nhãn thì giữ nguyên, khối thì cao theo nội dung. Không phần nào phụ thuộc vào độ dài của dữ liệu mẫu.

## Ngoại lệ
- Ô có giới hạn độ dài khi nhập (mã đơn, số điện thoại): chỉ cần kiểm tới giới hạn đó.
- Bảng dày đặc: được cắt một dòng theo `truncate-with-full-text`, nhưng vẫn kiểm cả bốn mức.

## Cách kiểm
- Thay dữ liệu trong màn hình bằng bộ rất ngắn, rồi rất dài, rồi trống (sửa trong DevTools hoặc dùng seed có sẵn).
- Với bộ rất dài: không chữ nào chồng lên chữ khác, không nút hay nhãn nào ra ngoài khung, không số nào bị cắt hay xuống giữa số.
- Với bộ rất ngắn: không có khoảng trống lệch, thẻ cùng hàng vẫn cao bằng nhau.
- Với bộ trống: không có nhãn đứng trơ, không có khối trắng không lời giải thích.
- Lặp lại ở bề rộng 320 px theo `reflow-320`.
