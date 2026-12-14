<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# list-tools — Danh sách quản lý có tìm, lọc, sắp xếp
Bộ lọc · Mẫu giải pháp UX (pattern) · bắt buộc

> Danh sách quản lý có tìm không dấu, lọc và sắp xếp ngay từ bản đầu; việc cần xử lý lên trên. Bộ lọc gom một thanh, mỗi bộ lọc là dropdown kèm số lượng; đang bật thì hiện chip gỡ được. Danh sách để đọc có phân loại, tìm và lọc theo phân loại.

- **Liên quan:** `sort-state-visible`, `url-keeps-state`, `analytics-order`, `custom-dropdown`, `selected-is-neutral`, `recognizable-icons`, `filter-layout-shift`, `disabled-explains-why`, `no-extra-control-row`, `example-placeholder`, `no-dead-ends`


- **Luôn kèm hiệu ứng:** `references/effects/list-add-remove.md`

- **Code và lý do từng phần:** `references/rules/managed-list-tools.md` (bắt buộc), `references/rules/compact-filter-bar.md` (bắt buộc), `references/rules/hide-inapplicable-filters.md` (nên), `references/rules/settings-apart-from-filters.md` (nên), `references/rules/reader-lists-browsable.md` (nên)

## Quy tắc
**1. Danh sách quản lý phải tìm, lọc, sắp xếp được** (bắt buộc)

- **Tìm:** một ô tìm trên mọi trường người dùng hay nhớ (tên, email, số điện thoại, ghi chú). Gõ không dấu vẫn ra, khớp từ đầu mỗi từ.
- **Lọc:** ít nhất một bộ lọc theo tình trạng, vì đó là câu hỏi hằng ngày ("ai sắp hết hạn?"). Cách trình bày theo `compact-filter-bar`.
- **Sắp xếp:** mặc định đưa việc cần xử lý lên đầu; thêm tên và ngày. Cách trình bày theo `sort-state-visible`.
- **Không có kết quả** thì nói rõ và có nút xem lại tất cả. Luôn hiện số kết quả trên tổng số.
- Dựng ba thứ này một lần thành phần dùng chung, mọi danh sách trong sản phẩm dùng lại.

**2. Một thanh lọc gọn, không phải các hàng pill** (bắt buộc)

- **Một thanh lọc** trên đầu danh sách. Mỗi bộ lọc (Trạng thái, Kênh, Chiến dịch…) là một **dropdown tự vẽ** gồm icon riêng + nhãn, theo `custom-dropdown` (combobox + listbox, đủ bàn phím).
- Mỗi lựa chọn trong dropdown hiện **số lượng** canh phải, tính theo các bộ lọc khác đang bật, để người dùng biết chọn xong còn bao nhiêu mục.
- Bộ lọc đang bật hiện thành **chip** dưới thanh ("Kênh: TikTok ✕"). Bấm chip là gỡ bộ lọc đó. Có nút **"Xoá bộ lọc"** khi có ít nhất một bộ lọc bật.
- Các loại bộ lọc **phân biệt được bằng mắt**: mỗi loại một icon, chip mang tên loại hoặc icon loại.
- Dropdown đang có giá trị nhấn trung tính (viền đậm), không dùng màu nhấn chói (xem `selected-is-neutral`).
- Luôn hiện số kết quả ("4 bài").

**3. Bộ lọc không áp dụng thì ẩn, không để cả nhóm mờ** (nên)

- Thanh lọc chỉ hiện bộ lọc dùng được với phạm vi đang xem. Đổi phạm vi (tab, loại mục) thì bộ lọc không hợp biến mất; quay lại phạm vi cũ thì nó hiện lại với giá trị cũ.
- Bộ lọc đang có giá trị mà bị ẩn vì đổi phạm vi: giá trị vẫn giữ, chip của nó cũng ẩn theo, và không tính vào số kết quả của phạm vi mới.
- Ở phạm vi "Tất cả", bộ lọc riêng của một loại chỉ lọc loại đó và nói rõ trong nhãn ("Nguồn quy tắc").
- `disabled-explains-why` vẫn áp cho **một** điều khiển tạm thời chưa dùng được vì điều kiện người dùng sửa được ngay (chưa điền đủ form). Quy tắc này áp cho cả nhóm bộ lọc không bao giờ dùng được ở phạm vi hiện tại.

