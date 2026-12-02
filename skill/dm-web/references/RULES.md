<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# Quy tắc UI (85)

Đọc HẾT file này mỗi lần làm UI. Mỗi dòng là một quy tắc rút gọn; câu đầy đủ, ngoại lệ, demo Sai/Đúng và code ở `references/rules/<id>.md`. Dòng _[máy kiểm]_: lint-ui bắt được, hook báo ngay khi sửa file.
DESIGN.md của dự án ghi ngoại lệ thì ngoại lệ đó thắng, **trừ quy tắc [cố định]** (trợ năng: tương phản, bàn phím, focus, vùng bấm…): bắt buộc ở mọi dự án, DESIGN.md hay lời người dùng muốn bỏ thì nói rõ ảnh hưởng và đề xuất cách khác đạt cùng ý.

## Ý nghĩa màu
- **[bắt buộc]** Trạng thái cần chú ý hoặc đang chờ mình xử lý dùng cam hoặc vàng; không dùng đỏ, accent hay màu của trạng thái thường. → `attention-is-warm`
- **[cố định]** Chữ thường tương phản ≥ 4.5:1, chữ lớn ≥ 3:1; viền ô nhập, icon điều khiển, trạng thái ≥ 3:1; không dùng chữ xám nhạt. → `contrast-aa`
- **[bắt buộc]** Link home/workspace cấp cao nhất khác hẳn mục menu: màu riêng, tách khỏi danh sách, không trông như một mục menu. → `home-link-distinct`
- [nên] Khoảng 90% giao diện là màu trung tính; khác biệt đến từ cấu trúc và mã hoá trạng thái, không từ tô màu trang trí. → `mostly-neutral-color`
- **[cố định]** Màu không là dấu hiệu duy nhất: mỗi trạng thái một icon khác hình (✓ ! ◷ ✕), nghĩa hiện khi rê/focus hay ở chú giải. → `not-color-alone`
- [nên] Mỗi vùng (hero, thẻ, khối điều khiển, dialog) tối đa một nút chính dạng đặc; hành động khác là nút viền/chữ cạnh nó. → `one-primary-action`
- **[bắt buộc]** Đỏ chỉ cho lỗi, nguy hiểm, xoá; không làm màu nhấn, mục đang chọn hay trạng thái chờ. → `red-means-danger`
- **[bắt buộc]** Mục đang chọn (menu, tab) nhấn bằng màu trung tính: nền đậm hơn một bậc, icon và chữ đậm hơn; không tô màu accent chói. → `selected-is-neutral`

## Điều khiển & nhận biết
- [nên] Chọn ≥ 1 mục thì hiện thanh đầu danh sách: số đã chọn, Chọn tất cả, Bỏ chọn, hành động; xoá vẫn qua dialog nêu số mục. → `bulk-actions-bar`
- **[bắt buộc]** Điều khiển đặt ngay cạnh thứ nó điều khiển, không đặt ở hero cạnh tiêu đề; hero chỉ chứa hành động tạo chính của trang. → `control-beside-target`
- **[bắt buộc]** Không dùng `<select>` gốc; dropdown tự vẽ (combobox + listbox), đủ bàn phím, trình đọc màn hình, giá trị qua input ẩn. _[máy kiểm]_ → `custom-dropdown`
- [nên] Khoá tạm: `aria-disabled` + bong bóng khi rê/focus (Esc tắt) nói vì sao, cách mở; quyền không bao giờ có thì ẩn hẳn. → `disabled-explains-why`
- **[cố định]** Mọi thao tác kéo, vuốt, chụm đều làm được bằng một lần bấm (nút, menu) và bằng bàn phím. → `gesture-has-alternative`
- **[cố định]** Mọi chức năng dùng được bằng phím: bấm được là `<button>`/`<a href>`, không `<div onClick>`; không tabindex dương. _[máy kiểm]_ → `keyboard-reachable`
- [nên] Điều hướng: `<a href>` có URL thật, trông như link; làm việc tại chỗ: `<button>`, trông như nút; không đổi vai. _[máy kiểm]_ → `link-vs-button`
- **[bắt buộc]** Không thêm một hàng chỉ để chứa điều khiển khi phần tử sẵn có làm được việc đó. → `no-extra-control-row`
- **[bắt buộc]** Icon điều khiển phải nhận ra ngay, ưu tiên chevron, mũi tên hơn glyph mơ hồ; thu gọn sidebar là chevron tròn giữa mép. → `recognizable-icons`
- **[cố định]** Vùng bấm mọi nút, link, ô chọn ≥ 24×24 px (cảm ứng nhắm 44×44 pt); nới bằng lớp vô hình `::before`, không phóng to nút. → `touch-target-size`
- **[cố định]** Focus bàn phím luôn có vòng rõ (`:focus-visible`); xoá outline phải có thay thế; header dính, lớp phủ không che hết. _[máy kiểm]_ → `visible-focus`

