<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# Quy tắc UI (85)

Đọc HẾT file này mỗi lần làm UI. Mỗi dòng là một quy tắc; chi tiết, ngoại lệ, demo Sai/Đúng và code ở `references/rules/<id>.md`.
DESIGN.md của dự án ghi ngoại lệ thì ngoại lệ đó thắng, **trừ quy tắc [cố định]** (trợ năng: tương phản, bàn phím, focus, vùng bấm…): bắt buộc ở mọi dự án, DESIGN.md hay lời người dùng muốn bỏ thì nói rõ ảnh hưởng và đề xuất cách khác đạt cùng ý.

## Ý nghĩa màu
- **[bắt buộc]** Trạng thái cần chú ý hoặc đang chờ mình xử lý (vd. Chờ duyệt) dùng cam hoặc vàng. Không dùng đỏ, không dùng màu accent hay màu giống các trạng thái thường. → `attention-is-warm`
- **[cố định]** Chữ thường đạt tương phản ≥ 4.5:1 với nền, chữ lớn ≥ 3:1. Viền ô nhập, icon điều khiển và trạng thái đạt ≥ 3:1. Không dùng chữ xám nhạt cho thanh lịch. → `contrast-aa`
- **[bắt buộc]** Link home/workspace cấp cao nhất phải khác hẳn các mục menu: có màu riêng, tách khỏi danh sách bên dưới, không trông như một mục menu nữa. → `home-link-distinct`
- [nên] Giao diện chuyên nghiệp, tiết chế: khoảng 90% là màu trung tính. Sự khác biệt đến từ cấu trúc và cách mã hoá trạng thái, không từ tô màu trang trí. → `mostly-neutral-color`
- **[cố định]** Màu không được là dấu hiệu duy nhất. Trạng thái dùng icon màu, mỗi trạng thái một hình (✓, !, ◷, ✕), gọn như chấm màu; nghĩa của nó giải thích khi rê chuột/focus hoặc trong chú giải. Không bắt buộc nhãn chữ. → `not-color-alone`
- [nên] Mỗi vùng (hero trang, thẻ, khối điều khiển, dialog) có tối đa một nút chính dạng đặc. Các hành động khác trong vùng là nút phụ (viền hoặc chữ), nhóm cạnh nút chính. → `one-primary-action`
- **[bắt buộc]** Đỏ chỉ dùng cho lỗi, cảnh báo nguy hiểm và hành động xoá. Không dùng đỏ làm màu nhấn, mục đang chọn hay trạng thái chờ. → `red-means-danger`
- **[bắt buộc]** Mục đang chọn (menu, tab) nhấn bằng màu trung tính: nền đậm hơn một bậc, icon và chữ đậm hơn. Không tô màu accent chói. → `selected-is-neutral`

## Điều khiển & nhận biết
- [nên] Chọn từ 1 mục trở lên thì hiện thanh hành động hàng loạt ở đầu danh sách: số đã chọn ("Đã chọn 3"), "Chọn tất cả", "Bỏ chọn" và các hành động. Xoá hàng loạt vẫn qua dialog xác nhận nói rõ số mục. → `bulk-actions-bar`
- **[bắt buộc]** Điều khiển đặt ngay cạnh thứ nó điều khiển (vd. ‹ Hôm nay › ở header lịch), không đặt ở hero cạnh tiêu đề trang. Hero chỉ chứa hành động tạo chính của trang. → `control-beside-target`
- **[bắt buộc]** Không dùng <select> gốc của trình duyệt. Dùng dropdown tự vẽ theo mẫu combobox + listbox, đủ bàn phím và trình đọc màn hình, gửi giá trị qua input ẩn. → `custom-dropdown`
- [nên] Điều khiển bị khoá tạm thời phải nói vì sao và làm gì để mở khoá, bằng bong bóng trên chính nó, hiện khi rê chuột hoặc focus, Esc tắt được. Dùng aria-disabled để nó vẫn nhận focus. Quyền không bao giờ có thì ẩn hẳn. → `disabled-explains-why`
- **[cố định]** Mọi thao tác kéo, vuốt, chụm đều làm được bằng một lần bấm (nút, menu) và bằng bàn phím. Cử chỉ chỉ là lối tắt, không phải đường duy nhất. → `gesture-has-alternative`
- **[cố định]** Mọi chức năng dùng được bằng bàn phím. Thứ có thể bấm là <button> hoặc <a href>, không phải <div onClick>. Thứ tự Tab theo thứ tự đọc; không dùng tabindex dương. → `keyboard-reachable`
- [nên] Đi tới trang hoặc địa chỉ khác dùng <a href> với URL thật, trông như link. Làm một việc tại chỗ (lưu, duyệt, mở dialog, xoá) dùng <button>, trông như nút. Không đổi vai cho nhau. → `link-vs-button`
- **[bắt buộc]** Không thêm một hàng chỉ để chứa điều khiển khi phần tử sẵn có làm được việc đó. Ví dụ: tên dự án chính là nút đổi dự án, chevron ngay sau chữ. → `no-extra-control-row`
- **[bắt buộc]** Icon điều khiển phải nhận ra ngay: ưu tiên chevron, mũi tên đơn giản hơn glyph mơ hồ như panel-left. Thu gọn sidebar là nút chevron tròn ở giữa mép sidebar, không phải icon nhỏ ở góc. → `recognizable-icons`
- **[cố định]** Mọi nút, link, ô chọn có vùng bấm ≥ 24×24 px (WCAG 2.5.8); màn cảm ứng nhắm 44×44 pt. Không phóng to nút, chỉ nới vùng bấm: nút nhìn vẫn nhỏ gọn, một lớp vô hình (::before) phủ rộng ra để nhận cú bấm. → `touch-target-size`
- **[cố định]** Phần tử đang nhận focus bàn phím luôn có vòng focus nhìn thấy rõ (:focus-visible). Không xoá outline mà không thay bằng gì. Focus không bị header dính hay lớp phủ che hết. → `visible-focus`

