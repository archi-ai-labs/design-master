---
id: settings-apart-from-filters
name_vi: Tuỳ chọn hiển thị tách khỏi bộ lọc
rule: "Bộ lọc đổi tập dữ liệu đang xem; tuỳ chọn hiển thị (tự chạy, mật độ, chế độ xem thử) chỉ đổi cách trình bày. Gom tuỳ chọn hiển thị vào một menu riêng có icon ⚙, không đặt lẫn trong thanh lọc."
short: "Tuỳ chọn hiển thị (tự chạy, mật độ, chế độ xem thử) gom vào một menu riêng có icon ⚙, không đặt lẫn trong thanh bộ lọc."
group: filter
kind: pattern
strength: should
origin: proposed
components: [popover, list]
interaction: tap
autoplay:
  - [click, "[data-filter=channel]"]
  - [wait, 500]
  - [click, "[data-value=tiktok]"]
  - [wait, 1000]
  - [click, "[data-settings]"]
  - [wait, 500]
  - [click, "[data-opt=compact]"]
  - [wait, 1300]
  - [click, "[data-settings]"]
  - [wait, 800]
related: [compact-filter-bar, hide-inapplicable-filters, no-extra-control-row, custom-dropdown]
status: approved
review_note: ""
sources:
  - { title: "NN/g: Filters vs. Facets", url: "https://www.nngroup.com/articles/filters-vs-facets/" }
  - { title: "Material Design 3: Menus", url: "https://m3.material.io/components/menus/overview" }
  - { title: "Apple HIG: Toolbars", url: "https://developer.apple.com/design/human-interface-guidelines/toolbars" }
---
## Quy tắc
- **Bộ lọc** thu hẹp tập dữ liệu: trạng thái, nguồn, kênh, khoảng ngày. Đổi bộ lọc thì số kết quả đổi. Bộ lọc nằm trong thanh lọc theo `compact-filter-bar`.
- **Tuỳ chọn hiển thị** chỉ đổi cách trình bày cùng một dữ liệu: tự chạy demo, mật độ dòng, cột hiện/ẩn, xem thử chế độ giảm chuyển động, sắp xếp mặc định. Đổi tuỳ chọn thì số kết quả không đổi.
- Gom tuỳ chọn hiển thị vào **một menu "Hiển thị"** có icon ⚙, đặt ở cuối thanh, tách khỏi các bộ lọc.
- Menu ghi rõ trạng thái từng tuỳ chọn (công tắc hoặc dấu ✓). Tuỳ chọn đang khác mặc định thì nút ⚙ có chấm nhỏ để người dùng biết.

## Vì sao
Bộ lọc và tuỳ chọn hiển thị trả lời hai câu hỏi khác nhau: "xem những gì" và "xem ra sao". Đặt chung một hàng, chúng trông cùng loại, người dùng phải đọc từng nhãn để biết cái nào làm mất bớt kết quả. Thanh lọc cũng dài ra, chen thêm hàng, và bộ lọc thật bị chìm.

## Sai và đúng
**Sai:** Thanh lọc xếp "Kênh", "Trạng thái" cạnh hai ô tick "Hiện ảnh nhỏ", "Gọn" trông y hệt nhau, dài tới mức xuống hàng. Chọn Kênh TikTok thì 5 bài còn 2; tick "Gọn" thì danh sách đổi dáng nhưng vẫn 2 bài, phải thử mới biết.
**Đúng:** Một hàng: dropdown "Kênh", "Trạng thái", số bài, cuối hàng là nút "⚙ Hiển thị" mở menu chứa "Hiện ảnh nhỏ" và "Gọn". Bật "Gọn" thì danh sách gọn lại, số bài giữ nguyên, nút ⚙ có chấm vì khác mặc định.
**Tại sao khác:** Nhìn là biết đâu là bộ lọc (đổi số bài), đâu là cách xem. Thanh còn một hàng, và chấm trên ⚙ nhắc là cách xem đang khác mặc định.

## Ngoại lệ
- Chỉ có một tuỳ chọn hiển thị và nó dùng liên tục (vd. chuyển lưới/danh sách) thì để nút bật tắt có icon ngay trên thanh, không cần menu.
- Sắp xếp là một phần của bộ lọc khi người dùng đổi nó thường xuyên trong lúc tìm (trang sản phẩm): để dropdown "Sắp xếp" cạnh bộ lọc.

## Cách kiểm
- Với từng điều khiển trên thanh: đổi nó, số kết quả có đổi không? Không đổi mà vẫn nằm giữa các bộ lọc là sai.
- Thanh lọc chỉ một hàng ở màn rộng.
