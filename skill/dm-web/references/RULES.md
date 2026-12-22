<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# Quy tắc UI (103)

Đọc HẾT file này mỗi lần làm UI. Mỗi dòng là một quy tắc rút gọn; câu đầy đủ, ngoại lệ, demo Sai/Đúng và code ở `references/rules/<id>.md`. Dòng _[máy kiểm]_: lint-ui bắt được, hook báo ngay khi sửa file.
DESIGN.md của dự án ghi ngoại lệ thì ngoại lệ đó thắng, **trừ quy tắc [cố định]** (trợ năng: tương phản, bàn phím, focus, vùng bấm…): bắt buộc ở mọi dự án, DESIGN.md hay lời người dùng muốn bỏ thì nói rõ ảnh hưởng và đề xuất cách khác đạt cùng ý.

## Ý nghĩa màu
- **[bắt buộc]** Trạng thái cần chú ý hoặc đang chờ mình xử lý dùng cam hoặc vàng; không dùng đỏ, accent hay màu của trạng thái thường. → `attention-is-warm`
- [nên] Khoảng 90% màu trung tính, một màu nhấn cho thứ bấm được; gradient chỉ ở hero, banner, thẻ nổi bật. → `color-budget`
- **[cố định]** Chữ thường tương phản ≥ 4.5:1, chữ lớn ≥ 3:1; viền ô nhập, icon điều khiển, trạng thái ≥ 3:1; không dùng chữ xám nhạt. → `contrast-aa`
- **[bắt buộc]** Đã xong, đã hoàn thành: xanh lá kèm dấu tích hoặc chữ; không dùng màu thương hiệu hay màu nhấn để báo xong. → `green-means-done`
- **[bắt buộc]** Link home khác hẳn mục menu (màu riêng, tách khỏi danh sách); đã đăng nhập thì về trang đầu khu đang ở. → `home-link-distinct`
- **[cố định]** Màu không là dấu hiệu duy nhất: mỗi trạng thái một icon khác hình (✓ ! ◷ ✕), nghĩa hiện khi rê/focus hay ở chú giải. → `not-color-alone`
- [nên] Mỗi vùng (hero, thẻ, khối điều khiển, dialog) tối đa một nút chính dạng đặc; hành động khác là nút viền/chữ cạnh nó. → `one-primary-action`
- **[bắt buộc]** Đỏ chỉ cho lỗi, nguy hiểm, xoá; không làm màu nhấn, mục đang chọn hay trạng thái chờ. → `red-means-danger`

