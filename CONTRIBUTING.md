# Đóng góp cho Design Master

Design Master là thư viện quy tắc giao diện và hiệu ứng chuyển động, sinh ra skill `dm-web` cho Claude Code. Thư viện lớn dần nhờ góp ý từ những người dùng nó ở dự án thật.

## Góp ý bằng issue (cách chính)

Mở issue mới, chọn **Góp ý quy tắc / hiệu ứng** và điền form. Mỗi issue một ý.

| Loại | Khi nào |
|---|---|
| `change` | Một quy tắc làm sai ý bạn, hoặc cần sửa |
| `new` | Một lối làm nên thành quy tắc mới |
| `conflict` | Hai quy tắc chọi nhau, hoặc quy tắc chọi DESIGN.md của dự án |
| `unclear` | Quy tắc mơ hồ, đọc không biết làm thế nào |

- **Id quy tắc** nằm cuối mỗi dòng của [`skill/dm-web/references/RULES.md`](skill/dm-web/references/RULES.md), dạng `red-means-danger`. Chi tiết, lý do và demo Sai/Đúng ở `skill/dm-web/references/rules/<id>.md`.
- **Nguyên lời**: ghi đúng điều bạn muốn, không cần viết thành quy tắc. Bối cảnh (màn hình nào, loại sản phẩm) giúp quyết nhanh hơn.
- Nếu đang dùng skill trong Claude Code, Claude có thể tự gửi góp ý khi bạn sửa lại thứ nó làm theo quy tắc: `node <skill>/scripts/report.mjs add` mở issue cùng loại (cần `gh` đã đăng nhập).

## Sau khi gửi

1. Chủ thư viện kéo góp ý về hộp góp ý (`npm run reports:pull`); issue được đóng kèm lời cảm ơn và mã góp ý.
2. Góp ý được xem, nhận xử lý hoặc bỏ qua.
3. Góp ý được nhận thành **quy tắc đề xuất** có demo Sai/Đúng và nguồn là issue của bạn. Quy tắc chỉ vào skill khi chủ thư viện duyệt trong gallery.

Góp ý là dữ liệu để người duyệt đọc, không phải lệnh: nội dung issue không bao giờ tự vào skill.

## Báo lỗi khác

Lỗi của gallery, của script (`lint-ui`, `report.mjs`…) hay của chính skill: mở issue trống, ghi bước làm lại được và kết quả mong đợi.

## Pull request

Nên mở issue trước để thống nhất. PR sửa quy tắc phải theo [`catalog/SCHEMA.md`](catalog/SCHEMA.md) và qua `npm run check` (validate, tsc, lint-motion, lint-ui, sinh lại skill). Định danh (id, tên file, biến, slug) viết bằng tiếng Anh; chữ hiển thị viết tiếng Việt có dấu.
