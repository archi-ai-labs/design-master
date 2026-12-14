---
id: motion-has-purpose-and-respects-reduced
name_vi: Chuyển động có mục đích và tắt được
rule: "Chuyển động chỉ để giải thích thay đổi hoặc phản hồi thao tác. Giảm chuyển động thì giữ độ mờ, màu; bỏ trượt, phóng, parallax. Thứ gì tự hiện, tự mất đều động cả lúc vào lẫn ra; ra nhanh hơn vào. Chỉ lặp vô hạn cho chỉ báo chờ, idle nhẹ, hoặc khi có nút dừng."
short: "Chuyển động chỉ để giải thích thay đổi, phản hồi; giảm chuyển động thì bỏ trượt, phóng to, parallax; ra nhanh hơn vào."
group: feedback
kind: guideline
strength: must
scope: fixed
origin: proposed
components: [page, list, hero]
interaction: tap
related: [illustration-plays-once, attention-budget, gesture-has-alternative, marquee-loop, gradient-ambient-bg, badge-pulse, skeleton-shimmer, parallax-layers]
autoplay:
  - [wait, 1200]
  - [click, "text=Tạm dừng"]
  - [wait, 600]
  - [click, "text=Xem chi tiết"]
  - [wait, 1400]
  - [click, "text=Đóng"]
  - [wait, 1200]
status: rejected
review_note: ""
sources:
  - { title: "WCAG 2.2 Understanding 2.2.2: Pause, Stop, Hide", url: "https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html" }
  - { title: "WCAG 2.2 Understanding 2.3.3: Animation from Interactions", url: "https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html" }
  - { title: "NN/g: Animation for Attention and Comprehension", url: "https://www.nngroup.com/articles/animation-usability/" }
  - { title: "MDN: prefers-reduced-motion", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion" }
---
## Quy tắc
- Mỗi chuyển động phải nói được nó làm gì: giải thích một thay đổi (vật đến từ đâu, đi đâu, cái gì vừa đổi) hoặc phản hồi một thao tác. Không nói được thì bỏ.
- Thứ **tự hiện hoặc tự mất** (thẻ gợi ý, thanh nổi, toast, bong bóng, banner hiện khi cuộn) có chuyển động **cả lúc vào lẫn lúc ra**: không bật ra hay tắt cụp trong một khung hình. Lúc ra ngắn hơn lúc vào, nhưng vẫn có. Giảm chuyển động thì cả hai chiều chỉ đổi độ mờ.
- Phần tử rời đi nhanh hơn lúc vào (ví dụ vào `dur.md`, ra `dur.sm`): thông tin cũ đã hết hạn, không cần giữ mắt.
- Khi người dùng bật giảm chuyển động (`prefers-reduced-motion`):
  - giữ: đổi độ mờ, đổi màu, phản hồi nhỏ tại chỗ (nhấn, focus);
  - bỏ: trượt quãng dài, phóng to thu nhỏ, xoay, parallax, chuyển động gắn cuộn;
  - trạng thái mới vẫn hiện ra đủ, chỉ không có đường đi.
- Lặp vô hạn chỉ được dùng cho chỉ báo đang chờ (spinner, skeleton shimmer), và dừng ngay khi xong. Riêng minh hoạ được giữ một chuyển động nghỉ rất nhẹ sau khi dừng, theo `illustration-plays-once`.
- Chuyển động khác tự chạy quá 5 giây (dải chữ chạy, nền động) phải có nút tạm dừng thấy được (WCAG 2.2.2).
- Minh hoạ chạy một lần rồi dừng theo `illustration-plays-once`. Số chuyển động gây chú ý trên một màn theo `attention-budget`.
- Thời lượng, easing lấy từ token (`dur.*`, `ease.*`).

## Vì sao
Chuyển động không có mục đích kéo mắt khỏi nội dung mà không cho người dùng biết thêm điều gì. NN/g phân biệt chuyển động giúp hiểu (vật đi đâu, cái gì đổi) với chuyển động chỉ để trang trí, loại sau làm chậm và gây xao nhãng. Người có rối loạn tiền đình có thể chóng mặt khi thấy vật trượt, phóng to hay parallax, nên WCAG 2.3.3 khuyên cho tắt chuyển động do thao tác gây ra. Chuyển động tự chạy liên tục làm người khó tập trung không đọc được trang, nên WCAG 2.2.2 (mức A) yêu cầu dừng được.

## Sai và đúng
**Sai:** Dải tin "📣 Ưu đãi tháng 12…" chạy ngang mãi, không có cách dừng, bật giảm chuyển động cũng vẫn chạy. Bấm "Xem chi tiết" thì bảng chi tiết bay từ ngoài khung vào trong 700ms, bấm "Đóng" thì bay ra chậm như lúc vào.
**Đúng:** Dải tin có nút "Tạm dừng", bấm là đứng yên. Bảng chi tiết mờ dần vào tại chỗ, nhích 8px trong 240ms, đóng thì mờ đi trong 150ms. Bật giảm chuyển động: dải tin đứng yên, bảng chỉ đổi độ mờ.
**Tại sao khác:** Bản Đúng chỉ dùng chuyển động để nói bảng vừa mở hay đóng, và cho người dùng dừng thứ trang trí. Người nhạy cảm với chuyển động tắt được nó mà không mất thông tin nào.

## Ngoại lệ
- Chuyển động đi theo tay người dùng (kéo, vuốt) vẫn giữ khi bật giảm chuyển động, vì nó không tự chạy. Bỏ phần quán tính và nảy sau khi thả tay.
- Trang marketing, onboarding được dùng chuyển động biểu cảm hơn (`dur.xl`), nhưng vẫn chạy một lần và tắt được.

## Cách kiểm
- Với mỗi animation trên màn hình, viết một câu: nó giải thích thay đổi gì hoặc phản hồi thao tác nào. Không viết được thì bỏ.
- Bật giảm chuyển động trong hệ điều hành rồi tải lại: không còn trượt, phóng, xoay, parallax; trạng thái vẫn đổi đúng.
- Tìm `repeat: Infinity`, `infinite` trong code: mỗi chỗ là chỉ báo đang chờ, idle rất nhẹ của minh hoạ, hoặc có nút tạm dừng thấy được.
- So thời lượng vào và ra của cùng một phần tử: ra ngắn hơn.
- Xem cả lúc mỗi thẻ gợi ý, thanh nổi, toast **biến mất** (cuộn qua, hết giờ, bấm đóng), không chỉ lúc hiện: không cái nào tắt cụp. Trong code, phần tử điều kiện có animation vào thì cũng có `exit` (bọc trong `AnimatePresence`) hoặc transition khi ẩn.
- Chạy `npm run lint:motion`: không có lỗi `infinite-no-reduce`.
