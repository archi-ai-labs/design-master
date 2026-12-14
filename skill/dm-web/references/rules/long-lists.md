<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# long-lists — Danh sách rất dài
Bảng & số liệu · Mẫu giải pháp UX (pattern) · nên

> Danh sách dài dùng “Xem thêm” hoặc phân trang thay cho cuộn vô hạn; quay lại thì còn đúng chỗ đang xem. Quá khoảng 50 dòng thì chia trang hoặc chỉ dựng phần đang thấy.

- **Liên quan:** `url-keeps-state`, `no-dead-ends`, `response-time-feedback`, `skeleton-matches-layout`, `sticky-table-header`, `lazy-below-fold`, `keyboard-reachable`


- **Code và lý do từng phần:** `references/rules/long-list-keeps-place.md` (nên), `references/rules/virtualize-long-lists.md` (nên)

## Quy tắc
**1. Danh sách dài dùng "Xem thêm", quay lại đúng chỗ** (nên)

- Danh sách việc cần tìm, so sánh hay mở từng mục (bài đăng, hoá đơn, học viên): dùng nút **"Xem thêm"** cuối danh sách hoặc phân trang. Không tự tải thêm khi cuộn tới đáy.
- Trang có footer (liên hệ, điều khoản, chính sách): không dùng cuộn vô hạn, vì footer bị đẩy đi mãi.
- Nút "Xem thêm" ghi rõ đã xem bao nhiêu: "Xem thêm · 6/18 bài". Hết mục thì bỏ nút, ghi "Đã hiện đủ 18 bài".
- Bấm "Xem thêm": mục mới nối vào dưới, chỗ đang đọc đứng yên, focus chuyển tới mục mới đầu tiên.
- Mở một mục rồi Back: danh sách còn **đủ số mục đã tải** (không chỉ trang đầu) và **đúng chỗ đã cuộn**. Mục vừa mở nằm trong tầm nhìn.
- Cách làm: lưu số mục đã tải và vị trí cuộn vào `history.state` (hoặc bộ nhớ đệm theo URL). Danh sách tải dữ liệu không đồng bộ thì đặt `history.scrollRestoration = "manual"` và tự cuộn lại sau khi đã dựng đủ mục.
- Số trang trong URL là việc của `url-keeps-state`; quy tắc này lo số mục đã tải bằng "Xem thêm" và vị trí cuộn.

**2. Danh sách hơn 50 dòng chỉ dựng phần đang thấy, hoặc chia trang** (nên)

- Danh sách, bảng có thể dài hơn khoảng **50 dòng** trên cùng một màn hình (lịch sử giao dịch, nhật ký, danh sách học viên): chọn một trong ba cách dưới đây, không dựng hết mọi dòng.
- **Chia trang hoặc "Xem thêm"** theo `long-list-keeps-place`: cách đơn giản nhất, dùng trước tiên. Đã bấm "Xem thêm" nhiều lần tới hàng trăm dòng thì ảo hoá phần đã tải.
- **Ảo hoá (windowing):** chỉ dựng các dòng trong khung nhìn cộng vài dòng dư trên dưới (overscan). Khung cuộn giữ tổng chiều cao thật để thanh cuộn đúng tỉ lệ.
- **`content-visibility: auto`** kèm `contain-intrinsic-size` cho từng khối: dòng vẫn nằm trong DOM nên Ctrl+F và trình đọc màn hình vẫn thấy, trình duyệt chỉ bỏ việc vẽ phần ngoài màn hình.
- Dòng ảo hoá có `aria-setsize` (tổng số dòng) và `aria-posinset` (số thứ tự) để trình đọc màn hình đọc "dòng 6 trên 500".
- Nên có ô tìm kiếm hoặc bộ lọc cho danh sách ảo hoá: dòng chưa dựng không nằm trong DOM nên Ctrl+F của trình duyệt không tìm tới được.
- Dòng đang có focus bàn phím không bị gỡ khỏi DOM khi cuộn.
- Không chuyển sang cuộn vô hạn; Back vẫn về đúng số dòng và chỗ đã cuộn theo `long-list-keeps-place`.