## Icon
- **[bắt buộc]** Mọi nút, tiêu đề section/card có icon nếu dễ nhận; icon tự rõ: bỏ chữ, giữ aria-label + title, trừ CTA chính, chú giải. → `icon-first`
- **[bắt buộc]** Chỉ dùng nút chỉ có icon khi vị trí cho rõ nó tác động vào đâu; không thì đặt cạnh/trong đối tượng hoặc thêm chữ. → `icon-near-object`
- **[bắt buộc]** Nền tảng (YouTube, Facebook, TikTok…) luôn hiện bằng logo thật của nó, không dùng chip chữ hay chấm màu. → `real-brand-logos`

## Thứ bậc & định hướng
- **[bắt buộc]** Breadcrumb là một hàng có dấu phân cách > rõ và dấu hiệu quay lại, không phải các dòng chữ xám chồng nhau. → `clear-breadcrumb`
- [nên] Mọi trang, kể cả trang con/chi tiết, menu đánh dấu đúng một mục (của trang hoặc mục cha) bằng hình và `aria-current`. → `current-location-visible`
- **[cố định]** Chữ trông như tiêu đề dùng thẻ h1–h6 thật: h1 tên trang, h2 phần, h3 phần con, tránh nhảy cấp; cỡ chữ chỉnh bằng CSS. _[máy kiểm]_ → `headings-in-order`
- **[bắt buộc]** Điều khiển quan trọng nhất trang nổi bật, có nhãn, nhóm cùng hành động liên quan; không là dropdown trơn đứng một mình. → `key-control-prominent`
- [nên] Mọi trang và màn trạng thái (xong việc, rỗng, không tìm thấy) có ít nhất một lối đi tiếp rõ ràng ngay tại chỗ. → `no-dead-ends`
- [nên] h1 và `<title>` dùng đúng chữ của mục menu, link, nút đã dẫn tới; `<title>` đổi theo từng trang, kể cả app một trang. → `page-title-matches-nav`
- [nên] Bộ lọc, sắp xếp, tab, số trang, dialog deep link ghi vào URL; mỗi lần “sang màn khác” tạo một mục lịch sử cho Back. → `url-keeps-state`

