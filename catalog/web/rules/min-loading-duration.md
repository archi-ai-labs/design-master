---
id: min-loading-duration
name_vi: Skeleton hiện sau một nhịp trễ và ở đủ lâu, không nháy
rule: "Vùng nội dung đang tải chỉ hiện skeleton hay vòng xoay nếu sau khoảng 150–300 ms vẫn chưa có dữ liệu. Đã hiện thì giữ ít nhất khoảng 300–500 ms rồi mới thay bằng nội dung, để không nháy. Không áp cho nút đang gửi."
short: "Skeleton/vòng xoay chỉ hiện nếu ~150–300 ms chưa có dữ liệu, đã hiện thì giữ ≥ ~300–500 ms; không áp cho nút đang gửi."
group: feedback
kind: pattern
strength: should
origin: proposed
components: [list, card, page]
interaction: tap
related: [skeleton-matches-layout, response-time-feedback, busy-submit, error-state-retry, skeleton-shimmer, content-fade-in]
autoplay:
  - [click, "text=Tuần này"]
  - [wait, 1100]
  - [click, "text=Hôm nay"]
  - [wait, 900]
  - [click, "text=Tháng này"]
  - [wait, 1700]
  - [click, "text=Hôm nay"]
  - [wait, 700]
status: approved
review_note: ""
verified_at: 2026-12-01
sources:
  - { title: "Vercel Web Interface Guidelines (commit 434b7f9)", url: "https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/AGENTS.md" }
  - { title: "Vercel Web Interface Guidelines — README, mục Minimum loading-state duration (commit 434b7f9)", url: "https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/README.md" }
  - { title: "NN/g — Skeleton Screens 101", url: "https://www.nngroup.com/articles/skeleton-screens/" }
  - { title: "NN/g — Progress Indicators Make a Slow System Less Insufferable", url: "https://www.nngroup.com/articles/progress-indicators/" }
---
## Quy tắc
- Áp cho chỗ giữ chỗ **thay cho một vùng nội dung** (skeleton danh sách, thẻ, bảng; vòng xoay giữa một khối). Nút đang gửi theo `busy-submit` và `response-time-feedback`, không theo quy tắc này.
- **Trễ trước khi hiện:** bắt đầu tải thì hẹn giờ khoảng 150–300 ms. Dữ liệu về trước mốc đó: hiện thẳng nội dung, không có skeleton.
- Khoảng 150–300 ms là mức tối thiểu. Vùng thường tải xong dưới 1 giây có thể đặt trễ dài hơn, vì NN/g cho rằng dưới 1 giây thì không cần chỉ báo.
- **Giữ tối thiểu:** skeleton đã hiện thì ở ít nhất khoảng 300–500 ms, kể cả khi dữ liệu về ngay sau đó. Hết mốc mới thay bằng nội dung.
- Trong lúc chờ mốc trễ, giữ nguyên nội dung cũ (nếu có) và đặt `aria-busy="true"` trên vùng; không xoá trắng vùng.
- Skeleton đúng hình bố cục thật theo `skeleton-matches-layout`.
- Lỗi về trong lúc skeleton đang giữ: cũng chờ hết mốc rồi mới hiện lỗi theo `error-state-retry`.

## Vì sao
Chỉ báo tải hiện rồi tắt trong chớp mắt chỉ gây nháy: người dùng thấy có gì đó loé lên mà không kịp hiểu. NN/g nhận xét trang tải dưới 1 giây thì không cần skeleton hay vòng xoay, và màn hình chớp nhanh khiến người dùng thấy mình không theo kịp. Bản README của Vercel Web Interface Guidelines đặt cụ thể: trễ khoảng 150–300 ms trước khi hiện và giữ tối thiểu khoảng 300–500 ms khi đã hiện. Lần tải nhanh thì không có gì nháy, lần tải chậm thì chỉ báo đứng yên đủ lâu để đọc được.

## Sai và đúng
**Sai:** Bộ lọc "Hôm nay / Tuần này / Tháng này" của danh sách bài đăng. Bấm lọc nào, skeleton cũng hiện ngay rồi biến mất khi dữ liệu về: lần trả lời sau 120 ms chỉ còn một cái chớp, lần 380 ms là một nhịp nháy ngắn.
**Đúng:** Cùng bộ lọc và cùng tốc độ trả lời. Lần 120 ms: danh sách đổi thẳng, không có skeleton. Lần 380 ms: skeleton hiện ở mốc 200 ms và ở đủ 400 ms. Lần 1.200 ms: skeleton hiện ở mốc 200 ms cho tới khi dữ liệu về.
**Tại sao khác:** Mỗi lần tải chỉ có hai trạng thái rõ ràng: nội dung đổi ngay, hoặc một skeleton đứng yên đủ lâu. Không còn trường hợp loé lên rồi tắt.

## Ngoại lệ
- Nút đang gửi form: khoá và đổi chữ ngay lúc bấm theo `busy-submit`.
- Thanh tiến độ của việc dài (tải tệp lên, xuất báo cáo) theo `response-time-feedback`: hiện ngay, vì người dùng chủ động chờ.
- Trang mở lần đầu chưa có nội dung cũ để giữ: trong lúc trễ, vùng để trống nhưng giữ đúng kích thước (không co lại rồi bung ra), sau đó theo hai mốc như thường.

## Cách kiểm
- DevTools → Network, giữ mạng nhanh, bấm đổi bộ lọc, tab, trang: không thấy skeleton chớp lên rồi tắt.
- Đặt mạng chậm (Slow 4G hoặc tự giả lập trễ khoảng 400 ms): skeleton hiện sau một nhịp ngắn và ở đủ lâu để nhìn rõ.
- Trong lúc chờ mốc trễ: nội dung cũ vẫn còn, vùng không trắng ra; vùng có `aria-busy="true"`.
- Xem mã: có một mốc trễ trước khi hiện và một mốc tối thiểu sau khi hiện, cả hai là hằng số có tên, không rải số tay khắp nơi.