## Điều khiển & nhận biết
- [nên] Chọn ≥ 1 mục thì hiện thanh đầu danh sách: số đã chọn, Chọn tất cả, Bỏ chọn, hành động; xoá vẫn qua dialog nêu số mục. → `bulk-actions-bar`
- **[bắt buộc]** Điều khiển nằm sát thứ nó điều khiển; không thêm hàng riêng khi thứ đang hiện làm nút được (tên dự án = nút đổi). → `control-placement`
- **[bắt buộc]** Không dùng `<select>` gốc; dropdown tự vẽ (combobox + listbox), đủ bàn phím, trình đọc màn hình, giá trị qua input ẩn. _[máy kiểm]_ → `custom-dropdown`
- [nên] Khoá tạm: `aria-disabled` + bong bóng nói vì sao, cách mở; không có quyền thì ẩn; mục khoá xếp dưới mục mở. → `disabled-explains-why`
- **[bắt buộc]** Dialog/drawer/menu mở: focus vào trong, modal giữ Tab quay vòng; đóng: focus về nút mở, nút mất thì chỗ hợp lý kế tiếp. → `focus-return`
- **[cố định]** Mọi thao tác kéo, vuốt, chụm đều làm được bằng một lần bấm (nút, menu) và bằng bàn phím. → `gesture-has-alternative`
- **[cố định]** Mọi chức năng dùng được bằng phím: bấm được là `<button>`/`<a href>`, không `<div onClick>`; không tabindex dương. _[máy kiểm]_ → `keyboard-reachable`
- [nên] Điều hướng: `<a href>` có URL thật, trông như link; làm việc tại chỗ: `<button>`, trông như nút; không đổi vai. _[máy kiểm]_ → `link-vs-button`
- [nên] Hàng chỉ một việc chính: bấm cả hàng là làm, bỏ nút riêng; hover/focus thì nổi lên, hiện “Mở ›”. Nhiều việc thì giữ nút. → `row-opens-on-click`
- **[bắt buộc]** Vùng cuộn bị cắt ở đáy: mũi tên ↓ trong vòng tròn viền, dính đáy, bấm thì cuộn, nhích vài lần rồi đứng, ẩn khi gần cuối. → `scroll-more-hint`
- **[bắt buộc]** Phím tắt vẽ thành keycap (<kbd>), ở dòng gợi ý và tooltip, không gắn lên nút (trừ màn duyệt hàng loạt bằng phím). → `shortcut-as-keycap` _(câu chữ chưa duyệt)_
- [nên] Tooltip trong nhóm nút chỉ chờ ở cái đầu, rê sang nút kế hiện ngay; focus phím hiện ngay; cảm ứng có cách khác để xem. → `tooltip-delay-group`
- **[cố định]** Vùng bấm mọi nút, link, ô chọn ≥ 24×24 px (cảm ứng nhắm 44×44 pt); nới bằng lớp vô hình `::before`, không phóng to nút. → `touch-target-size`
- **[cố định]** Focus bàn phím luôn có vòng rõ (`:focus-visible`); xoá outline phải có thay thế; header dính, lớp phủ không che hết. _[máy kiểm]_ → `visible-focus`

## Icon
- [nên] Icon/emoji cạnh chữ cùng nghĩa bọc trong `aria-hidden="true"`; không ẩn icon trạng thái mang nghĩa hay thứ focus được. _[máy kiểm]_ → `decorative-icons-hidden`
- **[bắt buộc]** Mở web bên ngoài: icon quả địa cầu đầu, ↗ cuối. Điều hướng trong app không dùng hai dấu này. → `external-link-marked`
- **[bắt buộc]** Nút, mục menu, tab, tiêu đề có icon khi nhận ra ngay; nút chỉ có icon nằm sát thứ nó tác động; nút chính giữ chữ. → `icon-use`
- **[bắt buộc]** Nền tảng (YouTube, Facebook, TikTok…) luôn hiện bằng logo thật của nó, không dùng chip chữ hay chấm màu. → `real-brand-logos`

## Thứ bậc & định hướng
- **[bắt buộc]** Breadcrumb một hàng, dấu > rõ, có nút quay lại; tiêu đề ngay dưới thì chỉ ghi các trang cha. → `clear-breadcrumb`
- **[bắt buộc, có phần nên]** Mỗi trang đánh dấu đúng một mục menu đang ở, bằng màu trung tính (nền, chữ đậm hơn), không tô màu nhấn. → `current-item`
- **[cố định]** Chữ trông như tiêu đề dùng thẻ h1–h6 thật: h1 tên trang, h2 phần, h3 phần con, tránh nhảy cấp; cỡ chữ chỉnh bằng CSS. _[máy kiểm]_ → `headings-in-order`
- **[bắt buộc]** Điều khiển quan trọng nhất trang nổi bật, có nhãn, nhóm cùng hành động liên quan; không là dropdown trơn đứng một mình. → `key-control-prominent`
- [nên] Mọi trang và màn trạng thái (xong việc, rỗng, không tìm thấy) có ít nhất một lối đi tiếp rõ ràng ngay tại chỗ. → `no-dead-ends`
- [nên] h1 và `<title>` dùng đúng chữ của mục menu, link, nút đã dẫn tới; `<title>` đổi theo từng trang, kể cả app một trang. → `page-title-matches-nav`
- [nên] Có header dính thì đích link #neo đặt `scroll-margin-top` (hoặc `scroll-padding-top`) bằng chiều cao header cộng chút. → `scroll-margin-anchor`
- **[bắt buộc]** App đã đăng nhập: menu dọc bên trái, màn vừa là cột icon hẹp; điện thoại: thanh đáy tối đa 5 mục + Thêm. → `sidebar-app-nav`
- [nên] Bộ lọc, sắp xếp, tab, số trang, dialog deep link ghi vào URL; mỗi lần “sang màn khác” tạo một mục lịch sử cho Back. → `url-keeps-state`

