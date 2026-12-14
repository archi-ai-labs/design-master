---
id: scroll-more-hint
name_vi: Còn nội dung bên dưới thì có dấu hiệu
rule: "Vùng cuộn có nội dung bị cắt ở đáy (popover, panel, trang dài) hiện một mũi tên xuống đơn giản trong vòng tròn có viền mảnh, dính đáy; bấm thì cuộn xuống. Mũi tên nhích nhẹ vài lần khi hiện rồi đứng yên, ẩn khi gần cuối; giảm chuyển động thì không nhích."
short: "Vùng cuộn bị cắt ở đáy: mũi tên ↓ trong vòng tròn viền, dính đáy, bấm thì cuộn, nhích vài lần rồi đứng, ẩn khi gần cuối."
group: controls
kind: pattern
strength: must
origin: user
quote: "Thêm dấu hiệu là còn kéo xuống được animation nhẹ để user biết là còn tiếp"
components: [page, popover, button]
interaction: auto
autoplay:
  - [wait, 2400]
  - [click, "text=Cuộn xuống"]
  - [wait, 1600]
  - [scroll, "[data-scroll]", start, 500]
  - [wait, 900]
related: [illustration-plays-once, attention-budget, overscroll-contain]
status: approved
review_note: ""
sources: []
---
## Quy tắc
- Vùng cuộn mà phần dưới bị cắt (nhất là popover, panel cố định chiều cao, nơi không thấy thanh cuộn) có **một mũi tên xuống** dính đáy, giữa vùng: mũi tên đơn giản, không chữ, nằm trong **vòng tròn có viền mảnh** cùng màu nền, bóng rất nhẹ; vòng tròn 44×44 cũng là vùng bấm (`touch-target-size`), `aria-label="Cuộn xuống"`.
- Kèm một lớp mờ dần ở mép dưới để thấy nội dung đang tiếp tục.
- Bấm mũi tên thì cuộn xuống khoảng một màn của vùng đó, cuộn mượt.
- Khi hiện, mũi tên **nhích nhẹ 2–3 lần rồi đứng yên** (`illustration-plays-once`); không nhích mãi.
- **Ẩn** khi đã cuộn gần cuối; hiện lại khi cuộn lên.
- Giảm chuyển động (`prefers-reduced-motion`): mũi tên vẫn hiện, mũi tên không nhích, cuộn không mượt.

## Vì sao
Trong popover và panel, thanh cuộn thường ẩn, nên phần bị cắt ở đáy trông như là hết. Người dùng không biết còn phần dưới và bỏ lỡ nó. Một dấu hiệu nhỏ có chuyển động ngắn kéo mắt xuống đúng lúc, rồi đứng yên để không làm phiền.

## Sai và đúng
**Sai:** Danh sách chỉ số trong panel dừng ở mép dưới khung, không có dấu gì cho biết còn "Swap", "Thời gian bật" bên dưới.
**Đúng:** Cùng danh sách, đáy có lớp mờ và một mũi tên xuống trong vòng tròn viền mảnh; mũi tên nhích ba lần rồi đứng. Bấm thì cuộn xuống, tới gần cuối thì mũi tên ẩn.
**Tại sao khác:** Bản đúng cho biết còn nội dung và cho một cách tới đó bằng một cú bấm.

## Ngoại lệ
- Trang web cuộn cả trang có thanh cuộn hiện sẵn và nội dung rõ ràng tiếp tục (dòng bị cắt ngang) thì không cần mũi tên.
- Trên một màn hình chỉ một chuyển động gây chú ý chạy tại một lúc (`attention-budget`); có chuyển động khác quan trọng hơn thì mũi tên đứng yên ngay.

## Cách kiểm
- Mở từng popover, panel có chiều cao cố định với nội dung dài: đáy có mũi tên xuống trong vòng tròn.
- Đếm số lần mũi tên nhích: 2–3 lần rồi đứng.
- Cuộn tới gần cuối: mũi tên ẩn. Cuộn lên: mũi tên hiện lại.
- Bật giảm chuyển động: mũi tên vẫn có, không nhích.