## Icon
- **[bắt buộc]** Mọi nút và tiêu đề section/card có icon, nếu icon nhận ra ngay; không có icon rõ nghĩa thì để chữ. Icon tự nói rõ thì bỏ chữ, giữ aria-label + title. CTA chính và chú giải giữ chữ. → `icon-first`
- **[bắt buộc]** Chỉ dùng nút chỉ có icon khi vị trí cho thấy rõ nó tác động vào đâu. Icon lẻ không rõ đối tượng (vd. Copy trôi dưới tiêu đề) là sai: đặt nó cạnh/trong đối tượng, hoặc thêm chữ. → `icon-near-object`
- **[bắt buộc]** Nền tảng (YouTube, Facebook, TikTok…) luôn hiện bằng logo thật của nó, không dùng chip chữ hay chấm màu. → `real-brand-logos`

## Thứ bậc & định hướng
- **[bắt buộc]** Breadcrumb là một hàng có dấu phân cách > rõ và dấu hiệu quay lại. Không phải các dòng chữ xám chồng lên nhau. → `clear-breadcrumb`
- [nên] Ở mọi trang, kể cả trang con và trang chi tiết, menu điều hướng đánh dấu đúng một mục: mục của trang này hoặc mục cha chứa nó. Đánh dấu bằng hình (theo selected-is-neutral) và aria-current. → `current-location-visible`
- **[cố định]** Chữ trông như tiêu đề phải là thẻ h1–h6 thật. h1 là tên trang, phần dùng h2, phần con h3, tránh nhảy cấp. Chọn cấp theo cấu trúc, chỉnh cỡ chữ bằng CSS. → `headings-in-order`
- **[bắt buộc]** Điều khiển quan trọng nhất trang (vd. trạng thái trong luồng duyệt) phải nổi bật, có nhãn, nhóm với hành động liên quan (duyệt, bước tiếp). Không phải dropdown trơn đứng một mình. → `key-control-prominent`
- [nên] Mọi trang và trạng thái cả màn hình (xong việc, kết quả rỗng, trang không tìm thấy, danh sách chưa có gì) có ít nhất một lối đi tiếp rõ ràng ngay tại chỗ: bước tiếp, về danh sách, xoá bộ lọc hoặc tạo mới. → `no-dead-ends`
- [nên] Tiêu đề trang (h1) và <title> dùng đúng chữ của mục menu, link hay nút đã dẫn tới trang đó. <title> đổi theo từng trang, kể cả trong app một trang. → `page-title-matches-nav`
- [nên] Bộ lọc, sắp xếp, tab, số trang và dialog mở bằng deep link được ghi vào URL. Mỗi thay đổi người dùng coi là 'sang màn khác' tạo một mục lịch sử, để Back trả về đúng trạng thái trước. → `url-keeps-state`

