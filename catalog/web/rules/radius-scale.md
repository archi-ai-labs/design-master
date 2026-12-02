---
id: radius-scale
name_vi: Bo góc theo thang nhỏ, lồng thì bo nhỏ hơn
rule: "Bo góc lấy từ một thang nhỏ (vd. 4, 8, 12 px, cộng tròn hẳn cho pill) và theo cỡ phần tử: thẻ bo lớn hơn nút, nút lớn hơn huy hiệu. Phần tử lồng bên trong bo nhỏ hơn hoặc bằng khung ngoài."
short: "Bo góc lấy từ một thang nhỏ, theo cỡ (thẻ > nút > huy hiệu); phần tử lồng bên trong bo ≤ khung ngoài."
group: style
kind: guideline
strength: should
origin: proposed
components: [card, button, badge, input]
interaction: static
related: [spacing-scale, limited-type-scale, no-default-gradient, z-index-scale, equal-height-cards]
status: approved
review_note: ""
verified_at: 2026-12-01
sources:
  - { title: "Vercel — Web Interface Guidelines (Design: nested radii)", url: "https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/AGENTS.md" }
  - { title: "Android Developers — Material 3 Shapes (shape scale)", url: "https://developer.android.com/reference/kotlin/androidx/compose/material3/Shapes" }
  - { title: "Anthropic skills — frontend-design (một bo góc cho mọi thứ)", url: "https://github.com/anthropics/skills/blob/e4bb5d960d87126ff3b3a8af1a104b7db67560ba/skills/frontend-design/SKILL.md" }
---
## Quy tắc
- Khai **một thang bo góc** 2–3 bậc thành token, ví dụ `sm` 4 px, `md` 8 px, `lg` 12 px, cộng `full` (tròn hẳn) cho pill, avatar, công tắc.
- Bậc đi theo cỡ và vai trò: huy hiệu, nhãn nhỏ dùng `sm`; nút, ô nhập, khối con dùng `md`; thẻ, dialog dùng `lg`.
- Không bo lớn đồng loạt mọi thứ (16, 24 px cho cả nút, thẻ, ô nhập, huy hiệu).
- Phần tử lồng bên trong bo **nhỏ hơn hoặc bằng** khung chứa nó.
- Khi khối con nằm sát mép khung, cho hai góc đồng tâm: bo trong ≈ bo ngoài − khoảng đệm (khung 12 px, đệm 4 px thì khối con 8 px).

## Vì sao
Một bo góc lớn cho mọi thứ là dấu hiệu quen thuộc của bộ thẻ SaaS do AI dựng, và nó xoá mất thứ bậc giữa thẻ, nút và nhãn. Skill frontend-design của Anthropic liệt kê "một bo góc cho mọi thứ bất kể thứ bậc" trong các kiểu mặc định cần tránh. Material 3 dùng một thang hình dạng và gán bậc theo loại component (ô nhập bậc nhỏ nhất, chip bậc nhỏ, thẻ bậc vừa). Hướng dẫn của Vercel ghi bo của phần tử con ≤ phần tử cha và đồng tâm; góc trong bằng góc ngoài thì khoảng hở ở góc dày hơn ở cạnh, trông như lệch.

## Sai và đúng
**Sai:** Thẻ "Chiến dịch Tết" bo 24 px, khối tiến độ bên trong cũng bo 24 px dù chỉ cách mép 4 px, hai nút và huy hiệu "Đang chạy" cũng bo 24 px nên thành hình viên thuốc.
**Đúng:** Cùng thẻ, ba bậc: thẻ 12 px, khối tiến độ và hai nút 8 px (12 − 4), huy hiệu 4 px. Thanh tiến độ tròn hẳn.
**Tại sao khác:** Khoảng hở giữa thẻ và khối tiến độ đều nhau cả ở góc. Thẻ, nút và nhãn khác bậc nên đọc ra thứ bậc, thay vì mọi thứ trông như cùng một khối mềm.

## Ngoại lệ
- Thương hiệu chọn phong cách góc vuông hoặc rất tròn có chủ đích: ghi trong DESIGN.md, vẫn giữ thang và quy tắc lồng.
- Phần tử tròn theo bản chất (avatar, công tắc, thanh tiến độ, chấm trạng thái) dùng `full`, không tính là bậc của thang.
- Ảnh hay khối chạm sát mép thẻ (không có đệm) dùng đúng bo của thẻ ở hai góc chạm, góc còn lại vuông.

## Cách kiểm
- Tìm `border-radius` và `rounded-` trong code: mọi giá trị là token của thang hoặc `full`.
- Đếm số bậc bo góc đang dùng (không tính `full`): tối đa 3.
- Với mỗi khối lồng sát mép: bo trong ≤ bo ngoài, và khoảng hở ở góc nhìn đều như ở cạnh.
- Nhìn một thẻ: thẻ bo lớn nhất, nút nhỏ hơn, nhãn nhỏ nhất.
