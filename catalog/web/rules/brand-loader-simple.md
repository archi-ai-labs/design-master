---
id: brand-loader-simple
name_vi: "Chỉ báo tải mang thương hiệu: một icon, một chuyển động"
rule: "Chỉ báo tải mang thương hiệu (chờ cả vùng, vd. fallback khi chuyển trang) là MỘT icon nhỏ nét sạch, ưu tiên logo, khoảng 48 px, với MỘT chuyển động lặp và chữ “Đang tải…”. Không tranh minh hoạ, linh vật hay nhiều phần tử cùng chuyển động."
short: "Chỉ báo tải mang thương hiệu: một icon ~48 px (ưu tiên logo), một chuyển động lặp, chữ “Đang tải…”; không linh vật."
group: feedback
kind: pattern
strength: should
origin: user
quote: "Đều không ưng làm đơn giản hơn"
components: [page, image]
interaction: auto
related: [skeleton-matches-layout, min-loading-duration, response-time-feedback, svg-path-draw, progress-indicator, illustration-plays-once]
autoplay:
  - [wait, 4000]
status: approved
review_note: ""
sources: []
---
## Quy tắc
- Dùng khi chờ cả một vùng mà **chưa biết hình nội dung**: fallback khi chuyển trang (Suspense), màn mở app lần đầu, khu thành viên đang kiểm quyền.
- Biết hình nội dung thì dùng skeleton theo `skeleton-matches-layout`; nút đang gửi theo `response-time-feedback`. Chỉ báo này không thay hai thứ đó.
- Chỉ báo nằm trong vùng đang tải. Thanh đầu trang, điều hướng đã có vẫn hiện và dùng được; không phủ lớp mờ lên cả trang.
- Hình: **một** icon nét sạch, ưu tiên logo hoặc một nét của logo, khoảng **48 px**, một màu (màu thương hiệu hoặc màu chữ).
- Chuyển động: **một** chuyển động lặp đều trên icon đó, vd. nét logo tự vẽ rồi lặp, hoặc xoay. Mỗi vòng khoảng 1–1,5 giây.
- Logo tự vẽ: dùng kỹ thuật của hiệu ứng `svg-path-draw` (`pathLength` 0 → 1, path dạng nét, đầu nét tròn). Hiệu ứng đó viết cho hình chạy một lần; ở đây nó lặp vì là chỉ báo chờ.
- Luôn kèm chữ "Đang tải…" ngay dưới icon. Vùng có `aria-busy="true"`, chữ nằm trong `role="status"`, icon `aria-hidden`.
- Không tranh minh hoạ, linh vật, cảnh nhiều chi tiết; không ghép nhiều phần tử cùng chuyển động (nảy, bay, quay lần lượt).
- Hiện và tắt theo mốc của `min-loading-duration`: chỉ hiện sau 300 ms, đã hiện thì giữ ít nhất 300 ms.
- Giảm chuyển động: không lặp, icon đứng yên đủ nét, chữ "Đang tải…" giữ nguyên.

## Vì sao
Chỉ báo tải chỉ cần nói một điều là máy đang làm; mỗi chi tiết hay phần tử chuyển động thêm vào là thứ mắt phải nhìn mà không nói thêm gì. Người dùng đã chê lần lượt tranh linh vật vỗ cánh và ba bản nhiều chi tiết hơn, rồi chọn bản đơn giản nhất: logo 48 px với một nét tự vẽ, kèm chữ. Logo một màu, một chuyển động hợp với mọi trang, và vẫn đọc được khi chỉ hiện trong nửa giây.

## Sai và đúng
**Sai:** Vùng "Lớp của tôi" đang tải: thanh đầu trang vẫn ở trên, giữa vùng là ba hình nhỏ khác màu (lục giác, giọt, tròn) nảy lên xuống lần lượt, dưới là "Đang tải…".
**Đúng:** Cùng vùng, cùng chữ "Đang tải…". Giữa vùng là một logo hình chữ C cỡ 48 px, một màu, nét tự vẽ rồi lặp. Bật giảm chuyển động thì logo đứng yên đủ nét.
**Tại sao khác:** Mắt chỉ có một thứ để nhìn và nó là logo của sản phẩm. Không phần nào tranh nhau chuyển động, nên chờ lâu cũng không thấy rối.

## Ngoại lệ
- Màn chào lần đầu của app tiêu dùng có minh hoạ thương hiệu: minh hoạ chạy một lần theo `illustration-plays-once`, không lặp, và không dùng làm chỉ báo tải.
- Sản phẩm chưa có logo dạng nét: dùng một vòng tròn xoay một màu.
- Chờ có tiến độ đo được, hoặc từ 10 giây: thanh phần trăm theo `response-time-feedback`.

## Cách kiểm
- Bật giả lập mạng chậm, chuyển sang một trang chưa biết hình nội dung: thấy đúng một icon khoảng 48 px, một chuyển động, chữ "Đang tải…".
- Đếm phần tử đang chuyển động trong chỉ báo: một.
- Thanh đầu trang và điều hướng vẫn bấm được trong lúc chờ.
- Trang biết trước hình nội dung (danh sách, bảng, thẻ): dùng skeleton, không dùng chỉ báo này.
- Bật giảm chuyển động: icon đứng yên, chữ vẫn hiện.
