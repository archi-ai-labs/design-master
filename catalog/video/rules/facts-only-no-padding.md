---
id: facts-only-no-padding
name_vi: "Chỉ dùng sự thật có sẵn, không độn"
rule: "Kịch bản chỉ dùng sự thật có trong brief, tài liệu thương hiệu và assets; không bịa địa chỉ, giá, số điện thoại, khuyến mãi. Brief ít ý thì kịch bản ngắn: không độn cho đủ targetSeconds, báo người dùng thêm ý."
short: "Chỉ dùng sự thật có trong brief, thương hiệu, assets; không bịa giá, địa chỉ, khuyến mãi; brief ít ý thì video ngắn."
group: script
kind: content
strength: must
origin: user
quote: "**Brief ít ý thì kịch bản ngắn**: không độn cho đủ `targetSeconds`, báo người dùng thêm ý vào brief. … Không bịa địa chỉ, giá, số điện thoại, khuyến mãi."
components: [narration, title, text, bullets, outro]
interaction: static
demo: false
related: [no-silent-padding, narration-length-from-target]
status: approved
review_note: ""
---
## Quy tắc
- Chỉ dùng sự thật có trong brief, `brand.md`, `project.json`, kịch bản và điều thấy rõ trong `assets/`.
- Không bịa địa chỉ, giá, số điện thoại, khuyến mãi; thiếu thì hỏi người dùng hoặc bỏ qua.
- Brief ít ý thì kịch bản ngắn: không độn cho đủ `targetSeconds`, báo người dùng thêm ý vào brief.

## Vì sao
Video đăng đi là lời của thương hiệu: một giá hay khuyến mãi bịa ra thành lời hứa sai với khách. _(Lý do do Claude diễn giải; nguồn chưa ghi.)_

## Sai và đúng
**Sai:** Brief chỉ nói "cà phê muối mới, đậm vị"; kịch bản thêm "giá chỉ 29.000 ₫, mở cửa 6 giờ sáng" để đủ 30 giây.
**Đúng:** Kịch bản chỉ nói cà phê muối mới, đậm vị; video ngắn hơn `targetSeconds` và báo người dùng thêm ý vào brief.
**Tại sao khác:** Bản đúng chỉ nói điều thương hiệu đã nói; bản sai thêm giá và giờ mở cửa không ai xác nhận.

## Ngoại lệ
- Kiến thức chung đúng (cách pha, mùi vị) được dùng để diễn đạt, nhưng không gán cho thương hiệu điều brief không nói.

## Cách kiểm
- Mỗi con số, giá, địa chỉ, số điện thoại, khuyến mãi, tên riêng trong `script.md` và `scenes.json`: tìm thấy trong brief, `brand.md`, `project.json` hoặc `assets/`.
- Kịch bản ngắn hơn `targetSeconds` vì brief ít ý: câu báo người dùng có đề nghị thêm ý vào brief.