## Ngôn ngữ & chữ
- [nên] Nhãn nút gọi tên hành động (“Lưu”, “Thêm kênh”); không dùng nhãn không phải hành động như “OK”, “Có”, “Đồng ý”, “Xong”. → `action-button-labels`
- [nên] Dùng “…” (U+2026), không gõ ba chấm; mục menu còn cần nhập/chọn thêm thì kết thúc bằng “…”, lệnh chạy ngay thì không. _[máy kiểm]_ → `ellipsis-char`
- **[bắt buộc]** Mọi input, textarea có placeholder là ví dụ cụ thể bắt đầu bằng “VD:”; không thay nhãn, không chỉ nhắc lại nhãn. _[máy kiểm]_ → `example-placeholder`
- [nên] Viết 1.234.567, 05/12/2026, 19:30, 2.450.000 ₫; số đi liền đơn vị; việc trong 7 ngày ghi “2 giờ trước”, kèm giờ đúng. _[máy kiểm]_ → `local-formats`
- **[bắt buộc]** Dự án tiếng Việt thì mọi nhãn, nút, placeholder, thông báo đều tiếng Việt; chỉ giữ nguyên tên thương hiệu, sản phẩm. _[máy kiểm]_ → `one-ui-language`
- [nên] Chữ giao diện dùng từ người dùng vẫn nói; không hiện mã trạng thái, ID nội bộ, null hay thuật ngữ kỹ thuật. → `plain-words`
- [nên] Tiêu đề, nút, tab, nhãn, thông báo viết hoa kiểu câu; không Hoa Mọi Chữ, không IN HOA, kể cả bằng text-transform. → `sentence-case`

## Form
- **[bắt buộc]** Ô trong form rộng, dài đồng nhất theo lưới cột, nhãn luôn trên ô; màn hẹp xếp một cột, không tràn, không cắt. → `aligned-form-grid`
- **[bắt buộc]** Ô giới hạn ký tự không cắt âm thầm: cho gõ/dán quá, báo đỏ phần vượt; đếm “Còn X ký tự” từ 75%, gần hết thì cam. → `char-limit-counter`
- [nên] Checkbox/radio có `<label>` gắn ô; chữ, ô và khoảng giữa là một vùng bấm liền; không đặt link hay nút trong nhãn. → `choice-label-hit-area`
- **[bắt buộc, có phần nên]** Rời ô mới báo lỗi, ngay dưới ô, nói cách sửa; gửi lỗi thì giữ mọi thứ đã nhập, đưa con trỏ tới ô sai. → `form-errors`
- **[bắt buộc, có phần nên]** Nút gửi luôn hiện, khoá khi thiếu ô bắt buộc và nói thiếu gì; đang gửi thì khoá, “Đang lưu…”; Enter gửi như bấm. _[máy kiểm]_ → `form-submit`
- **[bắt buộc, có phần nên]** Ô nhập khai đúng loại và autocomplete; ô mã, tên tài khoản tắt tự sửa, tự viết hoa. _[máy kiểm]_ → `input-types`
- **[cố định]** Không chặn dán ở ô nào; form đăng nhập để trình quản lý mật khẩu tự điền. _[máy kiểm]_ → `paste-and-autofill`
- **[bắt buộc]** Dấu * bắt buộc không dùng đỏ (dùng trung tính hoặc cam), chỉ để nhìn; bắt buộc báo bằng `required`/`aria-required`. → `required-mark-warm`