**4. Tuỳ chọn hiển thị tách khỏi bộ lọc** (nên)

- **Bộ lọc** thu hẹp tập dữ liệu: trạng thái, nguồn, kênh, khoảng ngày. Đổi bộ lọc thì số kết quả đổi. Bộ lọc nằm trong thanh lọc theo `compact-filter-bar`.
- **Tuỳ chọn hiển thị** chỉ đổi cách trình bày cùng một dữ liệu: tự chạy demo, mật độ dòng, cột hiện/ẩn, xem thử chế độ giảm chuyển động, sắp xếp mặc định. Đổi tuỳ chọn thì số kết quả không đổi.
- Gom tuỳ chọn hiển thị vào **một menu "Hiển thị"** có icon ⚙, đặt ở cuối thanh, tách khỏi các bộ lọc.
- Menu ghi rõ trạng thái từng tuỳ chọn (công tắc hoặc dấu ✓). Tuỳ chọn đang khác mặc định thì nút ⚙ có chấm nhỏ để người dùng biết.

**5. Danh sách để đọc có phân loại, tìm và lọc** (nên)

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
Người quản lý mở danh sách để tìm đúng một người hay một nhóm cần xử lý, không phải để đọc từ trên xuống.

Lọc, thêm hay xoá dòng thì danh sách dùng hiệu ứng `list-add-remove`. Lưới thẻ muốn dời mượt khi lọc thì dùng `filter-layout-shift`, tiết chế trong app quản lý.

## Sai và đúng
**Sai:** Tám viên nhãn giống nhau trên đầu, có viên mờ không bấm được. Muốn biết ai sắp hết hạn phải đọc từng dòng.
**Đúng:** Một ô tìm, một bộ lọc tình trạng, một nút sắp xếp; tuỳ chọn hiển thị nằm riêng ở ⚙. Người sắp hết hạn đứng trên cùng.
**Tại sao khác:** Câu hỏi hằng ngày trả lời bằng một lần bấm, dù danh sách có 10 hay 1.000 dòng.

## Ngoại lệ
**1. Danh sách quản lý phải tìm, lọc, sắp xếp được** (bắt buộc)

- Danh sách chắc chắn không quá 5 dòng: ẩn thanh công cụ, tự hiện khi dài hơn.
- Danh sách có thứ tự cố định mang ý nghĩa (các bước, các tuần của lộ trình): không cần sắp xếp, vẫn cần tìm khi dài.

**2. Một thanh lọc gọn, không phải các hàng pill** (bắt buộc)

- Chỉ một bộ lọc với 2–4 lựa chọn ngắn, dùng liên tục (ví dụ Tất cả / Của tôi): có thể dùng segmented control thay dropdown.
- Bộ lọc nhiều giá trị (chọn nhiều kênh cùng lúc): listbox `aria-multiselectable="true"`, mỗi giá trị đã chọn là một chip riêng.

**3. Bộ lọc không áp dụng thì ẩn, không để cả nhóm mờ** (nên)

- Bộ lọc tạm thời không có lựa chọn nào (vd. chưa có dữ liệu) nhưng vẫn thuộc phạm vi: giữ nó, nói "Chưa có" trong dropdown.
- Hệ thống mà bố cục thanh cố định là yêu cầu (vd. bảng điều khiển trên màn lớn treo tường) thì ghi ngoại lệ vào DESIGN.md.

**4. Tuỳ chọn hiển thị tách khỏi bộ lọc** (nên)

