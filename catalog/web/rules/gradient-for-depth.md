---
id: gradient-for-depth
name_vi: Dùng gradient cho chiều sâu, không để giao diện nhạt nhoà
rule: "Dùng gradient (tĩnh hoặc chuyển động chậm) lấy từ màu thương hiệu để hero, banner, thẻ nổi bật, nút chính và nền có chiều sâu, không phẳng nhạt. Chữ trên gradient đủ tương phản ở chỗ nhạt nhất."
short: "Dùng gradient màu thương hiệu cho hero, banner, thẻ nổi bật, nút chính để có chiều sâu; chữ trên đó vẫn đủ tương phản."
group: style
kind: guideline
strength: should
origin: user
quote: "KHông đúng gradient vẫn ok thậm chí có cả hiệu ứng cũng được để không như vậy nhìn nhạt nhoà lắm"
components: [hero, card, button, page]
interaction: static
demo: true
related: [contrast-aa, red-means-danger, attention-is-warm, mostly-neutral-color, one-accent-per-view, one-primary-action, motion-has-purpose-and-respects-reduced, gradient-ambient-bg, no-glow-affordance, page-banner-always]
status: approved
review_note: ""
verified_at: 2026-12-02
sources:
  - { title: "NN/g — Flat Design: Its Origins, Its Problems, and Why Flat 2.0 Is Better", url: "https://www.nngroup.com/articles/flat-design/" }
  - { title: "W3C — F83: chữ trên ảnh nền không đủ tương phản", url: "https://www.w3.org/WAI/WCAG22/Techniques/failures/F83" }
  - { title: "WCAG 2.2 — Understanding 2.2.2 Pause, Stop, Hide", url: "https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html" }
---
## Quy tắc
- Dùng gradient để bề mặt có chiều sâu và sức sống: hero, banner đầu trang, thẻ nổi bật (số liệu chính, gói khuyến nghị), nút chính, nền trang hay nền section.
- Gradient động (nền trôi chậm, dải màu chuyển nhẹ) cũng được dùng.
- Màu của gradient lấy từ bảng màu thương hiệu / token của dự án: một màu sang bản đậm hơn hay nhạt hơn của nó, hoặc giữa hai màu thương hiệu kề nhau.
- Không lấy gradient tím–xanh mặc định của template khi thương hiệu không có hai màu đó.
- Không dùng đỏ, cam của màu trạng thái làm màu trang trí trong gradient (`red-means-danger`, `attention-is-warm`).
- Chữ và icon đặt trên gradient đạt tương phản ở **chỗ nhạt nhất** của gradient (`contrast-aa`).
- Gradient động chạy chậm, có nút tạm dừng khi chạy quá 5 giây, và đứng yên khi bật giảm chuyển động (`motion-has-purpose-and-respects-reduced`, cách làm ở `gradient-ambient-bg`).
- Nên để phẳng vùng nhiều dữ liệu (bảng, ô nhập) cho dễ đọc; gradient đặt ở vùng nhấn quanh chúng.

## Vì sao
Giao diện toàn màu phẳng trông nhạt nhoà: không có chiều sâu, mắt không thấy đâu là phần chính, sản phẩm thiếu sức sống. Gradient từ màu thương hiệu tạo lớp và điểm nhấn mà không cần thêm phần tử nào. NN/g cũng chỉ ra thiết kế phẳng hoàn toàn bỏ mất các tín hiệu thị giác, và hướng "Flat 2.0" dùng bóng, vùng sáng, lớp nhẹ để lấy lại chiều sâu. Cái giá phải trả là tương phản: nền đổi màu theo từng chữ, nên phải đo ở chỗ bất lợi nhất như với chữ trên ảnh nền (WCAG F83).

## Sai và đúng
**Sai:** Thẻ "Doanh thu tháng 12": phần đầu nền xám nhạt phẳng, tiêu đề xám, số 248.500.000 ₫ màu mực; nút "Xem báo cáo" một màu xanh phẳng. Đọc được, nhưng thẻ nhạt nhoà, lẫn vào nền.
**Đúng:** Cùng thẻ, cùng nội dung. Phần đầu là gradient từ màu nhấn xanh sang xanh đậm của chính nó, chữ trắng đặc; nút "Xem báo cáo" cũng là gradient xanh sang xanh đậm.
**Tại sao khác:** Thẻ có chiều sâu và nổi lên như số liệu chính của trang, mà không thêm màu thứ hai. Chữ trắng đặc trên chỗ nhạt nhất của gradient vẫn đạt khoảng 5.5:1, nên đẹp hơn mà không khó đọc hơn.

## Ngoại lệ
- Gradient kỹ thuật (mặt nạ mờ dần ở mép minh hoạ, bóng mờ báo còn nội dung khi cuộn, skeleton đang tải) không phải gradient trang trí; giữ theo quy tắc riêng của chúng (vd. `page-banner-always`).
- Thương hiệu có gradient chính thức (ghi trong DESIGN.md): dùng đúng gradient đó, kể cả khi nó không theo cách phối ở trên.

## Cách kiểm
- Nhìn màn hình: hero, banner, thẻ nổi bật hay nút chính có chiều sâu; không phải mọi bề mặt đều là một màu phẳng.
- Với mỗi gradient: các màu trong đó có trong bảng màu thương hiệu hoặc token của dự án; không phải tím–xanh mặc định, không có đỏ, cam trạng thái.
- Đo tương phản chữ và icon ở chỗ nhạt nhất của gradient (với gradient động: ở lúc đốm sáng nhất nằm sau chữ): chữ thường ≥ 4.5:1, chữ lớn ≥ 3:1.
- Chữ trên gradient không dùng độ mờ (`/ .85`, `opacity`) làm tụt tương phản dưới chuẩn.
- Gradient động: bật giảm chuyển động rồi tải lại, nền đứng yên; chạy quá 5 giây thì có nút tạm dừng thấy được; `npm run lint:motion` không báo lỗi.
