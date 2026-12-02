---
id: virtualize-long-lists
name_vi: Danh sách hơn 50 dòng chỉ dựng phần đang thấy, hoặc chia trang
rule: "Danh sách hay bảng có thể vượt khoảng 50 dòng trên một màn hình thì chia trang, hoặc chỉ dựng các dòng đang thấy (ảo hoá). Dòng ảo hoá báo vị trí bằng aria-setsize và aria-posinset."
short: "Danh sách, bảng có thể quá ~50 dòng thì chia trang hoặc ảo hoá; dòng ảo hoá có `aria-setsize`, `aria-posinset`."
group: performance
kind: pattern
strength: should
origin: proposed
components: [list]
interaction: tap
related: [long-list-keeps-place, url-keeps-state, sticky-table-header, lazy-below-fold, keyboard-reachable]
autoplay:
  - [wait, 500]
  - [scroll, ".list-scroller", "end", 2200]
  - [wait, 900]
  - [scroll, ".list-scroller", "start", 900]
  - [wait, 500]
status: approved
review_note: ""
verified_at: 2026-12-01
sources:
  - { title: "Vercel Web Interface Guidelines (commit 434b7f9)", url: "https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/AGENTS.md" }
  - { title: "web.dev — Virtualize large lists with react-window", url: "https://web.dev/articles/virtualize-long-lists-react-window" }
  - { title: "Chrome Lighthouse — Avoid an excessive DOM size", url: "https://developer.chrome.com/docs/lighthouse/performance/dom-size" }
  - { title: "web.dev — content-visibility", url: "https://web.dev/articles/content-visibility" }
  - { title: "MDN — aria-setsize", url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-setsize" }
---
## Quy tắc
- Danh sách, bảng có thể dài hơn khoảng **50 dòng** trên cùng một màn hình (lịch sử giao dịch, nhật ký, danh sách học viên): chọn một trong ba cách dưới đây, không dựng hết mọi dòng.
- **Chia trang hoặc "Xem thêm"** theo `long-list-keeps-place`: cách đơn giản nhất, dùng trước tiên. Đã bấm "Xem thêm" nhiều lần tới hàng trăm dòng thì ảo hoá phần đã tải.
- **Ảo hoá (windowing):** chỉ dựng các dòng trong khung nhìn cộng vài dòng dư trên dưới (overscan). Khung cuộn giữ tổng chiều cao thật để thanh cuộn đúng tỉ lệ.
- **`content-visibility: auto`** kèm `contain-intrinsic-size` cho từng khối: dòng vẫn nằm trong DOM nên Ctrl+F và trình đọc màn hình vẫn thấy, trình duyệt chỉ bỏ việc vẽ phần ngoài màn hình.
- Dòng ảo hoá có `aria-setsize` (tổng số dòng) và `aria-posinset` (số thứ tự) để trình đọc màn hình đọc "dòng 6 trên 500".
- Nên có ô tìm kiếm hoặc bộ lọc cho danh sách ảo hoá: dòng chưa dựng không nằm trong DOM nên Ctrl+F của trình duyệt không tìm tới được.
- Dòng đang có focus bàn phím không bị gỡ khỏi DOM khi cuộn.
- Không chuyển sang cuộn vô hạn; Back vẫn về đúng số dòng và chỗ đã cuộn theo `long-list-keeps-place`.

## Vì sao
Dựng hàng trăm dòng một lúc làm trang mở chậm và cuộn giật, trong khi người dùng chỉ thấy vài chục dòng mỗi lúc. Lighthouse cảnh báo khi phần thân trang vượt khoảng 800 nút DOM và báo lỗi khi vượt khoảng 1.400 nút, và khuyên dùng thư viện ảo hoá cho danh sách lớn. web.dev mô tả ảo hoá là chỉ dựng thứ người dùng đang thấy, đồng thời dặn đừng để dư quá nhiều dòng ngoài khung. MDN ghi rằng khi chỉ một phần dòng có trong DOM, trình duyệt đếm sai tổng số, nên cần `aria-setsize`.

## Sai và đúng
**Sai:** "Lịch sử thanh toán" có 500 dòng và dựng đủ cả 500 ngay khi mở. Bộ đếm đo từ DOM ghi "Dòng trong DOM: 500/500", dù khung chỉ thấy khoảng 6 dòng.
**Đúng:** Cùng 500 dòng, cuộn từ đầu tới cuối vẫn mượt. Bộ đếm chỉ quanh mức 12/500: các dòng đang thấy và vài dòng dư. Mỗi dòng có `aria-posinset` và `aria-setsize="500"`.
**Tại sao khác:** Số nút trình duyệt phải dựng và vẽ không tăng theo độ dài danh sách. Người dùng vẫn cuộn được tới mọi dòng, và trình đọc màn hình vẫn biết tổng số.

## Ngoại lệ
- Danh sách chắc chắn ngắn (dưới khoảng 50 dòng, như danh sách kênh, cài đặt): dựng hết, không cần ảo hoá.
- Trang để in hoặc xuất PDF: dựng đủ mọi dòng.
- Bài viết dài nhiều khối chữ: dùng `content-visibility: auto` thay cho ảo hoá, để tìm kiếm trong trang vẫn chạy.

## Cách kiểm
- Mở danh sách với dữ liệu thật lớn nhất có thể (vài trăm tới vài nghìn dòng).
- DevTools → Elements: đếm dòng trong DOM; với ảo hoá, số dòng chỉ khoảng một màn hình cộng vài dòng dư, cuộn tới đâu cũng vậy.
- Chạy Lighthouse: không có cảnh báo DOM quá lớn do danh sách.
- Bật trình đọc màn hình, đọc một dòng giữa danh sách: nghe được vị trí trên tổng số.
- Tab vào một dòng rồi cuộn bằng phím: focus không bị mất.
- Mở một dòng rồi Back: về đúng chỗ đã cuộn.
