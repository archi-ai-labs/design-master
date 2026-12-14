---
id: reader-lists-browsable
name_vi: Danh sách để đọc có phân loại, tìm và lọc
rule: "Danh sách người đọc lướt (blog, thư viện, khoá học) hiện phân loại của từng mục, có ô tìm, và lọc theo phân loại khi có hơn vài mục. Cuối bài, hoặc giữa bài dài, gợi ý vài mục liên quan. Danh sách ít mục không cần đủ thanh công cụ của danh sách quản lý."
short: "Danh sách để đọc (blog, thư viện, khoá học) hiện phân loại, có tìm và lọc theo phân loại; cuối bài gợi ý mục liên quan."
group: filter
kind: pattern
strength: should
origin: user
quote: "Sao nhìn giống nhau thế không có phân loại hay gì à"
components: [list, input, card]
interaction: tap
related: [managed-list-tools, compact-filter-bar, example-placeholder, selected-is-neutral, no-dead-ends, url-keeps-state]
autoplay:
  - [click, "[data-cat=skills]"]
  - [wait, 1300]
  - [click, "[data-cat=all]"]
  - [wait, 400]
  - [type, "input[name=q]", "luyen nghe"]
  - [wait, 1600]
status: approved
review_note: ""
sources: []
---
## Quy tắc
- Áp cho danh sách người ta mở ra để đọc và chọn xem: bài blog, tài liệu thư viện, khoá học, video hướng dẫn. Danh sách để quản lý (thành viên, đơn, đăng ký) theo `managed-list-tools`.
- Mỗi mục hiện **phân loại** của nó (nhãn chủ đề) cạnh tiêu đề. Các mục không được giống hệt nhau chỉ khác chữ tiêu đề.
- Danh sách dài hơn vài mục (cùng mốc với `managed-list-tools`: quá 5 mục) có **ô tìm** với nhãn nhìn thấy được (`<label>` thật, không chỉ `aria-label`) và placeholder ví dụ "VD: …" theo `example-placeholder`. Gõ không dấu vẫn ra, khớp từ đầu mỗi từ.
- Cùng mốc đó, có **lọc theo phân loại**: một hàng chip "Tất cả" + từng phân loại, kèm số mục, tối đa 4 chip để mọi phân loại nhìn là thấy. Chip đang chọn nhấn trung tính (`selected-is-neutral`), có `aria-pressed`.
- Hơn 3 phân loại, hoặc có thêm loại bộ lọc thứ hai: dùng thanh dropdown của `compact-filter-bar`, không thêm hàng chip.
- Hiện số mục đang thấy. Tìm hay lọc ra trống thì nói rõ và có nút xem tất cả (`no-dead-ends`).
- Trang một mục (một bài, một tài liệu) có **2–3 mục liên quan** cùng phân loại ở cuối, hoặc giữa bài khi bài dài.
- Không bắt buộc sắp xếp, bộ lọc tình trạng hay chip gỡ bộ lọc như danh sách quản lý; mặc định mục mới nhất lên trên.
- Phân loại và từ khoá đang tìm giữ trên URL (`url-keeps-state`).

## Vì sao
Thẻ giống hệt nhau buộc người đọc mở từng mục mới biết nó nói về gì, nên họ bỏ đi trước khi gặp mục mình cần. Nhãn phân loại trên từng mục cho biết blog có những chủ đề gì ngay lần nhìn đầu tiên, ô tìm và chip phân loại đưa người đọc tới đúng nhóm bằng một lần bấm. Đọc xong một bài mà không có gợi ý tiếp thì trang là ngõ cụt, người đọc rời đi.

## Sai và đúng
**Sai:** Trang "Blog" có 7 bài xếp lưới hai cột, thẻ nào cũng giống nhau: chữ "Bài viết" và tiêu đề. Không có ô tìm, không có phân loại, muốn biết bài nói về gì phải đọc từng tiêu đề.
**Đúng:** Cùng 7 bài. Trên đầu có ô "Tìm bài" với gợi ý "VD: luyện nghe" và hàng chip "Tất cả 7 · Luyện thi 3 · Kỹ năng 2 · Phụ huynh 2". Mỗi dòng có nhãn phân loại; bấm "Kỹ năng" còn 2 bài, gõ "luyen nghe" ra đúng bài luyện nghe.
**Tại sao khác:** Nhìn lướt là biết blog có ba chủ đề và mỗi bài thuộc chủ đề nào. Tìm bài cần chỉ mất một lần bấm hoặc vài chữ gõ, không phải đọc hết danh sách.

## Ngoại lệ
- Danh sách chỉ vài mục (5 trở xuống): vẫn hiện phân loại trên từng mục, chưa cần ô tìm và chip lọc.
- Danh sách chỉ có một phân loại: bỏ chip lọc, giữ ô tìm khi danh sách dài.
- Danh sách có thứ tự cố định mang ý nghĩa (các bài của một khoá học theo tuần): giữ thứ tự, có ô tìm khi dài, không cần lọc.

## Cách kiểm
- Mở từng trang danh sách để đọc (blog, thư viện, khoá học): mỗi mục có nhãn phân loại thấy được.
- Danh sách quá 5 mục: có ô tìm với nhãn thấy được và chip lọc theo phân loại kèm số mục.
- Gõ một từ không dấu: ra đúng mục có từ đó. Tìm tới khi trống: có câu nói rõ và nút xem tất cả.
- Mở một bài bất kỳ, đọc tới cuối: có 2–3 mục liên quan cùng phân loại.