## Vì sao
Cuộn mãi thì người dùng lạc chỗ, còn trang phải dựng hàng trăm dòng nên chậm dần.

## Sai và đúng
**Sai:** Danh sách tự tải thêm không dứt, không tới được chân trang. Mở một bài rồi quay lại thì về đầu.
**Đúng:** Có nút "Xem thêm · 20/500 bài", bài vừa xem vẫn ở đúng chỗ, chân trang tới được.
**Tại sao khác:** Người dùng biết còn bao nhiêu và không mất chỗ.

## Ngoại lệ
**1. Danh sách dài dùng "Xem thêm", quay lại đúng chỗ** (nên)

- Dòng nội dung đồng loại để lướt không có đích cụ thể (bảng tin, gợi ý cảm hứng), trang không có footer: cuộn vô hạn được, nhưng vẫn phải giữ chỗ khi Back.
- Danh sách ngắn (vừa một hai màn hình): hiện hết, không cần Xem thêm hay phân trang.
- Danh sách cần nhảy tới trang cụ thể hoặc chia sẻ đúng trang: dùng phân trang có số trang trong URL (`url-keeps-state`).

**2. Danh sách hơn 50 dòng chỉ dựng phần đang thấy, hoặc chia trang** (nên)

- Danh sách chắc chắn ngắn (dưới khoảng 50 dòng, như danh sách kênh, cài đặt): dựng hết, không cần ảo hoá.
- Trang để in hoặc xuất PDF: dựng đủ mọi dòng.
- Bài viết dài nhiều khối chữ: dùng `content-visibility: auto` thay cho ảo hoá, để tìm kiếm trong trang vẫn chạy.

## Cách kiểm
**1. Danh sách dài dùng "Xem thêm", quay lại đúng chỗ** (nên)

- Cuộn tới cuối danh sách: thấy nút "Xem thêm" kèm số đã xem, và footer ngay dưới.
- Bấm Xem thêm hai lần, cuộn xuống giữa, mở một mục.
- Bấm Back của trình duyệt: danh sách còn đủ mục đã tải, mục vừa mở nằm trong tầm nhìn.
- Làm lại với mạng chậm (DevTools › Slow 4G): vị trí vẫn đúng sau khi dữ liệu tải xong.
- Dùng Tab sau khi bấm Xem thêm: focus đang ở mục mới đầu tiên.

**2. Danh sách hơn 50 dòng chỉ dựng phần đang thấy, hoặc chia trang** (nên)

- Mở danh sách với dữ liệu thật lớn nhất có thể (vài trăm tới vài nghìn dòng).
- DevTools → Elements: đếm dòng trong DOM; với ảo hoá, số dòng chỉ khoảng một màn hình cộng vài dòng dư, cuộn tới đâu cũng vậy.
- Chạy Lighthouse: không có cảnh báo DOM quá lớn do danh sách.
- Bật trình đọc màn hình, đọc một dòng giữa danh sách: nghe được vị trí trên tổng số.
- Tab vào một dòng rồi cuộn bằng phím: focus không bị mất.
- Mở một dòng rồi Back: về đúng chỗ đã cuộn.

Nguồn: [NN/g — Infinite Scrolling: When to Use It, When to Avoid It](https://www.nngroup.com/articles/infinite-scrolling-tips/) · [MDN — History: scrollRestoration](https://developer.mozilla.org/en-US/docs/Web/API/History/scrollRestoration) · [Vercel Web Interface Guidelines (commit 434b7f9)](https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/AGENTS.md) · [web.dev — Virtualize large lists with react-window](https://web.dev/articles/virtualize-long-lists-react-window) · [Chrome Lighthouse — Avoid an excessive DOM size](https://developer.chrome.com/docs/lighthouse/performance/dom-size) · [web.dev — content-visibility](https://web.dev/articles/content-visibility) · [MDN — aria-setsize](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-setsize)