## Xác nhận xoá & sửa
- **[bắt buộc, có phần nên]** Xoá, lưu thay đổi hỏi lại bằng hộp thoại nói rõ mất, đổi gì; có hoàn tác thật thì làm ngay kèm nút Hoàn tác. _[máy kiểm]_ → `confirm-changes`
- **[bắt buộc]** Nút xoá hiện ngay trên từng mục, cạnh nút sửa, không giấu trong panel hay form sửa; bấm xoá vẫn mở dialog xác nhận. → `delete-on-item`
- **[bắt buộc]** Rời đi khi chưa lưu: alertdialog tự vẽ, focus “Ở lại”, “Bỏ thay đổi” đỏ; không dùng `confirm()`; chưa sửa thì không hỏi. → `unsaved-changes-guard`

## Phản hồi & trạng thái
- [nên] Mỗi màn hình mỗi lúc tối đa một chuyển động gây chú ý (lan, lắc, nhấp nháy); ăn mừng chỉ cho mốc thật, hiếm. → `attention-budget`
- [nên] Phần trang tải lỗi thì báo tại chỗ bằng lời thường + nút “Thử lại” đúng phần đó; giữ phần đã tải, không thay cả trang. → `error-state-retry`
- [nên] Bấm là phản hồi ngay; tải quá 300 ms hiện khung xương, giữ ≥ 300 ms; từ 10 giây có %, Huỷ; logo chờ: một chuyển động. → `loading-feedback`
- [nên] Thành công tự tắt (toast có vạch thời gian, rê chuột thì dừng); lỗi: khối đỏ role=alert ở lại, kèm cách sửa. → `success-fades-error-stays`
- **[bắt buộc]** Trạng thái chưa đạt/cảnh báo kèm cách xử lý tại chỗ: nút làm luôn, hoặc các bước hướng dẫn. → `warning-has-fix`

## Bộ lọc
- **[bắt buộc, có phần nên]** Danh sách quản lý: tìm không dấu, lọc, sắp xếp, bộ lọc một thanh có chip gỡ; danh sách để đọc có phân loại, tìm, lọc. _[kèm hiệu ứng `list-add-remove`]_ → `list-tools`

## Trang & tab
- **[bắt buộc]** Trang phân tích xếp từ trên xuống: insight → số chính → biểu đồ chính → phân rã → chi tiết/bảng. → `analytics-order`
- [nên] Chi tiết mục: drawer phải, danh sách vẫn bấm được; phức tạp: trang có URL; không dialog chồng dialog trừ alertdialog. → `detail-in-drawer`
- **[bắt buộc]** Form tạo mới/nhập liệu mở trong dialog, drawer hoặc trang riêng, không bung tại chỗ; URL hash mở thẳng dialog. _[máy kiểm]_ → `entry-form-in-dialog`
- **[bắt buộc]** Trang đầu app: việc nên làm tiếp (lý do + một nút) trước, rồi số liệu chính, rồi danh sách; không mở bằng lời chào. → `home-says-what-next`
- [nên] App cho khách có hướng dẫn người mới (video ngắn, chỉ từng bước), mở lại bằng nút Hướng dẫn; quản trị không tự bật. → `newcomer-guide`
- **[bắt buộc]** Màn hình: hình + số + nhãn, không giải thích lại số. Mở Chi tiết thì nói đủ: trạng thái, là gì, bình thường, cần làm. → `quiet-until-asked`
- **[bắt buộc]** Nhân sự, khách: hai cổng đăng nhập, hai phiên; trang công khai không link quản trị; hỏi sớm ai tạo admin đầu tiên. → `separate-staff-login`
- **[bắt buộc]** Mỗi tab hay trang trả lời một câu hỏi riêng và chỉ hiện đúng thứ nó cần; không lặp nội dung của tab khác. → `tab-own-content`