## Ngôn ngữ & chữ
- [nên] Chữ trên nút gọi tên hành động ("Đăng ngay", "Lưu"), thêm đối tượng khi ngữ cảnh chưa rõ ("Thêm kênh"). Không dùng nhãn không phải hành động như "OK", "Có", "Không", "Đồng ý", "Xong". → `action-button-labels`
- **[bắt buộc]** Mọi input và textarea có placeholder là một ví dụ cụ thể, bắt đầu bằng "VD:" (VD: @beecenter.edu). Placeholder không thay nhãn và không chỉ nhắc lại nhãn. → `example-placeholder`
- **[bắt buộc]** Thông báo lỗi nằm ngay dưới trường bị lỗi, màu đỏ kèm icon, nói rõ sai ở đâu và sửa thế nào. Không dùng câu chung chung như "Dữ liệu không hợp lệ" ở đầu trang. → `helpful-error-messages`
- **[bắt buộc]** Giao diện dùng một ngôn ngữ duy nhất. Dự án tiếng Việt thì mọi nhãn, nút, placeholder, thông báo đều tiếng Việt (Handle → Tên tài khoản, URL → Đường dẫn, Copy → Sao chép). Chỉ giữ nguyên tên thương hiệu, sản phẩm. → `one-ui-language`
- [nên] Chữ giao diện dùng từ người dùng vẫn nói về công việc của họ. Không hiện mã trạng thái (PENDING_REVIEW, Lỗi 500), ID nội bộ, null, hay thuật ngữ kỹ thuật (bản ghi, đồng bộ, token). → `plain-words`
- [nên] Mốc vừa xảy ra trong 7 ngày ghi tương đối ("2 giờ trước") bằng <time datetime>, rê chuột hoặc focus thì hiện thời điểm chính xác. Cũ hơn 7 ngày ghi ngày tuyệt đối theo vi-number-date-format. Lịch hẹn trong tương lai (giờ đăng bài) luôn ghi ngày giờ tuyệt đối. → `relative-time-with-exact`
- [nên] Tiêu đề, nút, tab, nhãn, thông báo viết hoa kiểu câu: chỉ hoa chữ đầu và tên riêng ("Tạo bài mới"). Không viết Hoa Mọi Chữ, không IN HOA cả câu, kể cả bằng text-transform. → `sentence-case`
- [nên] Có chỗ thì cho chữ dài xuống tối đa 2 dòng thay vì cắt. Chữ vẫn bị cắt bằng … thì xem được đầy đủ khi rê chuột và khi focus bằng bàn phím. Không cắt mất phần chữ dùng để phân biệt các mục với nhau. → `truncate-with-full-text`
- [nên] Giao diện tiếng Việt viết số 1.234.567 (chấm ngăn nghìn, phẩy thập phân), ngày dd/mm/yyyy, giờ 24h 19:30, tiền "2.450.000 ₫" (₫ sau số). Định dạng bằng Intl với locale vi-VN, không tự ghép chuỗi. → `vi-number-date-format`

## Form
- **[bắt buộc]** Các ô trong form rộng và dài đồng nhất, canh theo một lưới cột, nhãn luôn nằm trên ô. Responsive: màn hẹp xếp chồng gọn một cột, không tràn, không cắt. → `aligned-form-grid`
- **[bắt buộc]** Ô có giới hạn ký tự không cắt chữ âm thầm: vẫn cho gõ và dán quá giới hạn, báo đỏ phần vượt. Gợi ý nói trước giới hạn; bộ đếm "Còn X ký tự" hiện từ 75% giới hạn, gần hết thì cam. Trình đọc màn hình nghe bộ đếm khi ngừng gõ, không theo từng phím. → `char-limit-counter`
- **[bắt buộc]** Khi gửi form bị lỗi (lỗi kiểm tra hay lỗi máy chủ), giữ nguyên mọi giá trị người dùng đã nhập, cả ô đúng lẫn ô sai. Báo lỗi cạnh ô sai và đưa focus tới đó. Không reset form, không tải lại trang trắng, không để dòng lỗi đẩy nút đi. → `keep-input-on-error`
- **[bắt buộc]** Dấu * của trường bắt buộc không dùng đỏ, vì đỏ dành cho lỗi. Màu nào khác cũng được: trung tính (màu chữ phụ) hoặc màu "chờ xử lý" (cam). Dấu * chỉ để nhìn; trạng thái bắt buộc báo bằng required / aria-required. → `required-mark-warm`
- **[bắt buộc]** Ô nhập thông tin của người dùng khai autocomplete đúng mục đích (WCAG 1.3.5) và type/inputmode đúng loại: email, tel, số. Số tiền, số lượng dùng inputmode="numeric", không dùng type="number". → `right-input-type`
- **[bắt buộc]** Nút gửi/tạo chính luôn hiện nhưng bị khoá (aria-disabled, không dùng disabled) khi còn trường bắt buộc trống. Rê chuột hoặc Tab tới nút thì bong bóng nói "Còn thiếu: …". Bấm khi đang khoá: không gửi, focus tới ô thiếu đầu tiên. → `submit-after-required`
- [nên] Kiểm định dạng một ô khi người dùng rời ô đó, không báo lỗi khi họ đang gõ dở. Lỗi đã hiện thì kiểm lại mỗi lần gõ và tắt ngay khi đúng. Ô bắt buộc còn trống không báo lỗi: nút gửi bị khoá và bong bóng trên nút lo việc đó. → `validate-on-blur`

