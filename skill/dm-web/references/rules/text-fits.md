<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# text-fits — Chữ dài hay ngắn đều không vỡ khung
Bố cục, chữ & khoảng cách · Mẫu giải pháp UX (pattern) · nên

> Chữ người dùng nhập phải ổn khi rất ngắn, rất dài và trống. Chữ dài xuống tối đa 2 dòng; bị cắt thì rê chuột hoặc Tab tới xem được đầy đủ. Chữ không đẩy nút ra khỏi khung, số không bị cắt. Nhãn, tên ngắn do mình viết nằm trên một dòng.

- **Liên quan:** `readable-line-length`, `reflow-320`, `keyboard-reachable`, `visible-focus`, `link-vs-button`, `tooltip-delay`, `equal-height-cards`, `vi-number-date-format`, `action-button-labels`, `plain-words`


- **Code và lý do từng phần:** `references/rules/truncate-with-full-text.md` (nên), `references/rules/min-width-truncate.md` (nên), `references/rules/resilient-content-length.md` (nên), `references/rules/labels-fit-one-line.md` (nên)

## Quy tắc
**1. Chữ bị cắt thì xem được đầy đủ, ưu tiên xuống dòng** (nên)

- Tên dài trong danh sách, bảng, thẻ: cho xuống dòng, tối đa **2 dòng** (`display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden`, vì `line-clamp` chuẩn chưa chạy ở mọi trình duyệt). Chỉ cắt một dòng khi chỗ thật sự không đủ (ô bảng dày đặc, chip).
- Cắt thì đặt dấu **…** đúng chỗ bị cắt, không để chữ bị xén ngang.
- Chữ bị cắt phải xem được đầy đủ bằng **cả** rê chuột **và** focus bàn phím. Thứ chứa nó (link, nút, ô bảng) phải nhận focus được.
- Ô hiện chữ đầy đủ theo WCAG 1.4.13: rê chuột vào ô đó không làm nó biến mất, Esc đóng được, ở yên tới khi rời chuột hoặc focus.
- Không dựa vào `title` để hiện chữ đầy đủ: nó không hiện khi focus bằng bàn phím và không hiện trên màn cảm ứng.
- Chỉ hiện ô chữ đầy đủ khi chữ thực sự bị cắt.
- Các mục trùng phần đầu (cùng tên chiến dịch, khác nhóm hay khác đợt): phần khác nhau phải còn thấy. Cho xuống dòng, cắt ở giữa ("Black Friday… – Hà Nội"), hoặc tách phần khác nhau thành dòng phụ.
- Cắt bằng CSS (`line-clamp`, `text-overflow`): chữ đầy đủ vẫn nằm trong DOM. Tự cắt chuỗi bằng JS: đặt chữ đầy đủ vào `aria-label` hoặc phần ẩn cho trình đọc màn hình.

**2. Cột chữ trong flex/grid có min-width 0 để chữ dài co lại được** (nên)

- Trong hàng flex, phần tử co giãn chứa chữ (`flex: 1`) luôn kèm `min-width: 0`. Cột flex dọc thì cùng lý với `min-height: 0` khi cần cuộn bên trong.
- Trong grid, cột chứa chữ dài dùng `minmax(0, 1fr)` thay cho `1fr`, hoặc đặt `min-width: 0` trên ô.
- Đặt ở **mọi tầng** flex/grid lồng nhau từ khung ngoài tới chữ; thiếu một tầng là chữ vẫn đẩy được bố cục.
- `min-width: 0` chỉ cho phép co. Chữ co ra sao vẫn theo các quy tắc sẵn có: xuống tối đa 2 dòng hoặc cắt kèm xem đầy đủ theo `truncate-with-full-text`; chuỗi không có khoảng trắng (đường dẫn, email, mã) ngắt bằng `overflow-wrap` theo `reflow-320`.
- Nút, icon, số liệu bên cạnh đặt `flex: none` để giữ nguyên kích thước.

**3. Bố cục đứng vững với nội dung rất ngắn, vừa và rất dài** (nên)

