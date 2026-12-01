# Brief cho agent viết quy tắc ĐỀ XUẤT

Đọc `scripts/RULES-WRITER-BRIEF.md` trước: mọi yêu cầu ở đó vẫn áp dụng (demo, accessibility, import, "Không được", lệnh kiểm). File này chỉ ghi chỗ khác.

## Khác với quy tắc của người dùng
- Đây là quy tắc **đề xuất** từ nguồn chuẩn ngành, không phải người dùng nói. Đặt `origin: proposed`, `status: draft`, `review_note: ""`. Không có `quote`.
- Nguồn nội dung là **trang web chuẩn**, không phải SKILL.md. Mỗi quy tắc cần **≥1 nguồn**: W3C WCAG 2.2 / WAI, NN/g, Material Design 3, Apple HIG, GOV.UK Design System, Baymard, MDN. Ưu tiên nguồn gốc (WCAG Understanding docs) hơn bài tổng hợp.
- **Mở từng nguồn bằng WebFetch trước khi viết.** Ngưỡng số (tỉ lệ tương phản, kích thước vùng bấm, thời gian phản hồi, số ký tự mỗi dòng…) phải lấy từ chính trang đó, không lấy từ trí nhớ. Nguồn không mở được thì đổi nguồn khác.
- `strength`: `must` chỉ khi nguồn là tiêu chí WCAG mức A/AA, hoặc làm sai thì gây mất dữ liệu / không dùng được. Còn lại `should`.

## Không được mâu thuẫn quy tắc của người dùng
Đọc `skill/dm-web/references/RULES.md`: 32 quy tắc người dùng đặt ra, ưu tiên cao hơn mọi nguồn. Quy tắc đề xuất phải **bổ sung**, không được đi ngược hay trùng lặp. Riêng các điểm sau, chuẩn ngành khác ý người dùng, **giữ theo người dùng và không nhắc lại chuẩn ngành ngược lại**:
- Người dùng dùng dropdown tự vẽ, không dùng `<select>` gốc (`custom-dropdown`).
- Nút gửi ẩn tới khi điền đủ, có dòng gợi ý (`submit-after-required`). Đừng viết "luôn hiện nút gửi".
- Xoá **và** sửa đều hỏi xác nhận (`confirm-delete-and-edit`). Đừng viết "dùng hoàn tác thay vì hỏi".
- Nút xoá nằm ngay trên mục, cạnh nút sửa (`delete-on-item`). Đừng viết "tách nút xoá ra xa".
- Icon thay chữ khi icon tự nói rõ (`icon-first`).
Thấy quy tắc được giao có nguy cơ chạm các điểm trên thì viết hẹp lại cho khỏi chạm, và ghi vào báo cáo.

## Định dạng mà trang duyệt cần (validate kiểm)
Trang quy tắc giờ tách thân bài để trình bày trực quan, nên:
- **Câu đầu của `## Vì sao` là lý do chính, đứng một mình được** (≤ 220 ký tự, nên ≤ 25 từ). Người duyệt có thể chỉ đọc câu này. Câu sau giải thích thêm.
- `## Sai và đúng`: đúng 3 đoạn, mỗi đoạn **bắt đầu dòng** bằng `**Sai:**`, `**Đúng:**`, `**Tại sao khác:**`, theo thứ tự đó. Sai/Đúng mô tả đúng cái đang thấy trong demo tương ứng; chúng sẽ hiện ngay dưới khung demo.
- `## Quy tắc`, `## Ngoại lệ`, `## Cách kiểm`: gạch đầu dòng ngắn, mỗi dòng một ý. "Cách kiểm" là các bước kiểm làm theo được (mở gì, bấm gì, thấy gì), vì sẽ hiện thành checklist.
- Viết gọn: người duyệt đọc hàng trăm quy tắc.

## Nhóm mới
- `feedback` (Phản hồi & trạng thái): đang tải, lỗi, thành công.
- `data` (Bảng & số liệu): bảng, sắp xếp, biểu đồ.
- `layout` giờ gồm cả thang cỡ chữ, khoảng cách, co giãn.

## Danh sách đầy đủ id đề xuất (để điền `related`; được trỏ tới cả 32 id của người dùng)
color: contrast-aa, not-color-alone, one-primary-action
controls: touch-target-size, visible-focus, keyboard-reachable, link-vs-button
hierarchy: current-location-visible, page-title-matches-nav, headings-in-order, url-keeps-state, no-dead-ends
content: action-button-labels, helpful-error-messages, sentence-case, plain-words, vi-number-date-format
form: validate-on-blur, right-input-type, keep-input-on-error
feedback: response-time-feedback, skeleton-matches-layout, error-state-retry, success-fades-error-stays
data: numbers-right-aligned, sticky-table-header, sort-state-visible, chart-direct-labels, bar-axis-from-zero
layout: reflow-320, readable-line-length, spacing-scale, limited-type-scale, consistent-placement
illustration: alt-text-for-meaning

## Đợt 2 (10 id, cùng quy ước)
confirm: unsaved-changes-guard
feedback: busy-submit
controls: disabled-explains-why, bulk-actions-bar
page: detail-in-drawer
form: char-limit-counter
content: truncate-with-full-text, relative-time-with-exact
data: long-list-keeps-place
layout: thumb-zone-actions

Trước khi viết, đọc `rule:` của các quy tắc liên quan trong `catalog/web/rules/` (cả 32 của người dùng lẫn 35 đề xuất đợt 1) để không trùng. Đã biết:
- **Tìm/lọc ra rỗng:** `no-dead-ends` đã lo.
- **Form dài:** `entry-form-in-dialog` đã có ngoại lệ "form dài dùng drawer".
- **Ngày giờ tuyệt đối:** `vi-number-date-format` đã lo.
- **Số trang trong URL:** `url-keeps-state` đã lo.
- **Cỡ vùng bấm:** `touch-target-size` đã lo.

## Báo lại
Danh sách file; với mỗi quy tắc: nguồn đã mở và ngưỡng số lấy từ đâu; chỗ nào phải viết hẹp lại để khỏi chạm quy tắc người dùng; kết quả 3 lệnh kiểm. Chạy thêm `npx tsx scripts/check-sources.ts` cho nguồn của mình.
