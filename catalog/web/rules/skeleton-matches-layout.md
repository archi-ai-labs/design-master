---
id: skeleton-matches-layout
name_vi: Skeleton đúng hình bố cục thật, không spinner che cả trang
rule: "Trang hoặc một phần trang đang tải hiện skeleton đúng hình nội dung sắp tới (cùng số dòng, cùng chỗ ảnh, chữ), ngay tại chỗ đó. Không dùng spinner che cả trang. Skeleton không chứa chữ hay số giả."
short: "Đang tải thì hiện skeleton đúng hình nội dung ngay tại chỗ; không spinner che cả trang; skeleton không có chữ, số giả."
group: feedback
kind: pattern
strength: should
origin: proposed
components: [list, card, page]
interaction: tap
related: [response-time-feedback, error-state-retry, no-fake-numbers, hide-empty-sections, skeleton-shimmer, content-fade-in]
autoplay:
  - [click, "text=Tải lại"]
  - [wait, 2600]
status: approved
review_note: ""
sources:
  - { title: "NN/g — Skeleton Screens 101", url: "https://www.nngroup.com/articles/skeleton-screens/" }
  - { title: "NN/g — Progress Indicators Make a Slow System Less Insufferable", url: "https://www.nngroup.com/articles/progress-indicators/" }
---
## Quy tắc
- Phần đang tải hiện skeleton **cùng hình bố cục** với nội dung thật: cùng số dòng dự kiến, ô vuông ở chỗ logo/ảnh, thanh dài ngắn ở chỗ tiêu đề và dòng phụ.
- Skeleton nằm **đúng chỗ** nội dung sẽ hiện. Phần đã có (tiêu đề trang, thanh lọc, nút) vẫn hiện và dùng được.
- Không phủ cả trang bằng lớp mờ + spinner. Không để trang trắng chỉ có khung đầu, chân.
- Skeleton là khối xám trơn: **không chứa chữ, số, ngày giờ giả** (`no-fake-numbers`).
- Nội dung thật thay skeleton tại chỗ, không làm xô lệch bố cục.
- Vùng đang tải có `aria-busy="true"` và một dòng ẩn `role="status"` "Đang tải lịch đăng". Skeleton tự nó `aria-hidden`.
- Hiệu ứng ánh sáng chạy qua (shimmer) là tuỳ chọn, phải tắt khi người dùng bật giảm chuyển động.

## Vì sao
Skeleton đúng hình cho người dùng biết trước cái gì sắp hiện và ở đâu, nên chờ đỡ khó chịu hơn và không giật khi nội dung tới. NN/g khuyên dùng skeleton cho tải cả trang trong khoảng dưới 10 giây, và skeleton phải phản chiếu cấu trúc trang thật. Khung chỉ có đầu, chân trông như trang hỏng; spinner che cả trang chặn luôn những phần đã dùng được.

## Sai và đúng
**Sai:** Bấm "Tải lại" ở "Lịch đăng tuần này": cả khung bị một lớp phủ che kín, chỉ còn vòng "Đang tải…" ở giữa. Tiêu đề và nút cũng biến mất cho tới khi tải xong.
**Đúng:** Tiêu đề và nút "Tải lại" vẫn ở nguyên chỗ. Ba dòng bài được thay bằng ba dòng skeleton: ô vuông ở chỗ logo kênh, một thanh dài ở chỗ tên bài, một thanh ngắn ở chỗ giờ đăng. Tải xong, bài hiện đúng vào các dòng đó.
**Tại sao khác:** Người dùng vẫn thấy mình đang ở đâu và sắp thấy gì. Khi nội dung tới, mắt không phải tìm lại vì mọi thứ nằm đúng chỗ skeleton đã giữ.

## Ngoại lệ
- Tải dưới khoảng 1 giây: không hiện gì cả (NN/g), skeleton nháy lên rồi tắt chỉ gây rối.
- Một khối nhỏ đơn lẻ (một thẻ, một video): spinner nhỏ trong khối đó được dùng.
- Việc không phải tải trang (tải tệp lên, xuất tệp) và việc từ 10 giây: dùng thanh tiến độ theo `response-time-feedback`.
- Tải xong mà không có dữ liệu: theo `hide-empty-sections`. Tải lỗi: theo `error-state-retry`.

## Cách kiểm
- Bật giả lập mạng chậm, mở trang: skeleton hiện đúng chỗ, đúng hình (đặt ảnh chụp skeleton cạnh ảnh chụp trang thật để so).
- Trong lúc tải, thanh lọc, tiêu đề, nút đã có vẫn bấm được.
- Đọc skeleton: không có chữ hay số nào.
- Tải xong: không có phần nào nhảy vị trí.
- Bật giảm chuyển động: skeleton đứng yên.
