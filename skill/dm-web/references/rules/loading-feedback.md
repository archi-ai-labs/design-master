<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# loading-feedback — Đang tải: báo đúng lúc, đúng hình
Phản hồi & trạng thái · Mẫu giải pháp UX (pattern) · nên

> Bấm là có phản hồi ngay tại chỗ. Nội dung tải quá 300 ms thì hiện khung xương đúng hình, giữ ít nhất 300 ms để khỏi nháy. Việc từ 10 giây thì hiện phần trăm và nút Huỷ. Chỉ báo mang thương hiệu là một icon khoảng 48 px, một chuyển động lặp.

- **Liên quan:** `success-fades-error-stays`, `progress-indicator`, `button-state-morph`, `optimistic-update`, `skeleton-shimmer`, `busy-submit`, `error-state-retry`, `content-fade-in`, `no-fake-numbers`, `svg-path-draw`, `illustration-plays-once`


- **Code và lý do từng phần:** `references/rules/response-time-feedback.md` (nên), `references/rules/min-loading-duration.md` (nên), `references/rules/skeleton-matches-layout.md` (nên), `references/rules/brand-loader-simple.md` (nên)

## Quy tắc
**1. Phản hồi theo thời gian chờ (0,1 giây / 1 giây / 10 giây)** (nên)

Chọn phản hồi theo thời gian chờ (mốc của NN/g):
- **Dưới 0,1 giây:** hiện kết quả là đủ.
- **Dưới 1 giây:** nút đổi trạng thái ngay khi bấm; không hiện vòng xoay (hiện rồi tắt ngay chỉ gây nháy).
- **Quá 1 giây:** báo máy đang làm, tại chỗ bấm: chữ "Đang xuất…", nút khoá để không bấm hai lần.
- **Khoảng 2–10 giây:** thêm vòng xoay lặp nhỏ trong nút.
- **Từ 10 giây:** thanh phần trăm (hoặc tiến độ từng mục) + nút Huỷ; người dùng được làm việc khác trong lúc chờ.

- Phản hồi đặt **tại chỗ bấm** (trong nút, trên dòng), không phải vòng xoay giữa trang.
- Trạng thái đang làm có `aria-busy="true"` trên nút hoặc vùng, và một dòng `role="status"` ("Đang xuất báo cáo") cho trình đọc màn hình.
- Xong thì báo kết quả theo `success-fades-error-stays`.
- Tải nội dung trang hoặc một phần trang: theo `skeleton-matches-layout`.

**2. Skeleton hiện sau một nhịp trễ và ở đủ lâu, không nháy** (nên)

- Áp cho chỗ giữ chỗ **thay cho một vùng nội dung** (skeleton danh sách, thẻ, bảng; vòng xoay giữa một khối). Nút đang gửi theo `busy-submit` và `response-time-feedback`, không theo quy tắc này.
- **Trễ trước khi hiện:** bắt đầu tải thì hẹn giờ 300 ms. Dữ liệu về trước mốc đó: hiện thẳng nội dung, không có skeleton.
- Cả sản phẩm dùng chung một mốc 300 ms. Các nguồn lệch nhau (Vercel 150–300 ms, NN/g 1 giây); 300 ms là mốc người dùng đã chọn.
- **Giữ tối thiểu:** skeleton đã hiện ở ít nhất 300 ms, kể cả khi dữ liệu về ngay sau đó. Hết mốc mới thay bằng nội dung.
- Trong lúc chờ mốc trễ, giữ nguyên nội dung cũ (nếu có) và đặt `aria-busy="true"` trên vùng; không xoá trắng vùng.
- Skeleton đúng hình bố cục thật theo `skeleton-matches-layout`.
- Lỗi về trong lúc skeleton đang giữ: cũng chờ hết mốc rồi mới hiện lỗi theo `error-state-retry`.

**3. Skeleton đúng hình bố cục thật, không spinner che cả trang** (nên)

- Phần đang tải hiện skeleton **cùng hình bố cục** với nội dung thật: cùng số dòng dự kiến, ô vuông ở chỗ logo/ảnh, thanh dài ngắn ở chỗ tiêu đề và dòng phụ.
- Skeleton nằm **đúng chỗ** nội dung sẽ hiện. Phần đã có (tiêu đề trang, thanh lọc, nút) vẫn hiện và dùng được.
- Không phủ cả trang bằng lớp mờ + spinner. Không để trang trắng chỉ có khung đầu, chân.
- Skeleton là khối xám trơn: **không chứa chữ, số, ngày giờ giả** (`no-fake-numbers`).
- Nội dung thật thay skeleton tại chỗ, không làm xô lệch bố cục.
- Vùng đang tải có `aria-busy="true"` và một dòng ẩn `role="status"` "Đang tải lịch đăng". Skeleton tự nó `aria-hidden`.
- Hiệu ứng ánh sáng chạy qua (shimmer) là tuỳ chọn, phải tắt khi người dùng bật giảm chuyển động.

**4. Chỉ báo tải mang thương hiệu: một icon, một chuyển động** (nên)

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
Người dùng cần biết máy đã nhận việc, nhưng chỉ báo nháy lên rồi tắt còn khó chịu hơn không báo.

## Sai và đúng
**Sai:** Cả trang bị che bởi một vòng xoay, không biết đang tải gì và không làm được gì khác.
**Đúng:** Nút vừa bấm đổi thành "Đang xuất…". Danh sách hiện khung xương đúng hình các dòng sắp tới, và chỉ hiện khi chờ quá 300 ms.
**Tại sao khác:** Người dùng thấy trước bố cục và vẫn dùng được phần còn lại của trang.