## Bảng & số liệu
- **[bắt buộc]** Số ước tính: một cách tính ở mọi chỗ; có lối mở “Cách tính” ghi từng bước với số thật, tính lại ra đúng kết quả. → `estimate-shows-method` _(câu chữ chưa duyệt)_
- [nên] Trục biểu đồ cột bắt đầu từ 0; tên chuỗi ghi cạnh đường, cột; chú giải chỉ khi không đặt vừa. → `honest-charts`
- [nên] Danh sách dài: “Xem thêm” hoặc phân trang, quay lại đúng chỗ; quá 50 dòng thì chia trang hoặc chỉ dựng phần đang thấy. → `long-lists`
- [nên] Bảng: cột số canh phải, chữ số rộng đều; tiêu đề cột dính khi cuộn; cột đang sắp xếp có mũi tên chỉ chiều. → `readable-tables`

## Bố cục, chữ & khoảng cách
- **[bắt buộc]** Trang chia khu vực rõ: logo, menu (chia nhóm, thu gọn được), đầu trang, nội dung; mỗi chủ đề một thẻ có tiêu đề. _[kèm hiệu ứng `sidebar-collapse`]_ → `clear-page-regions`
- [nên] Thành phần lặp lại (menu, hành động tạo chính, tìm kiếm, trợ giúp) cùng vị trí, cùng thứ tự, cùng tên trên mọi trang. → `consistent-placement`
- **[bắt buộc]** Khối cao theo nội dung, ít thì gom một hàng; trạng thái bình thường không cần làm gì thì ẩn; dòng vô mục đích thì bỏ. → `content-earns-space`
- [nên] Số đo lấy từ thang khai sẵn, không số lẻ, không z-index 9999; thẻ ≤ 3 cỡ chữ; chưa có thang chữ thì app 13, trang 15. _[máy kiểm]_ → `design-scales`
- **[bắt buộc]** Card hoặc tag cùng hàng, cùng lưới phải cao bằng nhau, số liệu canh đáy, bất kể nội dung dài hay ngắn. → `equal-height-cards`
- [nên] Nhãn tab, điều hướng, tiêu đề cột luôn ngang, không xoay 90°; hẹp thì rút gọn, icon kèm nhãn ngắn hoặc danh sách dọc. → `no-vertical-text-labels`
- [nên] Đoạn văn dài giữ 50–75 ký tự/dòng (tối đa 80) bằng max-width; màn rộng thì phần thừa là cột phụ có ích, không để trống. → `readable-line-length`
- **[cố định]** Ở 320 CSS px, mọi nội dung và chức năng dùng được không cuộn ngang; chỉ bảng dữ liệu, bản đồ, sơ đồ được cuộn hai chiều. → `reflow-320`
- [nên] Chữ người dùng nhập ổn khi ngắn, dài, trống; dài thì ≤ 2 dòng, bị cắt vẫn xem đủ; nhãn ngắn mình viết nằm một dòng. → `text-fits`
- [nên] Mobile: hành động chính ở nửa dưới (tầm ngón cái); nguy hiểm cấp trang tránh chỗ đó, không sát, không giống nút chính. → `thumb-zone-actions`

## Phong cách, chống na ná
- [nên] Landing: minh hoạ, thẻ màn đầu hiện lần lượt một lần rồi dừng; tiêu đề chính hiện ngay; reduced motion: khung cuối. → `landing-entrance-once`
- [nên] Landing: mỗi ý một hình + vài chữ, chữ dài để trang con; phần thuyết phục xong có nút chính ngay đó, cùng nhãn cả trang. → `landing-shows-and-asks`
- [nên] Trong app làm việc, không dùng glow để báo thứ bấm được hay quan trọng; dùng hình nút, tương phản. Landing được dùng. _[máy kiểm]_ → `no-glow-affordance`
- [nên] Màn rộng ít nội dung (đăng nhập, đầu trang) có hoạ tiết thương hiệu mờ ở nền; thẻ, nút, ô nhập giữ nền đặc. → `quiet-brand-backdrop`
- **[bắt buộc]** Nội dung cùng loại cùng một cách trên mọi trang; đổi một trang thì đổi hết; kiểu vẽ đã chọn áp cho mọi loại hình. → `same-content-same-look`