## Ngôn ngữ & chữ
- [nên] Nhãn nút gọi tên hành động (“Lưu”, “Thêm kênh”); không dùng nhãn không phải hành động như “OK”, “Có”, “Đồng ý”, “Xong”. → `action-button-labels`
- **[bắt buộc]** Mọi input, textarea có placeholder là ví dụ cụ thể bắt đầu bằng “VD:”; không thay nhãn, không chỉ nhắc lại nhãn. _[máy kiểm]_ → `example-placeholder`
- **[bắt buộc]** Lỗi nằm ngay dưới trường bị lỗi, đỏ kèm icon, nói sai ở đâu và sửa thế nào; không dùng câu chung chung ở đầu trang. → `helpful-error-messages`
- **[bắt buộc]** Dự án tiếng Việt thì mọi nhãn, nút, placeholder, thông báo đều tiếng Việt; chỉ giữ nguyên tên thương hiệu, sản phẩm. _[máy kiểm]_ → `one-ui-language`
- [nên] Chữ giao diện dùng từ người dùng vẫn nói; không hiện mã trạng thái, ID nội bộ, null hay thuật ngữ kỹ thuật. → `plain-words`
- [nên] Mốc trong 7 ngày ghi tương đối, rê/focus hiện giờ chính xác; cũ hơn: ngày tuyệt đối; giờ hẹn tương lai luôn tuyệt đối. → `relative-time-with-exact`
- [nên] Tiêu đề, nút, tab, nhãn, thông báo viết hoa kiểu câu; không Hoa Mọi Chữ, không IN HOA, kể cả bằng text-transform. → `sentence-case`
- [nên] Chữ dài ưu tiên xuống tối đa 2 dòng; bị cắt bằng … thì hiện đủ khi rê và focus; không cắt phần chữ phân biệt các mục. → `truncate-with-full-text`
- [nên] Tiếng Việt: số 1.234.567, ngày dd/mm/yyyy, giờ 24h, tiền “2.450.000 ₫”; định dạng bằng Intl vi-VN, không tự ghép chuỗi. _[máy kiểm]_ → `vi-number-date-format`

## Form
- **[bắt buộc]** Ô trong form rộng, dài đồng nhất theo lưới cột, nhãn luôn trên ô; màn hẹp xếp một cột, không tràn, không cắt. → `aligned-form-grid`
- **[bắt buộc]** Ô giới hạn ký tự không cắt âm thầm: cho gõ/dán quá, báo đỏ phần vượt; đếm “Còn X ký tự” từ 75%, gần hết thì cam. → `char-limit-counter`
- **[bắt buộc]** Gửi form lỗi thì giữ mọi giá trị đã nhập, báo lỗi cạnh ô sai, focus tới đó; không reset form, không tải lại trang trắng. → `keep-input-on-error`
- **[bắt buộc]** Dấu * bắt buộc không dùng đỏ (dùng trung tính hoặc cam), chỉ để nhìn; bắt buộc báo bằng `required`/`aria-required`. → `required-mark-warm`
- **[bắt buộc]** Ô nhập khai đúng autocomplete, type/inputmode; tiền, số lượng dùng `inputmode="numeric"`, không `type="number"`. _[máy kiểm]_ → `right-input-type`
- **[bắt buộc]** Nút gửi luôn hiện, khoá bằng `aria-disabled` (không `disabled`) khi còn ô bắt buộc trống; bong bóng “Còn thiếu: …”. _[máy kiểm]_ → `submit-after-required`
- [nên] Kiểm định dạng khi rời ô, không khi gõ dở; lỗi đã hiện thì kiểm lại khi gõ, đúng là tắt; ô bắt buộc trống không báo lỗi. → `validate-on-blur`

## Xác nhận xoá & sửa
- **[bắt buộc]** Xoá và lưu thay đổi qua dialog `role=alertdialog` nói rõ cái gì mất/đổi; Huỷ là focus mặc định; không dùng `confirm()`. _[máy kiểm]_ → `confirm-delete-and-edit`
- **[bắt buộc]** Nút xoá hiện ngay trên từng mục, cạnh nút sửa, không giấu trong panel hay form sửa; bấm xoá vẫn mở dialog xác nhận. → `delete-on-item`
- [nên] Có hoàn tác (DESIGN.md): xoá đảo ngược được làm ngay + toast Hoàn tác 6–8 giây; mất hẳn hay ảnh hưởng lớn vẫn hỏi. → `undo-instead-of-confirm`
- **[bắt buộc]** Rời đi khi chưa lưu: alertdialog tự vẽ, focus “Ở lại”, “Bỏ thay đổi” đỏ; không dùng `confirm()`; chưa sửa thì không hỏi. → `unsaved-changes-guard`