- Chỉ có một tuỳ chọn hiển thị và nó dùng liên tục (vd. chuyển lưới/danh sách) thì để nút bật tắt có icon ngay trên thanh, không cần menu.
- Sắp xếp là một phần của bộ lọc khi người dùng đổi nó thường xuyên trong lúc tìm (trang sản phẩm): để dropdown "Sắp xếp" cạnh bộ lọc.

**5. Danh sách để đọc có phân loại, tìm và lọc** (nên)

- Danh sách chỉ vài mục (5 trở xuống): vẫn hiện phân loại trên từng mục, chưa cần ô tìm và chip lọc.
- Danh sách chỉ có một phân loại: bỏ chip lọc, giữ ô tìm khi danh sách dài.
- Danh sách có thứ tự cố định mang ý nghĩa (các bài của một khoá học theo tuần): giữ thứ tự, có ô tìm khi dài, không cần lọc.

## Cách kiểm
**1. Danh sách quản lý phải tìm, lọc, sắp xếp được** (bắt buộc)

- Mở từng trang danh sách trong khu quản trị: đếm đủ ô tìm, bộ lọc tình trạng, sắp xếp.
- Gõ tên không dấu ("ha") ra đúng người ("Hà"), không ra người khác ("Thanh").
- Lọc tới khi trống: có câu nói rõ và nút xem tất cả.

**2. Một thanh lọc gọn, không phải các hàng pill** (bắt buộc)

- Đếm số hàng dành cho bộ lọc: một hàng dropdown, cộng một hàng chip khi có bộ lọc bật.
- Mỗi dropdown có icon và nhãn khác nhau; mỗi lựa chọn có số lượng.
- Bật hai bộ lọc: thấy hai chip và "Xoá bộ lọc". Bấm một chip chỉ gỡ bộ lọc đó; bấm "Xoá bộ lọc" gỡ hết.
- Bàn phím: Tab tới dropdown, ↓ mở, ↑↓ chọn, Enter áp dụng, Esc đóng; Tab tới chip, Enter gỡ.

**3. Bộ lọc không áp dụng thì ẩn, không để cả nhóm mờ** (nên)

- Chuyển qua từng phạm vi. Trên thanh có điều khiển nào mờ hoặc bấm không có tác dụng không? Có là sai.
- Đặt giá trị cho một bộ lọc riêng, đổi phạm vi rồi quay lại: giá trị vẫn còn.

**4. Tuỳ chọn hiển thị tách khỏi bộ lọc** (nên)

- Với từng điều khiển trên thanh: đổi nó, số kết quả có đổi không? Không đổi mà vẫn nằm giữa các bộ lọc là sai.
- Thanh lọc chỉ một hàng ở màn rộng.

**5. Danh sách để đọc có phân loại, tìm và lọc** (nên)

- Mở từng trang danh sách để đọc (blog, thư viện, khoá học): mỗi mục có nhãn phân loại thấy được.
- Danh sách quá 5 mục: có ô tìm với nhãn thấy được và chip lọc theo phân loại kèm số mục.
- Gõ một từ không dấu: ra đúng mục có từ đó. Tìm tới khi trống: có câu nói rõ và nút xem tất cả.
- Mở một bài bất kỳ, đọc tới cuối: có 2–3 mục liên quan cùng phân loại.

Nguồn: [Nielsen Norman Group — Data Tables: Four Major User Tasks](https://www.nngroup.com/articles/data-tables/) · [WAI-ARIA APG — Select-only combobox](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-select-only/) · [NN/g: Defining Helpful Filter Categories and Values](https://www.nngroup.com/articles/filter-categories-values/) · [NN/g: Applying Filters: Batch vs. Interactive](https://www.nngroup.com/articles/applying-filters/) · [NN/g: Filters vs. Facets](https://www.nngroup.com/articles/filters-vs-facets/) · [Material Design 3: Menus](https://m3.material.io/components/menus/overview) · [Apple HIG: Toolbars](https://developer.apple.com/design/human-interface-guidelines/toolbars)
