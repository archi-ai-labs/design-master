---
id: attention-budget
name_vi: Mỗi lúc chỉ một thứ chuyển động để gây chú ý
rule: "Trên một màn hình, tại một lúc, chỉ có tối đa một chuyển động gây chú ý (nhịp lan, lắc, nhấp nháy). Hiệu ứng ăn mừng chỉ cho mốc thật và hiếm, không cho thao tác hằng ngày."
short: "Mỗi màn hình mỗi lúc tối đa một chuyển động gây chú ý (lan, lắc, nhấp nháy); ăn mừng chỉ cho mốc thật, hiếm."
group: feedback
kind: guideline
strength: should
origin: proposed
components: [badge, toast, button]
interaction: auto
related: [attention-is-warm, key-control-prominent, motion-has-purpose-and-respects-reduced, badge-pulse, nudge-wiggle, celebration-confetti, like-burst, validation-shake, row-highlight-flash]
autoplay:
  - [wait, 6500]
status: approved
review_note: ""
sources:
  - { title: "NN/g: Animation for Attention and Comprehension", url: "https://www.nngroup.com/articles/animation-usability/" }
  - { title: "NN/g: The Role of Animation and Motion in UX", url: "https://www.nngroup.com/articles/animation-purpose-ux/" }
  - { title: "WCAG 2.2 Understanding 2.2.2: Pause, Stop, Hide", url: "https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html" }
---
## Quy tắc
- Chuyển động gây chú ý gồm: nhịp lan quanh badge, lắc gợi ý, lắc báo lỗi, nhấp nháy dòng, confetti, hạt bắn quanh nút. Trên một màn hình, tại một lúc, chỉ một cái chạy.
- Nhiều thứ cùng cần chú ý thì chọn cái quan trọng nhất cho chuyển động. Những cái còn lại dùng màu ấm (`attention-is-warm`), số trên badge, hoặc thứ tự trong danh sách.
- Chuyển động gây chú ý chạy vài nhịp rồi dừng (khoảng 3 nhịp hoặc 3 giây). Người dùng đã nhìn thấy hay đã xử lý thì không chạy lại.
- Ăn mừng (confetti, hạt bắn) chỉ cho mốc thật và hiếm: xong onboarding, xuất bản bài đầu tiên, đạt mục tiêu. Không cho thao tác hằng ngày (lưu, gửi, đánh dấu xong) hay thao tác lặp trong danh sách.
- Phản hồi nhỏ ngay chỗ bấm (nhấn, đổi nhãn nút) và chỉ báo đang chờ không tính vào giới hạn này.

## Vì sao
Mắt ngoại vi bắt chuyển động trước mọi thứ khác, nên hai thứ cùng chuyển động sẽ tranh nhau và cả hai mất tác dụng. NN/g ghi chuyển động là cách gây chú ý rất mạnh, vì thế dễ thành xao nhãng khi dùng nhiều. Ăn mừng lặp lại hằng ngày cũng thành nhiễu: lần thứ mười không còn là phần thưởng, chỉ còn là thứ phải chờ.

## Sai và đúng
**Sai:** Thẻ "Tổng quan tuần này": chuông thông báo nhịp lan, huy hiệu "Chờ duyệt · 3" nhấp nháy, nút "Nâng cấp" lắc mỗi vài giây. Cả ba chạy cùng lúc và không bao giờ dừng.
**Đúng:** Cùng thẻ, chỉ chuông nhịp lan 3 nhịp rồi dừng. "Chờ duyệt · 3" là huy hiệu cam đứng yên, nút "Nâng cấp" đứng yên. Sau khoảng 3 giây cả thẻ yên lặng.
**Tại sao khác:** Mắt biết ngay chỗ cần nhìn vì chỉ một thứ chuyển động, rồi đọc được phần còn lại. Bài chờ duyệt vẫn nổi bật nhờ màu ấm và con số, không cần nhấp nháy.

## Ngoại lệ
- Lỗi chặn việc đang làm (gửi form bị từ chối) được kèm cú lắc của nó ngay cả khi nơi khác đang có chuyển động; lúc đó dừng chuyển động gây chú ý kia.
- Trang marketing có một chuyển động chủ đạo ở hero: vẫn tính là một, phần còn lại của trang đứng yên.

## Cách kiểm
- Mở từng màn hình ở trạng thái nhiều việc nhất (nhiều thông báo, nhiều việc chờ). Đếm số thứ đang tự chuyển động cùng lúc: nhiều hơn một là sai.
- Đợi 5 giây: mọi chuyển động gây chú ý đã dừng.
- Liệt kê chỗ dùng confetti, hạt bắn: mỗi chỗ là mốc hiếm, không phải thao tác hằng ngày.