## Ngoại lệ
**1. Phản hồi theo thời gian chờ (0,1 giây / 1 giây / 10 giây)** (nên)

- Thao tác cập nhật lạc quan (đánh dấu xong, thích): hiện kết quả ngay, chỉ báo khi lỗi. Xem hiệu ứng `optimistic-update`.
- Việc chạy nền rất lâu (xuất dữ liệu cả năm): cho người dùng rời trang và báo khi xong, thay vì giữ họ nhìn thanh tiến độ.

**2. Skeleton hiện sau một nhịp trễ và ở đủ lâu, không nháy** (nên)

- Nút đang gửi form: khoá và đổi chữ ngay lúc bấm theo `busy-submit`.
- Thanh tiến độ của việc dài (tải tệp lên, xuất báo cáo) theo `response-time-feedback`: hiện ngay, vì người dùng chủ động chờ.
- Trang mở lần đầu chưa có nội dung cũ để giữ: trong lúc trễ, vùng để trống nhưng giữ đúng kích thước (không co lại rồi bung ra), sau đó theo hai mốc như thường.

**3. Skeleton đúng hình bố cục thật, không spinner che cả trang** (nên)

- Tải xong trước 300 ms: không hiện skeleton, vì nháy lên rồi tắt chỉ gây rối (`min-loading-duration`).
- Một khối nhỏ đơn lẻ (một thẻ, một video): spinner nhỏ trong khối đó được dùng.
- Việc không phải tải trang (tải tệp lên, xuất tệp) và việc từ 10 giây: dùng thanh tiến độ theo `response-time-feedback`.
- Tải xong mà không có dữ liệu: hiện một dòng nói rõ chưa có gì. Tải lỗi: theo `error-state-retry`.

**4. Chỉ báo tải mang thương hiệu: một icon, một chuyển động** (nên)

- Màn chào lần đầu của app tiêu dùng có minh hoạ thương hiệu: minh hoạ chạy một lần theo `illustration-plays-once`, không lặp, và không dùng làm chỉ báo tải.
- Sản phẩm chưa có logo dạng nét: dùng một vòng tròn xoay một màu.
- Chờ có tiến độ đo được, hoặc từ 10 giây: thanh phần trăm theo `response-time-feedback`.

## Cách kiểm
**1. Phản hồi theo thời gian chờ (0,1 giây / 1 giây / 10 giây)** (nên)

- Bật giả lập mạng chậm (DevTools → Slow 3G), bấm từng nút: nút đổi trạng thái ngay lúc bấm.
- Việc mất 1–10 giây: thấy chữ "Đang …" (và vòng xoay nếu từ 2 giây) tại chỗ bấm; bấm lại không gửi lần hai.
- Việc từ 10 giây: thấy phần trăm tăng dần và nút Huỷ dùng được.
- Việc dưới 1 giây: không có vòng xoay nháy lên rồi tắt.

**2. Skeleton hiện sau một nhịp trễ và ở đủ lâu, không nháy** (nên)

- DevTools → Network, giữ mạng nhanh, bấm đổi bộ lọc, tab, trang: không thấy skeleton chớp lên rồi tắt.
- Đặt mạng chậm (Slow 4G hoặc tự giả lập trễ khoảng 400 ms): skeleton hiện sau một nhịp ngắn và ở đủ lâu để nhìn rõ.
- Trong lúc chờ mốc trễ: nội dung cũ vẫn còn, vùng không trắng ra; vùng có `aria-busy="true"`.
- Xem mã: có một mốc trễ trước khi hiện và một mốc tối thiểu sau khi hiện, cả hai là hằng số có tên, không rải số tay khắp nơi.

**3. Skeleton đúng hình bố cục thật, không spinner che cả trang** (nên)

- Bật giả lập mạng chậm, mở trang: skeleton hiện đúng chỗ, đúng hình (đặt ảnh chụp skeleton cạnh ảnh chụp trang thật để so).
- Trong lúc tải, thanh lọc, tiêu đề, nút đã có vẫn bấm được.
- Đọc skeleton: không có chữ hay số nào.
- Tải xong: không có phần nào nhảy vị trí.
- Bật giảm chuyển động: skeleton đứng yên.

**4. Chỉ báo tải mang thương hiệu: một icon, một chuyển động** (nên)

- Bật giả lập mạng chậm, chuyển sang một trang chưa biết hình nội dung: thấy đúng một icon khoảng 48 px, một chuyển động, chữ "Đang tải…".
- Đếm phần tử đang chuyển động trong chỉ báo: một.
- Thanh đầu trang và điều hướng vẫn bấm được trong lúc chờ.
- Trang biết trước hình nội dung (danh sách, bảng, thẻ): dùng skeleton, không dùng chỉ báo này.
- Bật giảm chuyển động: icon đứng yên, chữ vẫn hiện.

Nguồn: [NN/g — Response Times: The 3 Important Limits](https://www.nngroup.com/articles/response-times-3-important-limits/) · [NN/g — Progress Indicators Make a Slow System Less Insufferable](https://www.nngroup.com/articles/progress-indicators/) · [Vercel Web Interface Guidelines (commit 434b7f9)](https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/AGENTS.md) · [Vercel Web Interface Guidelines — README, mục Minimum loading-state duration (commit 434b7f9)](https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/README.md) · [NN/g — Skeleton Screens 101](https://www.nngroup.com/articles/skeleton-screens/)