## Xác nhận xoá & sửa
- **[bắt buộc]** Xoá và lưu thay đổi đều phải qua dialog xác nhận (role=alertdialog) nói rõ cái gì sẽ mất hoặc đổi. Huỷ là focus mặc định. Không dùng confirm() của trình duyệt. → `confirm-delete-and-edit`
- **[bắt buộc]** Nút xoá hiện ngay trên từng mục (dòng, thẻ), cạnh nút sửa. Không giấu xoá trong panel hay form sửa. Bấm xoá vẫn mở dialog xác nhận. → `delete-on-item`
- [nên] Khi dự án đã chọn có hoàn tác thật (ghi trong DESIGN.md), xoá đảo ngược được thì làm ngay và hiện toast có nút Hoàn tác khoảng 6–8 giây, thay cho dialog. Việc không đảo ngược được hoặc ảnh hưởng lớn vẫn hỏi theo confirm-delete-and-edit. → `undo-instead-of-confirm`
- **[bắt buộc]** Rời trang, đóng drawer/dialog hay chuyển tab khi form có thay đổi chưa lưu thì hỏi bằng alertdialog tự vẽ: "Ở lại" là focus mặc định, "Bỏ thay đổi" màu đỏ. Chưa sửa gì thì không hỏi. Không dùng confirm(). → `unsaved-changes-guard`

## Phản hồi & trạng thái
- [nên] Trên một màn hình, tại một lúc, chỉ có tối đa một chuyển động gây chú ý (nhịp lan, lắc, nhấp nháy). Hiệu ứng ăn mừng chỉ cho mốc thật và hiếm, không cho thao tác hằng ngày. → `attention-budget`
- [nên] Bấm gửi form thì nút khoá ngay (không nhận bấm hay Enter lần hai), đổi chữ thành "Đang lưu…" kèm chỉ báo, giữ nguyên bề rộng. Lỗi thì mở lại nút và báo lỗi. Máy chủ cũng phải chặn gửi trùng. → `busy-submit`
- [nên] Một phần trang tải lỗi thì chỉ phần đó báo lỗi, ngay tại chỗ: nói bằng lời thường cái gì chưa tải được, kèm nút "Thử lại" tải lại đúng phần đó. Các phần đã tải giữ nguyên, không thay cả trang bằng trang lỗi. → `error-state-retry`
- **[cố định]** Chuyển động chỉ để giải thích thay đổi hoặc phản hồi thao tác. Bật giảm chuyển động thì giữ đổi độ mờ, màu; bỏ trượt, phóng to, parallax. Ra nhanh hơn vào. Lặp vô hạn chỉ cho chỉ báo đang chờ, idle rất nhẹ của minh hoạ, hoặc khi có nút tạm dừng. → `motion-has-purpose-and-respects-reduced`
- [nên] Mọi thao tác có phản hồi ngay tại chỗ bấm. Chờ quá 1 giây thì báo đang làm (vòng xoay, chữ "Đang …"). Chờ từ 10 giây trở lên thì hiện thanh phần trăm và nút Huỷ. → `response-time-feedback`
- [nên] Trang hoặc một phần trang đang tải hiện skeleton đúng hình nội dung sắp tới (cùng số dòng, cùng chỗ ảnh, chữ), ngay tại chỗ đó. Không dùng spinner che cả trang. Skeleton không chứa chữ hay số giả. → `skeleton-matches-layout`
- [nên] Báo thành công bằng một dòng nhẹ (role=status) tự tắt sau vài giây, không bắt bấm đóng. Báo lỗi bằng khối đỏ (role=alert) ở lại tới khi người dùng xử lý hoặc tự đóng, kèm cách sửa. Không báo lỗi bằng toast tự biến mất. → `success-fades-error-stays`

