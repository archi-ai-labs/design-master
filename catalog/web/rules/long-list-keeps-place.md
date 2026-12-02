---
id: long-list-keeps-place
name_vi: Danh sách dài dùng "Xem thêm", quay lại đúng chỗ
rule: "Danh sách dài trên trang có footer, hoặc người dùng sẽ mở từng mục rồi quay lại, dùng nút \"Xem thêm\" hoặc phân trang thay cho cuộn vô hạn. Mở một mục rồi Back thì danh sách còn đủ số mục đã tải và đúng chỗ đã cuộn."
short: "Danh sách dài (có footer, hay mở mục rồi quay lại): “Xem thêm”/phân trang, không cuộn vô hạn; Back giữ số mục, chỗ cuộn."
group: data
kind: pattern
strength: should
origin: proposed
components: [list, button, page]
interaction: tap
related: [url-keeps-state, no-dead-ends, response-time-feedback, skeleton-matches-layout]
autoplay:
  - [scroll, ".k-scroller", "end", 900]
  - [wait, 700]
  - [click, "text=Xem thêm"]
  - [wait, 500]
  - [click, "[data-row='7']"]
  - [wait, 1000]
  - [click, "text=Quay lại"]
  - [wait, 1100]
status: approved
review_note: ""
sources:
  - { title: "NN/g — Infinite Scrolling: When to Use It, When to Avoid It", url: "https://www.nngroup.com/articles/infinite-scrolling-tips/" }
  - { title: "MDN — History: scrollRestoration", url: "https://developer.mozilla.org/en-US/docs/Web/API/History/scrollRestoration" }
---
## Quy tắc
- Danh sách việc cần tìm, so sánh hay mở từng mục (bài đăng, hoá đơn, học viên): dùng nút **"Xem thêm"** cuối danh sách hoặc phân trang. Không tự tải thêm khi cuộn tới đáy.
- Trang có footer (liên hệ, điều khoản, chính sách): không dùng cuộn vô hạn, vì footer bị đẩy đi mãi.
- Nút "Xem thêm" ghi rõ đã xem bao nhiêu: "Xem thêm · 6/18 bài". Hết mục thì bỏ nút, ghi "Đã hiện đủ 18 bài".
- Bấm "Xem thêm": mục mới nối vào dưới, chỗ đang đọc đứng yên, focus chuyển tới mục mới đầu tiên.
- Mở một mục rồi Back: danh sách còn **đủ số mục đã tải** (không chỉ trang đầu) và **đúng chỗ đã cuộn**. Mục vừa mở nằm trong tầm nhìn.
- Cách làm: lưu số mục đã tải và vị trí cuộn vào `history.state` (hoặc bộ nhớ đệm theo URL). Danh sách tải dữ liệu không đồng bộ thì đặt `history.scrollRestoration = "manual"` và tự cuộn lại sau khi đã dựng đủ mục.
- Số trang trong URL là việc của `url-keeps-state`; quy tắc này lo số mục đã tải bằng "Xem thêm" và vị trí cuộn.

## Vì sao
Cuộn vô hạn dễ làm người dùng mất chỗ đang xem khi mở một mục rồi quay lại, và có thể chặn họ tới footer. NN/g ghi rằng nhiều trang không giữ chỗ trong danh sách, người dùng quay lại thì thấy mình ở đầu danh sách; nút Load More thì cho tới được footer. NN/g cũng nói không có kiểu nào hợp mọi trang, nên quy tắc chỉ áp cho danh sách để tìm và mở từng mục.

## Sai và đúng
**Sai:** Danh sách "Bài đã đăng" tự tải thêm khi cuộn tới đáy, dòng "Liên hệ · Điều khoản" bị đẩy xuống mãi. Mở bài thứ 7 rồi bấm "Quay lại": danh sách về đầu, chỉ còn 6 bài đầu.
**Đúng:** Cuối danh sách có nút "Xem thêm · 6/18 bài" và footer ngay dưới. Bấm Xem thêm, mở bài thứ 7, bấm "Quay lại": vẫn đủ 12 bài, đúng chỗ đã cuộn, bài thứ 7 được đánh dấu.
**Tại sao khác:** Người dùng quyết định khi nào tải thêm và luôn tới được footer. Quay lại từ chi tiết không phải cuộn lại từ đầu để tìm chỗ cũ.

## Ngoại lệ
- Dòng nội dung đồng loại để lướt không có đích cụ thể (bảng tin, gợi ý cảm hứng), trang không có footer: cuộn vô hạn được, nhưng vẫn phải giữ chỗ khi Back.
- Danh sách ngắn (vừa một hai màn hình): hiện hết, không cần Xem thêm hay phân trang.
- Danh sách cần nhảy tới trang cụ thể hoặc chia sẻ đúng trang: dùng phân trang có số trang trong URL (`url-keeps-state`).

## Cách kiểm
- Cuộn tới cuối danh sách: thấy nút "Xem thêm" kèm số đã xem, và footer ngay dưới.
- Bấm Xem thêm hai lần, cuộn xuống giữa, mở một mục.
- Bấm Back của trình duyệt: danh sách còn đủ mục đã tải, mục vừa mở nằm trong tầm nhìn.
- Làm lại với mạng chậm (DevTools › Slow 4G): vị trí vẫn đúng sau khi dữ liệu tải xong.
- Dùng Tab sau khi bấm Xem thêm: focus đang ở mục mới đầu tiên.