- Mỗi thẻ, dòng danh sách, ô bảng hiện dữ liệu người dùng nhập phải được xem với **bốn bộ dữ liệu**: rất ngắn ("An"), bình thường, rất dài (tên bốn chữ, tiêu đề cả câu, số tiền hàng trăm triệu), và trống.
- Bộ dữ liệu mẫu (seed, fixture, Storybook) có sẵn cả bốn mức, không chỉ mức bình thường.
- Không đặt chiều cao cố định hay bề rộng cố định bằng px cho khối chứa chữ người dùng nhập; để khối cao theo nội dung.
- Chữ dài: xuống dòng hoặc cắt kèm xem đầy đủ theo `truncate-with-full-text`; cột chữ trong flex/grid có `min-width: 0` theo `min-width-truncate`; chuỗi không khoảng trắng ngắt theo `reflow-320`.
- Số và tiền không bao giờ bị cắt hay xuống giữa số: `white-space: nowrap` cho riêng số, phần chữ bên cạnh co lại thay.
- Nhãn trạng thái, nút, icon cạnh chữ dài giữ nguyên kích thước (`flex: none`), không bị đẩy ra ngoài hay chồng lên chữ.
- Chữ rất ngắn không để lại khoảng trống lệch: thẻ cùng hàng vẫn cao bằng nhau theo `equal-height-cards`.
- Trống: hiện dấu "—" hoặc gợi ý nhập; không để nhãn đứng một mình cạnh chỗ trắng.

**4. Nhãn và tên ngắn do mình viết nằm trên một dòng** (nên)

- Áp cho chữ ngắn do đội mình viết và biết trước độ dài: tên gói, nhãn nút, tiêu đề thẻ, tiêu đề câu hỏi thường gặp, nhãn tab, dòng phụ dưới tiêu đề.
- Xem ở ba bề rộng **360, 390 và 1440 px**: mỗi chữ như vậy nằm gọn trên một dòng.
- Không vừa thì **viết ngắn lại** trước: dùng số thay chữ ("Gói 6 tháng"), bỏ từ thừa, đưa phần giải thích xuống dòng phụ.
- Viết ngắn vẫn không vừa thì **sắp lại chỗ**: thẻ xếp một cột ở màn hẹp, nút xuống hàng riêng, nhãn đứng trên ô thay vì bên cạnh.
- Không ép một dòng bằng `white-space: nowrap` (chữ tràn khung, hỏng `reflow-320`), không thu nhỏ cỡ chữ ra ngoài thang, không cắt bằng … chữ do mình viết.
- Tiêu đề dài, câu văn và chữ người dùng nhập theo các phần còn lại của `text-fits`: được xuống tối đa 2 dòng (`truncate-with-full-text`, `resilient-content-length`).

## Vì sao
Dữ liệu thật không bao giờ gọn như dữ liệu mẫu, và chỗ vỡ chỉ lộ ra khi đã có người dùng.

## Sai và đúng
**Sai:** Tên chiến dịch dài đẩy nút Sửa ra ngoài khung. Dòng chưa đặt tên chỉ là một khoảng trắng.
**Đúng:** Tên dài xuống hai dòng và xem được đầy đủ, nút Sửa đứng yên. Dòng trống ghi "chưa đặt tên".
**Tại sao khác:** Mọi dòng đều bấm được và đọc được, dù nội dung là gì.

## Ngoại lệ
**1. Chữ bị cắt thì xem được đầy đủ, ưu tiên xuống dòng** (nên)

- Đoạn văn dài có trang chi tiết riêng (mô tả, ghi chú): cắt kèm link "Xem thêm" hoặc mở trang chi tiết, không cần ô chữ đầy đủ.
- Đường dẫn, tên tệp dài: cắt ở giữa, giữ đầu và đuôi (phần mở rộng tệp).
- Màn cảm ứng không có rê chuột: chạm mở trang chi tiết, hoặc cho xuống dòng đầy đủ.

**2. Cột chữ trong flex/grid có min-width 0 để chữ dài co lại được** (nên)

- Phần tử là khung cuộn (`overflow: auto` hay `hidden`): mức tối thiểu tự động đã là 0 theo MDN, không cần thêm.
- Phần tử không được phép co (nút, icon, ô số): đặt `flex: none`, không đặt `min-width: 0`.

