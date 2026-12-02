---
id: error-state-retry
name_vi: Tải lỗi thì có nút Thử lại, giữ phần đã tải
rule: "Một phần trang tải lỗi thì chỉ phần đó báo lỗi, ngay tại chỗ: nói bằng lời thường cái gì chưa tải được, kèm nút \"Thử lại\" tải lại đúng phần đó. Các phần đã tải giữ nguyên, không thay cả trang bằng trang lỗi."
short: "Phần trang tải lỗi thì báo tại chỗ bằng lời thường + nút “Thử lại” đúng phần đó; giữ phần đã tải, không thay cả trang."
group: feedback
kind: pattern
strength: should
origin: proposed
components: [card, button, page]
interaction: tap
related: [skeleton-matches-layout, hide-empty-sections, plain-words, helpful-error-messages, red-means-danger, success-fades-error-stays, content-fade-in]
autoplay:
  - [click, "text=Thử lại"]
  - [wait, 2200]
status: approved
review_note: ""
sources:
  - { title: "NN/g — 10 Usability Heuristics (#9 Help users recognize, diagnose, and recover from errors)", url: "https://www.nngroup.com/articles/ten-usability-heuristics/" }
  - { title: "NN/g — Error-Message Guidelines: offer constructive advice", url: "https://www.nngroup.com/articles/error-message-guidelines/" }
  - { title: "GOV.UK Design System — Problem with the service pages", url: "https://design-system.service.gov.uk/patterns/problem-with-the-service-pages/" }
---
## Quy tắc
- Lỗi khoanh đúng **phần** bị lỗi (thẻ, khối, bảng). Phần khác đã tải xong giữ nguyên và dùng được.
- Chỗ lỗi gồm: icon ⚠ đỏ, câu lời thường nói cái gì chưa tải được và nên làm gì ("Chưa tải được bình luận mới. Kiểm tra mạng rồi thử lại."), nút **"Thử lại"**.
- "Thử lại" chỉ tải lại phần lỗi, hiện skeleton của phần đó trong lúc tải (`skeleton-matches-layout`).
- Phần đã có dữ liệu cũ mà lần cập nhật sau lỗi: giữ dữ liệu cũ, thêm một dòng "Chưa cập nhật được, đang hiện dữ liệu lúc 09:05" kèm "Thử lại".
- Không hiện mã lỗi, "Error 500", "Request failed" (`plain-words`); mã hỗ trợ nếu cần thì để nhỏ, phụ.
- Thử lại nhiều lần vẫn lỗi: thêm đường khác (liên hệ hỗ trợ, quay lại sau).
- Một phần tải lỗi **không phải** phần rỗng: không được ẩn nó đi theo `hide-empty-sections`, vì người dùng sẽ tưởng không có dữ liệu.

## Vì sao
Người dùng cần biết phần nào hỏng và có một bước để thoát ra, thay vì mất luôn cả trang đang dùng được. Heuristic số 9 của NN/g yêu cầu thông báo lỗi nói rõ vấn đề và gợi ý cách khắc phục; NN/g cũng ghi chỉ nêu vấn đề là chưa đủ, phải đưa cách sửa. Với lỗi tải, cách sửa người dùng tự làm được thường là thử lại, nên nút Thử lại là bước khắc phục đó; GOV.UK cũng bảo nói rõ người dùng làm gì tiếp ("thử lại sau").

## Sai và đúng
**Sai:** Khối "Bình luận mới" tải lỗi làm cả khung thành dòng "Đã xảy ra lỗi." Lịch đăng tuần này vừa tải xong cũng biến mất, và không có nút nào để thử lại.
**Đúng:** "Lịch đăng tuần này" vẫn hiện đủ. Chỉ khối "Bình luận mới" hiện ⚠ "Chưa tải được bình luận mới. Kiểm tra mạng rồi thử lại." cùng nút "Thử lại". Bấm vào: khối hiện skeleton rồi ra hai bình luận.
**Tại sao khác:** Một chỗ hỏng chỉ ảnh hưởng đúng chỗ đó. Người dùng biết cái gì thiếu và sửa được bằng một cú bấm, không phải tải lại cả trang.

## Ngoại lệ
- Cả trang không tải được gì (mất mạng ngay từ đầu, máy chủ sập): dùng trang lỗi toàn trang, vẫn bằng lời thường và vẫn có "Thử lại".
- Lỗi không thể tự hết khi thử lại (không có quyền xem, kênh đã bị gỡ): không hiện "Thử lại"; nói rõ lý do và việc cần làm ("Kết nối lại Facebook").

## Cách kiểm
- Chặn một API bằng DevTools (Network → Block request URL), tải trang: chỉ khối dùng API đó báo lỗi; các khối khác vẫn hiện.
- Đọc câu lỗi: không có mã lỗi, nói rõ cái gì chưa tải được.
- Bỏ chặn, bấm "Thử lại": chỉ khối đó tải lại, có skeleton, rồi hiện dữ liệu.
- Chặn lại và bấm "Thử lại" vài lần: khối vẫn báo lỗi, trang không vỡ.
