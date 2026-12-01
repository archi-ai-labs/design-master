---
id: optimistic-update
name: Optimistic update
name_vi: Cập nhật lạc quan (đổi ngay, lỗi thì hoàn tác)
category: state
purpose: [feedback, status]
components: [list, toggle, button]
platforms: [web-desktop, web-mobile, ios, android]
intensity: subtle
cost: low
a11y_risk: low
systems:
  saas: { fit: recommended, note: "Đánh dấu xong, đổi tên, kéo thả sắp xếp, gán nhãn: thao tác thành công >99%. Đổi ngay, rollback có thông báo rõ dòng nào lỗi." }
  marketing: { fit: restrained, note: "Ít dữ liệu người dùng để ghi. Chỉ cho vote/like/đăng ký nhận tin; form liên hệ vẫn nên chờ xác nhận gửi thành công." }
  ecommerce: { fit: recommended, note: "Thêm giỏ, wishlist, đổi số lượng. KHÔNG áp cho đặt hàng/thanh toán/áp mã giảm giá: giá và tồn kho phải do server xác nhận." }
  fintech: { fit: avoid, note: "Chuyển tiền, đổi hạn mức, khoá thẻ: hiện kết quả trước khi ngân hàng xác nhận là nói dối về tiền. Dùng trạng thái chờ rõ ràng (pessimistic)." }
params:
  duration: "Tick spring.snappy (~200ms); tick ra dur.xs (100ms); chữ nhạt dur.sm (150ms); loé đỏ khi rollback dur.xl (700ms)"
  easing: "Tick spring.snappy; ra ease.exit; chữ và loé ease.standard"
  other: "Trạng thái chờ = opacity 0.65 (trạng thái cuối 0.5); rollback: lớp đỏ opacity 0.18 → 0 + câu lỗi role=alert ở lại, có nút Thử lại; server giả lập 900ms"
reduced_motion: "Bỏ scale của tick và lớp loé; giữ đổi trạng thái tức thì và câu thông báo lỗi. Bản chất pattern (đổi ngay) không phụ thuộc chuyển động."
interaction: tap
related: [toggle-spring, button-state-morph, row-highlight-flash, list-add-remove, success-fades-error-stays, response-time-feedback, busy-submit]
status: approved
review_note: ""
sources:
  - { title: "React — useOptimistic", url: "https://react.dev/reference/react/useOptimistic" }
  - { title: "NN/g — Response Times: The 3 Important Limits", url: "https://www.nngroup.com/articles/response-times-3-important-limits/" }
---

## Là gì
Khi người dùng thao tác (đánh dấu xong một việc), giao diện hiện kết quả **ngay lập tức** như thể server đã đồng ý, rồi mới gửi request. Nếu server báo lỗi, giao diện hoàn tác về trạng thái cũ, loé đỏ dòng đó một nhịp và nói rõ việc gì không lưu được. Câu lỗi ở lại kèm nút "Thử lại" tới khi người dùng xử lý. Chuyển động ở đây phục vụ hai khoảnh khắc: đổi ngay (tick bật ra) và hoàn tác (loé đỏ).

Cách báo lỗi (role, ở lại bao lâu, nút gì) là việc của rule `success-fades-error-stays`. Hiệu ứng này chỉ lo nhịp tick và nhịp loé.

## So với bản thuần
**Bản thuần:** Cập nhật bi quan (pessimistic): bấm → dòng hiện Đang lưu… → 900ms sau mới có dấu tick. Mỗi thao tác đều có một khoảng chờ mà người dùng phải ngồi nhìn. Lỗi thì dòng không đổi, chỉ thêm câu báo lỗi.