## Bộ lọc
- **[bắt buộc]** Bộ lọc gom vào một thanh: mỗi bộ lọc là dropdown có nhãn + icon riêng, lựa chọn kèm số lượng. Bộ lọc đang bật hiện thành chip gỡ được, kèm "Xoá bộ lọc". Không đổ mọi lựa chọn thành các hàng pill giống nhau. → `compact-filter-bar`
- [nên] Bộ lọc chỉ có nghĩa với một phạm vi (vd. lọc theo hệ thống chỉ cho hiệu ứng) thì chỉ hiện khi phạm vi đó đang xem. Không giữ cả nhóm bộ lọc mờ trên thanh chỉ để thanh không xê dịch. → `hide-inapplicable-filters`
- [nên] Bộ lọc đổi tập dữ liệu đang xem; tuỳ chọn hiển thị (tự chạy, mật độ, chế độ xem thử) chỉ đổi cách trình bày. Gom tuỳ chọn hiển thị vào một menu riêng có icon ⚙, không đặt lẫn trong thanh lọc. → `settings-apart-from-filters`

## Trang & tab
- **[bắt buộc]** Trang phân tích sắp từ trên xuống theo độ quan trọng: insight → số chính → biểu đồ chính → phân rã → chi tiết/bảng. → `analytics-order`
- [nên] Mở chi tiết một mục từ danh sách thì dùng drawer bên phải, danh sách vẫn thấy và bấm được. Chi tiết phức tạp (nhiều tab, nhiều section) thì dùng trang riêng có URL. Không mở dialog chồng dialog, trừ alertdialog xác nhận. → `detail-in-drawer`
- **[bắt buộc]** Form nhập liệu mở trong dialog hoặc drawer bằng một nút rõ ràng ("Cập nhật số liệu"), không nằm inline trên trang phân tích. Deep link vẫn chạy: URL hash mở thẳng dialog. → `entry-form-in-dialog`
- **[bắt buộc]** Mỗi tab hay trang trả lời một câu hỏi riêng và chỉ hiện đúng thứ nó cần. Không lặp nội dung của tab khác (trang Tăng trưởng không được giống trang Kênh). → `tab-own-content`

## Bảng & số liệu
- [nên] Trục giá trị của biểu đồ cột (ngang hay dọc) luôn bắt đầu từ 0. Cần phóng to khác biệt nhỏ thì đổi sang biểu đồ điểm hoặc đường, không cắt trục cột. → `bar-axis-from-zero`
- [nên] Biểu đồ nhiều chuỗi ghi tên chuỗi ngay cạnh đường hoặc cột của nó, cùng màu, thay cho chú giải đặt xa. Chỉ dùng chú giải khi nhãn trực tiếp không đặt vừa. → `chart-direct-labels`
- [nên] Danh sách dài trên trang có footer, hoặc người dùng sẽ mở từng mục rồi quay lại, dùng nút "Xem thêm" hoặc phân trang thay cho cuộn vô hạn. Mở một mục rồi Back thì danh sách còn đủ số mục đã tải và đúng chỗ đã cuộn. → `long-list-keeps-place`
- [nên] Cột số trong bảng canh phải, tiêu đề cột canh theo số, và dùng chữ số đều (font-variant-numeric: tabular-nums) để hàng đơn vị, hàng nghìn thẳng cột. → `numbers-right-aligned`
- [nên] Cột đang sắp xếp hiện mũi tên chỉ chiều (▲ tăng, ▼ giảm) ngay trong tiêu đề, và báo cho trình đọc màn hình bằng aria-sort trên đúng một th. Tiêu đề sắp xếp được là một button. → `sort-state-visible`
- [nên] Bảng dài hơn khung nhìn giữ dòng tiêu đề cột cố định ở mép trên khi cuộn (position: sticky), để đọc hàng nào cũng biết cột nào là gì. → `sticky-table-header`

