---
id: hook-first-cta-last
name_vi: "Cảnh đầu gây chú ý, cảnh cuối kêu gọi"
rule: "Cảnh đầu là câu mở gây chú ý (dưới 3 giây, ngược với thói quen người xem nhưng không ngược với thứ thương hiệu bán); cảnh cuối là lời kêu gọi."
short: "Cảnh đầu: câu mở gây tò mò, dưới 3 giây, không ngược thứ mình bán. Cảnh cuối: lời kêu gọi."
group: script
kind: content
strength: should
origin: user
quote: "Cảnh đầu là câu mở gây chú ý, cảnh cuối là lời kêu gọi."
components: [narration, title, outro]
interaction: static
demo: false
related: [scene-type-by-content]
status: approved
review_note: ""
---
## Quy tắc
- Lời đọc `## s01` là câu mở gây chú ý:
  - đọc xong **dưới 3 giây**;
  - nói điều bất ngờ hoặc **ngược với thói quen** của người xem, để họ hỏi "vì sao?", và phần sau của video trả lời được câu đó;
  - không chỉ tả một cảnh ("Bé đang chơi vui vẻ") vì không gợi câu hỏi nào;
  - **không ngược với thứ thương hiệu đang bán**: được chê một cách làm sai của người xem, không được chê điều sản phẩm dạy hay bán. Trước khi dựng, đối chiếu câu mở với sản phẩm của thương hiệu.
- Lời đọc cảnh cuối là lời kêu gọi (dựng thành `outro`, có `cta` khi có).

## Vì sao
Câu đầu quyết định người xem có ở lại không, và cuối video là lúc người xem đã hiểu đủ để làm điều được kêu gọi. _(Lý do do Claude diễn giải; nguồn chưa ghi.)_

## Sai và đúng
**Sai:** s01: "Xin chào, hôm nay chúng tôi giới thiệu sản phẩm mới." Cảnh cuối: "Cảm ơn các bạn đã theo dõi."
**Đúng:** s01: "Bạn đã thử cà phê có muối chưa?" Cảnh cuối: "Ghé Sớm Mai tuần này để thử."
**Tại sao khác:** Bản đúng mở bằng câu khiến người xem tò mò và kết bằng việc cụ thể để làm; bản sai mở bằng lời chào và kết không kêu gọi gì.

## Ngoại lệ
- Video trong series: mở đầu và kết theo `series.md`, video mẫu (`series-keeps-example-rhythm`).

## Cách kiểm
- Đọc `## s01` trong `script.md`: là câu mở gây tò mò, đọc dưới 3 giây, không chỉ tả cảnh.
- Đặt câu mở cạnh sản phẩm của thương hiệu: không nói điều ngược với thứ đang bán (vd. chương trình tập đọc sớm mà câu mở nói "trẻ 4 tuổi chưa cần biết chữ").
- Đọc cảnh cuối: là lời kêu gọi.
