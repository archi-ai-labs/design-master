---
id: landing-entrance-once
name_vi: Trang giới thiệu không đứng im
rule: "Trang giới thiệu (marketing, landing) có chuyển động vào: minh hoạ và thẻ ở màn đầu hiện lần lượt một lần rồi đứng yên; tiêu đề chính hiện ngay, không fade. Mỗi chuyển động có mục đích; giảm chuyển động thì hiện khung cuối."
short: "Landing: minh hoạ, thẻ màn đầu hiện lần lượt một lần rồi dừng; tiêu đề chính hiện ngay; reduced motion: khung cuối."
group: style
kind: guideline
strength: should
origin: user
quote: "Thiếu animation + motion quá nhỉ"
components: [hero, card, image]
interaction: auto
autoplay:
  - [wait, 4000]
related: [list-stagger-reveal, svg-path-draw, hover-lift, content-fade-in, illustration-plays-once, attention-budget]
status: approved
review_note: ""
sources: []
---
## Quy tắc
- Trang giới thiệu (marketing, landing, trang chủ công khai) **không đứng im**: minh hoạ và các thẻ ở màn đầu có chuyển động vào khi trang mở.
- Các phần tử **hiện lần lượt** (stagger) theo `list-stagger-reveal`: trượt lên ngắn và rõ dần, nhịp `staggerStep`, tổng độ trễ của nhóm ≤ ~300ms.
- Chạy **đúng một lần** rồi đứng yên ở khung cuối, như `illustration-plays-once`. Nét vẽ trong minh hoạ dùng `svg-path-draw`; thẻ bấm được thêm `hover-lift`.
- **Tiêu đề chính và chữ LCP hiện ngay** từ HTML, không fade, không trượt: lời khuyên "không fade nội dung màn đầu" của `content-fade-in` áp cho chữ này, không áp cho minh hoạ.
- Mỗi chuyển động phải nói được mục đích (dẫn mắt theo thứ tự đọc, cho biết thẻ bấm được).
- Giảm chuyển động (`prefers-reduced-motion`): hiện thẳng khung cuối, không trượt, không vẽ nét.
- Thời lượng, easing lấy từ token (`dur.*`, `ease.enter`, `distance.*`, `staggerStep.*`).

## Vì sao
Trang giới thiệu phải gây ấn tượng trong vài giây đầu, và một màn hình hoàn toàn tĩnh trông như bản nháp chưa xong. Cho minh hoạ và thẻ hiện lần lượt dẫn mắt từ tiêu đề xuống từng ý theo đúng thứ tự đọc. Giữ tiêu đề hiện ngay thì người đọc không phải chờ chữ, và trang không bị chấm chậm ở chỉ số tải (LCP). Chạy một lần rồi dừng thì có cảm giác sống động mà không làm mệt khi người đọc ở lại lâu.

## Sai và đúng
**Sai:** Màn đầu trang giới thiệu khoá học: tiêu đề, dòng mô tả, một minh hoạ nhỏ và ba thẻ "Nghe", "Nói", "Đọc". Mọi thứ hiện cùng lúc và đứng im.
**Đúng:** Cùng màn đó. Tiêu đề và dòng mô tả có ngay; minh hoạ rồi ba thẻ lần lượt trượt lên và rõ dần, mỗi phần trễ hơn phần trước một nhịp ngắn, sau đó đứng yên. Giảm chuyển động thì mọi thứ hiện ngay ở vị trí cuối.
**Tại sao khác:** Mắt đi theo thứ tự các phần hiện ra, trang có nhịp sống mà chữ chính vẫn đọc được ngay từ đầu.

## Ngoại lệ
- App làm việc (SaaS, dashboard, quản trị) không áp dụng: người dùng mở cùng màn nhiều lần mỗi ngày, chuyển động vào mỗi lần chỉ làm chậm; ở đó `list-stagger-reveal` chỉ dùng tiết chế cho lần tải đầu.
- Chuyển động vào chạy một lần không tính vào giới hạn của `attention-budget`: nó không lặp, không nhấp nháy để kéo chú ý.
- Section dưới màn đầu dùng `scroll-reveal` khi cuộn tới, cũng một lần; không áp cho bảng giá hay điều khoản người đọc cần đọc kỹ.

## Cách kiểm
- Mở trang giới thiệu: minh hoạ và thẻ màn đầu có chuyển động vào; tiêu đề chính có ngay từ khung đầu tiên (xem HTML trả về hoặc quay chậm).
- Đợi vài giây: không phần tử nào còn chạy lại hay lặp.
- Tổng thời gian từ khi trang mở tới khi phần tử cuối đứng yên dưới khoảng 1 giây; thời lượng, easing đều lấy từ token.
- Bật giảm chuyển động: mọi thứ hiện ngay ở vị trí cuối.
- Mỗi chuyển động trả lời được câu "nó giúp người đọc hiểu hay làm gì".