## Bố cục, chữ & khoảng cách
- [nên] Thành phần lặp lại giữa các trang (menu, hành động tạo chính, tìm kiếm, trợ giúp) nằm cùng vị trí và cùng thứ tự trên mọi trang, gọi cùng một tên. Người dùng không phải tìm lại nút quen ở trang mới. → `consistent-placement`
- **[bắt buộc]** Card hoặc tag cùng hàng, cùng lưới phải cao bằng nhau, số liệu canh đáy, bất kể nội dung dài hay ngắn. → `equal-height-cards`
- [nên] Cỡ chữ lấy từ một thang cố định. Trong một thẻ hay một vùng màn hình dùng tối đa 3 cỡ; thứ bậc tạo bằng cỡ kết hợp độ đậm, không thêm cỡ mới cho mỗi loại chữ. → `limited-type-scale`
- [nên] Nhãn tab, mục điều hướng và tiêu đề cột luôn nằm ngang. Không xoay chữ 90° để nhét vừa cột hẹp; thiếu chỗ thì rút gọn nhãn, dùng icon có nhãn ngắn bên dưới, hoặc đổi sang danh sách dọc chữ ngang. → `no-vertical-text-labels`
- [nên] Đoạn văn dài giữ khoảng 50–75 ký tự mỗi dòng (không quá 80) bằng max-width. Màn rộng thì phần thừa bên phải là cột phụ có ích (mục lục trang, tóm tắt, việc cần làm), không để trống; màn hẹp thì cột phụ xuống dưới hoặc thu gọn. → `readable-line-length`
- **[cố định]** Ở bề rộng 320 CSS px (bằng 1280 px phóng to 400%), mọi nội dung và chức năng vẫn dùng được mà không phải cuộn ngang. Chỉ bảng dữ liệu, bản đồ, sơ đồ được cuộn hai chiều. → `reflow-320`
- [nên] Mọi khoảng cách lấy từ một thang cố định (token), và dùng khoảng cách để nhóm: thứ liên quan đứng gần, nhóm khác nhau cách xa hơn hẳn. Nhãn luôn gần thứ nó gọi tên hơn mọi thứ khác. → `spacing-scale`
- [nên] Trên mobile, hành động chính của màn hình nằm ở nửa dưới, trong tầm ngón cái (ví dụ thanh dưới cố định). Hành động nguy hiểm cấp trang (xoá cả bài, huỷ chiến dịch) không đặt ở chỗ ngón cái chạm nhiều nhất, không sát nút chính, không mang kiểu nút chính. → `thumb-zone-actions`

## Banner & minh hoạ
- **[cố định]** Ảnh mang thông tin có alt nói đúng thông tin đó; ảnh là liên kết hay nút có alt nói nơi đến hoặc việc nó làm; ảnh chỉ để trang trí có alt="" để trình đọc màn hình bỏ qua. → `alt-text-for-meaning`
- **[bắt buộc]** Minh hoạ trang trí (ngoài banner đầu trang) đặt cạnh chữ, không chiếm cả hàng. Màn hẹp giữ nhỏ, khoảng 20–30% bề ngang. Minh hoạ luôn phụ so với dữ liệu. → `illustration-beside-text`
- **[bắt buộc]** Animation minh hoạ chạy một lần rồi dừng ở khung cuối, chỉ giữ chuyển động nghỉ rất nhẹ. Không lặp lại cả câu chuyện. Reduced motion: hiện thẳng khung cuối. → `illustration-plays-once`
- **[bắt buộc]** Minh hoạ và demo không hiện số trông như dữ liệu thật (lượt xem, %, tiền). Dùng thanh trừu tượng, skeleton hoặc mũi tên. → `no-fake-numbers`
- **[bắt buộc]** Banner đầu trang luôn hiện, không có nút ẩn/hiện. Màn rộng: minh hoạ bên phải phủ kín chiều cao banner (cắt thay vì để khoảng trống), mép trái mờ dần vào nền. Màn hẹp: dải gọn. → `page-banner-always`

## Quy trình làm việc
- **[bắt buộc]** Mặc định làm luôn. Gọi /dm-web review, nói tư vấn hoặc khảo sát, hoặc DESIGN.md đặt Chế độ mặc định: tư vấn thì chưa sửa code: làm trang HTML đặt hiện tại cạnh đề xuất, người dùng duyệt từng mục, chỉ sửa mục được duyệt. → `consult-before-changing`
- **[bắt buộc]** Khi người dùng từ chối một chỉnh sửa (ví dụ kích thước), mock 2–3 phương án trực quan để họ chọn. Không đoán tiếp từng bản một. → `mock-options-on-reject`
- **[bắt buộc]** Người dùng sửa lại thứ làm theo quy tắc, nêu sở thích chưa có quy tắc, hoặc quy tắc mơ hồ, chọi nhau: vẫn làm theo lời họ, rồi ghi một góp ý bằng scripts/report.mjs và báo một dòng. Không chặn việc đang làm. → `report-feedback-to-library` _(câu chữ chưa duyệt)_