## Phản hồi & trạng thái
- [nên] Mỗi màn hình mỗi lúc tối đa một chuyển động gây chú ý (lan, lắc, nhấp nháy); ăn mừng chỉ cho mốc thật, hiếm. → `attention-budget`
- [nên] Bấm gửi thì khoá nút ngay (cả Enter), đổi “Đang lưu…” kèm chỉ báo, giữ bề rộng; lỗi thì mở lại; máy chủ cũng chặn trùng. → `busy-submit`
- [nên] Phần trang tải lỗi thì báo tại chỗ bằng lời thường + nút “Thử lại” đúng phần đó; giữ phần đã tải, không thay cả trang. → `error-state-retry`
- **[cố định]** Chuyển động chỉ để giải thích thay đổi, phản hồi; giảm chuyển động thì bỏ trượt, phóng to, parallax; ra nhanh hơn vào. → `motion-has-purpose-and-respects-reduced`
- [nên] Mọi thao tác phản hồi ngay tại chỗ bấm; chờ quá 1 giây báo đang làm; từ 10 giây hiện thanh phần trăm và nút Huỷ. → `response-time-feedback`
- [nên] Đang tải thì hiện skeleton đúng hình nội dung ngay tại chỗ; không spinner che cả trang; skeleton không có chữ, số giả. → `skeleton-matches-layout`
- [nên] Thành công: dòng nhẹ role=status tự tắt; lỗi: khối đỏ role=alert ở lại, kèm cách sửa; không báo lỗi bằng toast tự tắt. → `success-fades-error-stays`

## Bộ lọc
- **[bắt buộc]** Bộ lọc gom một thanh: mỗi cái là dropdown có nhãn + icon, lựa chọn kèm số; lọc đang bật là chip gỡ được + “Xoá bộ lọc”. → `compact-filter-bar`
- [nên] Bộ lọc chỉ có nghĩa với một phạm vi thì chỉ hiện khi đang xem phạm vi đó; không giữ bộ lọc mờ cho thanh khỏi xê dịch. → `hide-inapplicable-filters`
- [nên] Tuỳ chọn hiển thị (tự chạy, mật độ, chế độ xem thử) gom vào một menu riêng có icon ⚙, không đặt lẫn trong thanh bộ lọc. → `settings-apart-from-filters`

## Trang & tab
- **[bắt buộc]** Trang phân tích xếp từ trên xuống: insight → số chính → biểu đồ chính → phân rã → chi tiết/bảng. → `analytics-order`
- [nên] Chi tiết mục: drawer phải, danh sách vẫn bấm được; phức tạp: trang có URL; không dialog chồng dialog trừ alertdialog. → `detail-in-drawer`
- **[bắt buộc]** Form tạo mới/nhập liệu mở trong dialog, drawer hoặc trang riêng, không bung tại chỗ; URL hash mở thẳng dialog. _[máy kiểm]_ → `entry-form-in-dialog`
- **[bắt buộc]** Mỗi tab hay trang trả lời một câu hỏi riêng và chỉ hiện đúng thứ nó cần; không lặp nội dung của tab khác. → `tab-own-content`

## Bảng & số liệu
- [nên] Trục giá trị biểu đồ cột luôn bắt đầu từ 0; cần phóng khác biệt nhỏ thì đổi sang biểu đồ điểm/đường, không cắt trục. → `bar-axis-from-zero`
- [nên] Biểu đồ nhiều chuỗi ghi tên chuỗi ngay cạnh đường/cột của nó, cùng màu; chỉ dùng chú giải khi nhãn trực tiếp không vừa. → `chart-direct-labels`
- [nên] Danh sách dài (có footer, hay mở mục rồi quay lại): “Xem thêm”/phân trang, không cuộn vô hạn; Back giữ số mục, chỗ cuộn. → `long-list-keeps-place`
- [nên] Cột số trong bảng canh phải, tiêu đề cột canh theo số, dùng `font-variant-numeric: tabular-nums`. → `numbers-right-aligned`
- [nên] Cột đang sắp xếp hiện ▲/▼ trong tiêu đề và `aria-sort` trên đúng một th; tiêu đề sắp xếp được là một `<button>`. → `sort-state-visible`
- [nên] Bảng dài hơn khung nhìn giữ dòng tiêu đề cột dính ở mép trên khi cuộn (`position: sticky`). → `sticky-table-header`