## Di động & chạm
- **[cố định]** Meta viewport không có `user-scalable=no` hay `maximum-scale` dưới 2; chỉ cần `width=device-width, initial-scale=1`. _[máy kiểm]_ → `allow-zoom`
- [nên] Trên điện thoại, chữ trong input, textarea có font-size ≥ 16px; không sửa việc iOS tự phóng to bằng cách chặn phóng to. _[máy kiểm]_ → `mobile-input-16px`
- [nên] Vùng cuộn trong dialog, drawer, bottom sheet, menu thả xuống đặt `overscroll-behavior: contain`. → `overscroll-contain`
- [nên] Trang `viewport-fit=cover` thì mọi thứ dính mép màn hình cộng `env(safe-area-inset-*)` vào padding hoặc vị trí. _[máy kiểm]_ → `safe-area-insets`

## Hiệu năng & tải trang
- [nên] Ảnh khai sẵn kích thước; ảnh dưới màn hình đầu tải sau, ảnh chính đầu trang tải trước. _[máy kiểm]_ → `image-loading`

## Banner & minh hoạ
- **[cố định]** Ảnh mang thông tin: alt nói thông tin đó; ảnh là link/nút: alt nói nơi đến hay việc làm; ảnh trang trí: `alt=""`. _[máy kiểm]_ → `alt-text-for-meaning`
- **[bắt buộc]** Minh hoạ trang trí (trừ banner đầu trang) đặt cạnh chữ, không chiếm cả hàng; màn hẹp ~20–30% bề ngang; luôn phụ dữ liệu. → `illustration-beside-text`
- **[bắt buộc]** Animation minh hoạ chạy một lần, dừng ở khung cuối, chỉ giữ chuyển động nghỉ rất nhẹ; reduced motion: hiện khung cuối. → `illustration-plays-once`
- **[bắt buộc]** Minh hoạ và demo không hiện số trông như dữ liệu thật (lượt xem, %, tiền); dùng thanh trừu tượng, skeleton hoặc mũi tên. → `no-fake-numbers`
- **[bắt buộc]** Banner đầu trang luôn hiện, không nút ẩn; màn rộng minh hoạ phải phủ kín chiều cao, mép trái mờ dần; màn hẹp: dải gọn. → `page-banner-always`
- **[bắt buộc]** Hình của chỉ số không mượn hình quen của chỉ số khác (pin đổ đầy = mức sạc). Không có hình đúng thì chỉ số + nhãn. → `picture-own-meaning`
- [nên] Chữ trên tranh cùng phong cách với tranh, nét viết tay trơn; chỉ tự vẽ font khi font có sẵn không hợp hay thiếu dấu. → `type-fits-artwork`

## Quy trình làm việc
- **[bắt buộc]** Chưa có logo, bảng màu: đưa 2–3 hướng nhận diện để chọn, ghi vào DESIGN.md, rồi mới dựng giao diện. → `brand-before-build`
- **[bắt buộc]** Mặc định làm luôn; /dm-web review, “tư vấn”, “khảo sát” hay DESIGN.md đặt tư vấn: chưa sửa code, chỉ sửa mục được duyệt. → `consult-before-changing`
- **[bắt buộc]** Bị chê lần đầu (cả nội dung): mock 2–3 phương án khác hướng, có một bản đơn giản nhất; không đoán từng bản. → `mock-options-on-reject`
- **[bắt buộc]** Được bảo bỏ thứ gì: gỡ hết mọi chỗ của đúng thứ đó, giữ phần bên cạnh; hai thứ tên gần giống thì hỏi trước. → `remove-exactly-what-asked`
- **[bắt buộc]** Quy tắc bị người dùng sửa, thiếu, mơ hồ hay chọi nhau: làm theo họ, ghi góp ý bằng scripts/report.mjs, báo một dòng. → `report-feedback-to-library`

