---
id: hide-inapplicable-filters
name_vi: Bộ lọc không áp dụng thì ẩn, không để cả nhóm mờ
rule: "Bộ lọc chỉ có nghĩa với một phạm vi (vd. lọc theo hệ thống chỉ cho hiệu ứng) thì chỉ hiện khi phạm vi đó đang xem. Không giữ cả nhóm bộ lọc mờ trên thanh chỉ để thanh không xê dịch."
short: "Bộ lọc chỉ có nghĩa với một phạm vi thì chỉ hiện khi đang xem phạm vi đó; không giữ bộ lọc mờ cho thanh khỏi xê dịch."
group: filter
kind: pattern
strength: should
origin: proposed
components: [popover, list]
interaction: tap
autoplay:
  - [click, "[data-type=video]"]
  - [wait, 500]
  - [click, "[data-filter=duration]"]
  - [wait, 500]
  - [click, "[data-value=duoi-1-phut]"]
  - [wait, 900]
  - [click, "[data-type=posts]"]
  - [hover, "[data-filter=duration]"]
  - [wait, 1100]
  - [leave, "[data-filter=duration]"]
  - [click, "[data-type=video]"]
  - [wait, 1000]
related: [compact-filter-bar, settings-apart-from-filters, disabled-explains-why]
status: approved
review_note: ""
sources:
  - { title: "NN/g: Defining Helpful Filter Categories and Values", url: "https://www.nngroup.com/articles/filter-categories-values/" }
  - { title: "NN/g: Applying Filters: Batch vs. Interactive", url: "https://www.nngroup.com/articles/applying-filters/" }
---
## Quy tắc
- Thanh lọc chỉ hiện bộ lọc dùng được với phạm vi đang xem. Đổi phạm vi (tab, loại mục) thì bộ lọc không hợp biến mất; quay lại phạm vi cũ thì nó hiện lại với giá trị cũ.
- Bộ lọc đang có giá trị mà bị ẩn vì đổi phạm vi: giá trị vẫn giữ, chip của nó cũng ẩn theo, và không tính vào số kết quả của phạm vi mới.
- Ở phạm vi "Tất cả", bộ lọc riêng của một loại chỉ lọc loại đó và nói rõ trong nhãn ("Nguồn quy tắc").
- `disabled-explains-why` vẫn áp cho **một** điều khiển tạm thời chưa dùng được vì điều kiện người dùng sửa được ngay (chưa điền đủ form). Quy tắc này áp cho cả nhóm bộ lọc không bao giờ dùng được ở phạm vi hiện tại.

## Vì sao
Một hàng bộ lọc mờ chiếm chỗ mà không làm được gì, lại kéo mắt vì nó khác màu. Người dùng phải đọc để biết vì sao nó mờ, rồi bỏ qua nó mỗi lần nhìn thanh. Bộ lọc nào hiện ra thì phải bấm được: đó là cách người dùng hiểu thanh lọc nói gì về dữ liệu đang xem.

## Sai và đúng
**Sai:** Đang xem "Bài viết", ô "Thời lượng" (chỉ dùng cho Video) vẫn nằm trên thanh, mờ đi; rê chuột mới hiện "Chỉ dùng khi xem Video". Chọn "Dưới 1 phút" ở Video rồi quay lại Bài viết, ô mờ vẫn ghi "Dưới 1 phút", không rõ còn lọc hay không.
**Đúng:** Đang xem "Bài viết", thanh chỉ có "Kênh". Chuyển sang "Video" thì "Thời lượng" hiện ra ngay cạnh "Kênh"; chọn "Dưới 1 phút", qua Bài viết rồi quay lại, ô vẫn giữ "Dưới 1 phút" và số video vẫn là 2.
**Tại sao khác:** Mọi ô trên thanh đều bấm được và đều nói về dữ liệu đang xem. Không còn ô mờ phải đọc rồi bỏ qua, và giá trị không mất khi đổi qua lại.

## Ngoại lệ
- Bộ lọc tạm thời không có lựa chọn nào (vd. chưa có dữ liệu) nhưng vẫn thuộc phạm vi: giữ nó, nói "Chưa có" trong dropdown.
- Hệ thống mà bố cục thanh cố định là yêu cầu (vd. bảng điều khiển trên màn lớn treo tường) thì ghi ngoại lệ vào DESIGN.md.

## Cách kiểm
- Chuyển qua từng phạm vi. Trên thanh có điều khiển nào mờ hoặc bấm không có tác dụng không? Có là sai.
- Đặt giá trị cho một bộ lọc riêng, đổi phạm vi rồi quay lại: giá trị vẫn còn.