**Có hiệu ứng:** Bấm là tick bật ra ngay, chữ gạch ngang và hơi nhạt (đang đồng bộ). Thao tác tiếp theo không phải chờ. Lỗi (dòng #1044): tick tự gỡ, dòng loé đỏ, câu lỗi nói đã hoàn tác và ở lại cùng nút "Thử lại".

**Tại sao khác:**
- *Phản hồi <100ms:* thao tác với độ trễ mạng 300–1000ms cảm giác "nặng". Optimistic đưa phản hồi về ngưỡng nhân quả trực tiếp; người dùng làm liên tiếp 10 việc mà không bị ngắt nhịp.
- *Xác suất:* nếu thao tác thành công 99%+, bắt 100% người dùng chờ để phòng 1% lỗi là chi phí sai chỗ.
- *Rollback cần chuyển động:* khi tick âm thầm biến mất 1s sau, người dùng đã nhìn chỗ khác, không bao giờ phát hiện (change blindness). Loé đỏ + câu lỗi là bắt buộc, không phải trang trí.
- *Trạng thái chờ nhẹ:* chữ nhạt hơn một chút báo "chưa chắc chắn" mà không chặn thao tác.

**Khi bản thuần tốt hơn:** Mọi thứ liên quan tiền, pháp lý, tồn kho, hoặc không đảo ngược được (gửi email, chuyển tiền, đặt hàng). Thao tác có tỉ lệ lỗi cao (validation phía server phức tạp). Thao tác mà người khác thấy ngay (công khai bài viết). Ở đó, chờ là trung thực, và button-state-morph cho chờ dễ chịu hơn.

## Khi dùng / khi tránh
- **Dùng:** checkbox việc cần làm, like/vote, đổi tên, sắp xếp, gán nhãn, đánh dấu đã đọc, thêm vào giỏ/wishlist.
- **Tránh:** thanh toán, chuyển tiền, đặt hàng, xoá vĩnh viễn, gửi tin nhắn ra ngoài; thao tác mà rollback gây hậu quả dây chuyền (UI đã cho thao tác tiếp trên dữ liệu chưa chắc).
- **Fintech, thanh toán:** không làm lạc quan (khớp `systems.fintech: avoid`). Chờ server xác nhận, báo đang làm theo `busy-submit` và `response-time-feedback`.

## Thông số
- Đổi trạng thái: tick `spring.snappy` (người dùng chạm trực tiếp, có thể bấm lại giữa chừng); ra `dur.xs` `ease.exit`.
- Trạng thái chờ: opacity thấp hơn trạng thái cuối một chút (0.65 vs 0.5), `dur.sm` `ease.standard`. Không spinner cho từng dòng.
- Rollback: lớp màu danger opacity ~0.18 → 0 trong `dur.xl` (700ms). Cùng lúc hiện câu lỗi `role="alert"` nêu tên mục, kèm nút "Thử lại" và ✕. Câu lỗi không tự tắt bằng hẹn giờ (`success-fades-error-stays`).
- Chặn bấm lại khi đang pending, hoặc xếp hàng request theo thứ tự để không race.

## Lỗi thường gặp
- Rollback im lặng: dữ liệu tự quay về mà không thông báo. Người dùng tin việc đã xong.
- Câu lỗi tự tắt sau vài giây: người dùng nhìn chỗ khác lúc đó là bỏ lỡ, và không có đường làm lại.
- Không giữ giá trị cũ để rollback (đặc biệt khi bấm nhiều lần liên tiếp): rollback về sai trạng thái.
- Race condition: request 2 về trước request 1, UI hiện trạng thái của request cũ.
- Áp optimistic cho tạo mới bản ghi mà chưa có ID thật: các thao tác tiếp theo trên bản ghi đó lỗi.

## Ghi chú nền tảng
- **Web (React):** `useOptimistic` (React 19) hoặc `onMutate`/rollback của TanStack Query.
- **iOS / Android:** cùng pattern; offline-first app (đồng bộ sau) là trường hợp mở rộng, cần hàng đợi và hiển thị chưa đồng bộ rõ hơn.
- **Mọi nền tảng:** câu lỗi phải được công nghệ hỗ trợ đọc; loé màu không đủ với người mù màu.