## Bố cục, chữ & khoảng cách
- [nên] Thành phần lặp lại (menu, hành động tạo chính, tìm kiếm, trợ giúp) cùng vị trí, cùng thứ tự, cùng tên trên mọi trang. → `consistent-placement`
- **[bắt buộc]** Card hoặc tag cùng hàng, cùng lưới phải cao bằng nhau, số liệu canh đáy, bất kể nội dung dài hay ngắn. → `equal-height-cards`
- [nên] Cỡ chữ lấy từ một thang cố định; mỗi thẻ hay vùng tối đa 3 cỡ; thứ bậc tạo bằng cỡ kết hợp độ đậm, không thêm cỡ mới. → `limited-type-scale`
- [nên] Nhãn tab, điều hướng, tiêu đề cột luôn ngang, không xoay 90°; hẹp thì rút gọn, icon kèm nhãn ngắn hoặc danh sách dọc. → `no-vertical-text-labels`
- [nên] Đoạn văn dài giữ 50–75 ký tự/dòng (tối đa 80) bằng max-width; màn rộng thì phần thừa là cột phụ có ích, không để trống. → `readable-line-length`
- **[cố định]** Ở 320 CSS px, mọi nội dung và chức năng dùng được không cuộn ngang; chỉ bảng dữ liệu, bản đồ, sơ đồ được cuộn hai chiều. → `reflow-320`
- [nên] Mọi khoảng cách lấy từ thang token và dùng để nhóm: liên quan thì gần, khác nhóm xa hẳn; nhãn gần thứ nó gọi tên nhất. → `spacing-scale`
- [nên] Mobile: hành động chính ở nửa dưới (tầm ngón cái); nguy hiểm cấp trang tránh chỗ đó, không sát, không giống nút chính. → `thumb-zone-actions`

## Banner & minh hoạ
- **[cố định]** Ảnh mang thông tin: alt nói thông tin đó; ảnh là link/nút: alt nói nơi đến hay việc làm; ảnh trang trí: `alt=""`. _[máy kiểm]_ → `alt-text-for-meaning`
- **[bắt buộc]** Minh hoạ trang trí (trừ banner đầu trang) đặt cạnh chữ, không chiếm cả hàng; màn hẹp ~20–30% bề ngang; luôn phụ dữ liệu. → `illustration-beside-text`
- **[bắt buộc]** Animation minh hoạ chạy một lần, dừng ở khung cuối, chỉ giữ chuyển động nghỉ rất nhẹ; reduced motion: hiện khung cuối. → `illustration-plays-once`
- **[bắt buộc]** Minh hoạ và demo không hiện số trông như dữ liệu thật (lượt xem, %, tiền); dùng thanh trừu tượng, skeleton hoặc mũi tên. → `no-fake-numbers`
- **[bắt buộc]** Banner đầu trang luôn hiện, không nút ẩn; màn rộng minh hoạ phải phủ kín chiều cao, mép trái mờ dần; màn hẹp: dải gọn. → `page-banner-always`

## Quy trình làm việc
- **[bắt buộc]** Mặc định làm luôn; /dm-web review, “tư vấn”, “khảo sát” hay DESIGN.md đặt tư vấn: chưa sửa code, chỉ sửa mục được duyệt. → `consult-before-changing`
- **[bắt buộc]** Khi người dùng từ chối một chỉnh sửa, mock 2–3 phương án trực quan để họ chọn; không đoán tiếp từng bản một. → `mock-options-on-reject`
- **[bắt buộc]** Quy tắc bị người dùng sửa, thiếu, mơ hồ hay chọi nhau: làm theo họ, ghi góp ý bằng scripts/report.mjs, báo một dòng. → `report-feedback-to-library` _(câu chữ chưa duyệt)_

