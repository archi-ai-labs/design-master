---
id: illustration-plays-once
name_vi: Animation minh hoạ chạy một lần rồi dừng
rule: "Animation minh hoạ chạy một lần rồi dừng ở khung cuối, chỉ giữ chuyển động nghỉ rất nhẹ. Không lặp lại cả câu chuyện. Reduced motion: hiện thẳng khung cuối."
short: "Animation minh hoạ chạy một lần, dừng ở khung cuối, chỉ giữ chuyển động nghỉ rất nhẹ; reduced motion: hiện khung cuối."
group: illustration
kind: guideline
strength: must
origin: user
quote: "phát lại nhiều quá gây mệt"
components: [image, hero]
interaction: auto
demo: true
related: [svg-path-draw, illustration-beside-text, no-fake-numbers, motion-has-purpose-and-respects-reduced]
autoplay:
  - [wait, 5000]
status: approved
review_note: ""
sources:
  - { title: "WCAG 2.2 — Understanding 2.2.2 Pause, Stop, Hide", url: "https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html" }
  - { title: "MDN — prefers-reduced-motion", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion" }
---
## Quy tắc
- App phải sống động: animation minh hoạ (vẽ nét, các phần tử rơi vào chỗ, dấu ✓ hiện ra) được phép và nên có.
- Câu chuyện minh hoạ **chạy đúng một lần** khi hiện ra, rồi **dừng ở khung cuối**.
- Sau khi dừng chỉ được giữ một chuyển động nghỉ (idle) rất nhẹ: biên độ vài px hoặc đổi độ mờ, nhịp chậm, trên một phần tử nhỏ. Không lặp lại cả câu chuyện, không cho phần tử biến mất rồi xuất hiện lại.
- Luôn tôn trọng `prefers-reduced-motion`: khi bật thì hiện thẳng khung cuối, không chạy câu chuyện, không có idle.
- Thời lượng, easing lấy từ token chuyển động (`dur.*`, `ease.*`) theo phần chuyển động của skill `dm-web`.

## Vì sao
Lần đầu xem, câu chuyện minh hoạ giúp người dùng hiểu trang làm gì. Từ lần thứ hai trở đi nó chỉ là thứ chuyển động liên tục ở rìa mắt, kéo chú ý khỏi dữ liệu và gây mệt. Dừng ở khung cuối giữ được kết quả của câu chuyện (lịch đã xếp, việc đã xong). Idle rất nhẹ cho trang cảm giác còn sống mà không đòi người dùng nhìn. Người nhạy cảm với chuyển động cần tắt được hẳn.

## Sai và đúng
**Sai:** Ba bài rơi vào ô lịch, dấu ✓ tự vẽ, rồi cứ khoảng 2 giây mọi thứ biến mất và chạy lại từ đầu, mãi mãi.
**Đúng:** Cùng câu chuyện đó chạy một lần trong khoảng 1 giây. Sau đó lịch đứng yên với ba bài đã xếp, chỉ dấu ✓ nhấp nhô 1–2px rất chậm. Bật reduced motion thì thấy ngay khung cuối.
**Tại sao khác:** Bản Sai bắt mắt người dùng xem lại câu chuyện đã biết. Bản Đúng kể một lần rồi nhường chỗ cho chữ và nút "Xem lịch".

## Ngoại lệ
- Chỉ báo đang tải (spinner, skeleton shimmer) lặp được trong lúc chờ: đó là trạng thái hệ thống, không phải minh hoạ. Hết chờ thì dừng.
- Quy tắc này chỉ áp cho minh hoạ. Chuyển động lặp ngoài minh hoạ theo `motion-has-purpose-and-respects-reduced`.
- Người dùng chủ động bấm "Xem lại" (ví dụ minh hoạ hướng dẫn): chạy lại một lần nữa rồi lại dừng.

## Cách kiểm
- Tìm `repeat: Infinity`, `iteration-count: infinite`, `loop` trong code minh hoạ: mỗi chỗ phải là idle rất nhẹ (biên độ nhỏ, một phần tử) hoặc chỉ báo đang tải, không phải cả chuỗi.
- Mở trang, đợi 5 giây: minh hoạ phải đã đứng ở khung cuối.
- Bật reduced motion trong hệ điều hành rồi tải lại: thấy ngay khung cuối, không có gì chuyển động.
- Chạy `npx tsx scripts/lint-motion.ts` trên file: lặp vô hạn mà thiếu `useReducedMotion` là lỗi.
