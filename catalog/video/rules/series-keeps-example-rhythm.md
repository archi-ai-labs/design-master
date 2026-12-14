---
id: series-keeps-example-rhythm
name_vi: "Video trong series theo nhịp video mẫu"
rule: "Video trong series giữ cùng nhịp, kiểu cảnh và độ dài chữ với video mẫu, chỉ thay nội dung; không hỏi lại phong cách. series.md và video mẫu khác nhau thì series.md thắng; chi tiết riêng của video mẫu không chép sang."
short: "Video series: theo nhịp, kiểu cảnh, độ dài chữ của video mẫu; series.md thắng video mẫu; series thắng quy tắc chung."
group: process
kind: process
strength: must
origin: user
quote: "Có `exampleVideo` thì đọc `videos/<exampleVideo>/script.md` và `scenes.json` của nó, giữ cùng nhịp, cùng kiểu cảnh, cùng độ dài chữ; chỉ thay nội dung. … `series.md` và video mẫu khác nhau thì **`series.md` thắng** (người dùng viết sau)"
components: []
interaction: static
demo: false
related: [scene-type-by-content, hook-first-cta-last]
status: approved
review_note: ""
---
## Quy tắc
- Video có `seriesId`: phong cách lấy theo `project.json` + `brand.md` → `series.json` + `series.md` → `brief.md`.
- Có video mẫu: giữ cùng nhịp, cùng kiểu cảnh, cùng độ dài chữ; chỉ thay nội dung.
- Đừng hỏi lại phong cách.
- `series.md` và video mẫu khác nhau thì `series.md` thắng.
- Series lệch với quy tắc chung của thư viện này thì series thắng (người dùng chốt), trừ `facts-only-no-padding`: không bịa thông tin thì luôn giữ.
- Chi tiết riêng của video mẫu (khuyến mãi, ngày) không chép sang.

## Vì sao
Các video cùng series phải trông như một bộ; series.md là điều người dùng viết sau, nên đúng ý hơn video mẫu khi hai bên khác nhau.

## Sai và đúng
**Sai:** Video mẫu mở bằng `title`, năm cảnh `image`, `heading` 3–4 từ; video mới dựng thành tám cảnh `bullets` với `heading` 6 từ, và chép luôn khuyến mãi "Giảm 20%" của video mẫu.
**Đúng:** Video mới mở bằng `title`, năm cảnh `image`, `heading` 3–4 từ như mẫu; nội dung lấy từ brief của video mới.
**Tại sao khác:** Bản đúng giữ khung của series và chỉ đổi nội dung; bản sai đổi cả nhịp lẫn kiểu cảnh và mang theo chi tiết không thuộc video này.

## Ngoại lệ
- Dòng còn dạng `(VD: …)` trong `series.md` là người dùng chưa viết: bỏ qua, dựa vào video mẫu.

## Cách kiểm
- Đặt chuỗi `type` và số từ `heading` của video mới cạnh video mẫu.
- Mọi chỗ khác mẫu phải có lý do từ `series.md` hoặc brief.
- Không có chi tiết (giá, ngày, khuyến mãi) chép từ video mẫu.