**3. Bố cục đứng vững với nội dung rất ngắn, vừa và rất dài** (nên)

- Ô có giới hạn độ dài khi nhập (mã đơn, số điện thoại): chỉ cần kiểm tới giới hạn đó.
- Bảng dày đặc: được cắt một dòng theo `truncate-with-full-text`, nhưng vẫn kiểm cả bốn mức.

**4. Nhãn và tên ngắn do mình viết nằm trên một dòng** (nên)

- Tiêu đề dài, câu văn, chữ người dùng nhập: theo các phần khác của `text-fits`, được xuống tối đa 2 dòng.
- Chữ ngắn không rút được thêm mà vẫn cần hai dòng: chia thành tên và dòng phụ có chủ đích (hai phần tử riêng), không để trình duyệt tự ngắt giữa câu.

## Cách kiểm
**1. Chữ bị cắt thì xem được đầy đủ, ưu tiên xuống dòng** (nên)

- Thu hẹp cửa sổ: tên dài xuống tối đa 2 dòng trước khi bị cắt.
- Tìm hai mục có tên giống nhau phần đầu: phần khác nhau vẫn thấy.
- Rê chuột vào tên bị cắt: hiện chữ đầy đủ. Rê chuột vào ô đó: ô không biến mất.
- Nhấn Tab tới tên bị cắt: cũng hiện chữ đầy đủ. Nhấn Esc: ô đóng, focus vẫn ở chỗ cũ.
- Tên không bị cắt: rê chuột không hiện ô thừa.

**2. Cột chữ trong flex/grid có min-width 0 để chữ dài co lại được** (nên)

- Thay dữ liệu bằng chuỗi dài không có khoảng trắng (đường dẫn, email dài) và tên rất dài.
- Thu hẹp khung tới 320 px: nút và cột bên cạnh vẫn nằm trong thẻ, không có thanh cuộn ngang.
- DevTools → chọn phần tử co giãn chứa chữ: `min-width` đã tính là `0px`, không phải `auto`.
- Lưới: `grid-template-columns` dùng `minmax(0, 1fr)` cho cột chữ.

**3. Bố cục đứng vững với nội dung rất ngắn, vừa và rất dài** (nên)

- Thay dữ liệu trong màn hình bằng bộ rất ngắn, rồi rất dài, rồi trống (sửa trong DevTools hoặc dùng seed có sẵn).
- Với bộ rất dài: không chữ nào chồng lên chữ khác, không nút hay nhãn nào ra ngoài khung, không số nào bị cắt hay xuống giữa số.
- Với bộ rất ngắn: không có khoảng trống lệch, thẻ cùng hàng vẫn cao bằng nhau.
- Với bộ trống: không có nhãn đứng trơ, không có khối trắng không lời giải thích.
- Lặp lại ở bề rộng 320 px theo `reflow-320`.

**4. Nhãn và tên ngắn do mình viết nằm trên một dòng** (nên)

- Mở trang ở bề rộng 360, 390 và 1440 px.
- Liệt kê tên gói, nhãn nút, tiêu đề thẻ, tiêu đề câu hỏi, nhãn tab do mình viết: mỗi cái nằm trên một dòng.
- Thấy một hai từ rớt xuống dòng: viết ngắn lại hoặc sắp lại chỗ, rồi kiểm lại cả ba bề rộng.
- Tìm `nowrap`, cỡ chữ ngoài thang hay dấu … được thêm vào chỉ để nhét chữ vừa: không có.

Nguồn: [WCAG 2.2 Understanding 1.4.13 Content on Hover or Focus](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html) · [MDN — line-clamp](https://developer.mozilla.org/en-US/docs/Web/CSS/line-clamp) · [Vercel Web Interface Guidelines (commit 434b7f9)](https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/AGENTS.md) · [MDN — min-width (giá trị auto của flex item và grid item)](https://developer.mozilla.org/en-US/docs/Web/CSS/min-width) · [W3C Internationalization — Text size in translation](https://www.w3.org/International/articles/article-text-size)
