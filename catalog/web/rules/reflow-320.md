---
id: reflow-320
name_vi: Rộng 320 px không phải cuộn ngang
rule: "Ở bề rộng 320 CSS px (bằng 1280 px phóng to 400%), mọi nội dung và chức năng vẫn dùng được mà không phải cuộn ngang. Chỉ bảng dữ liệu, bản đồ, sơ đồ được cuộn hai chiều."
short: "Ở 320 CSS px, mọi nội dung và chức năng dùng được không cuộn ngang; chỉ bảng dữ liệu, bản đồ, sơ đồ được cuộn hai chiều."
group: layout
kind: guideline
strength: must
scope: fixed
origin: proposed
components: [page, navigation, list, image]
interaction: static
related: [aligned-form-grid, sticky-table-header, readable-line-length, illustration-beside-text, page-banner-always]
status: approved
review_note: ""
sources:
  - { title: "WCAG 2.2 — Understanding SC 1.4.10 Reflow (AA)", url: "https://www.w3.org/WAI/WCAG22/Understanding/reflow.html" }
---
## Quy tắc
- Thu trang về **320 CSS px** (hoặc phóng 400% ở cửa sổ 1280 px): đọc và dùng được mọi thứ chỉ bằng cuộn dọc.
- Không mất nội dung hay chức năng khi co: thứ bị ẩn ở màn hẹp phải mở lại được (menu, cột phụ).
- Bố cục nhiều cột (sidebar + nội dung, lưới thẻ) xếp chồng thành một cột; dùng flex/grid tự xuống dòng, không đặt `width` cố định bằng px cho khối chính.
- Chuỗi dài không có khoảng trắng (đường dẫn, email, mã) tự ngắt dòng: `overflow-wrap: anywhere`.
- Ảnh và minh hoạ co theo khung (`max-width: 100%`).
- Form: theo `aligned-form-grid` (một cột, ô rộng 100%). Quy tắc này lo phần còn lại của trang.
- Bảng dữ liệu được cuộn ngang **trong khung riêng của bảng**, trang vẫn không cuộn ngang; chữ trong từng ô vẫn phải xuống dòng.

## Vì sao
Người phóng to 400% để đọc, hoặc dùng điện thoại hẹp, sẽ không đọc nổi nếu mỗi dòng bắt phải cuộn ngang qua lại. WCAG 2.2 tiêu chí 1.4.10 (mức AA) đặt mốc 320 CSS px, tương đương cửa sổ 1280 px phóng 400%. Tiêu chí chỉ miễn cho phần cần bố cục hai chiều mới hiểu được: bảng dữ liệu, bản đồ, sơ đồ, video, trò chơi.

## Sai và đúng
**Sai:** Trang "Kênh TikTok" có bố cục cố định 540 px: sidebar luôn nằm cạnh nội dung, đường dẫn dài không ngắt dòng. Trong khung 320 px nội dung bị cắt, phải cuộn ngang mới đọc hết câu.
**Đúng:** Cùng nội dung trong khung 320 px. Menu thành một hàng trên cùng, nội dung một cột, đường dẫn tự ngắt dòng. Chỉ cuộn dọc.
**Tại sao khác:** Mỗi dòng nằm trọn trong khung, nên người phóng to đọc liền một mạch từ trên xuống thay vì cuộn ngang sau mỗi dòng.

## Ngoại lệ
- Bảng dữ liệu, bản đồ, sơ đồ, biểu đồ chi tiết, trình chỉnh ảnh hoặc video: được cuộn hai chiều trong khung riêng của chúng.
- Thanh công cụ của trình soạn thảo phức tạp: được thu vào menu "Thêm", nhưng mọi nút vẫn phải tới được.

## Cách kiểm
- Mở DevTools, đặt bề rộng 320 px (hoặc cửa sổ 1280 px, phóng 400%).
- Đi qua từng trang: không có thanh cuộn ngang ở cấp trang.
- Đọc hết mọi đoạn chữ, đường dẫn, nút: không có gì bị cắt hay che.
- Mở menu, dialog, dropdown ở bề rộng đó: vẫn dùng được, không tràn ra ngoài khung.
- Bảng rộng: chỉ khung bảng cuộn ngang, trang không cuộn.
