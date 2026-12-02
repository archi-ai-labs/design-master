---
title: Chiều sâu, bối cảnh thống nhất, chống "AI slop"
order: 2
---

# Chiều sâu, bối cảnh thống nhất, không na ná nhau

UI "na ná nhau" không phải do chọn sai hiệu ứng mà do **không có quyết định nào ở tầng trên hiệu ứng**. Khi không có hướng (direction), mọi model AI và mọi template rơi về giá trị mặc định thống kê: gradient tím, card bo góc đổ bóng mềm, mọi section fade-up khi cuộn, mọi nút hover-lift, emoji làm icon. Đó là "AI slop": không xấu, nhưng **vô danh**.

Cách chữa: quyết định từ trên xuống, **không bao giờ chọn hiệu ứng trước khi có Motion Direction**.

```
Bối cảnh sản phẩm  →  Motion Direction  →  Tokens  →  Hiệu ứng (từ thư viện)  →  Code
 (ai, làm gì,          (tính cách,          (dur/ease/   (lọc theo hệ thống,
  cảm thấy gì)          ẩn dụ vật lý,        spring theo   mục đích, component)
                        chữ ký)              tính cách)
```

## 1. Motion Direction — 5 câu phải trả lời trước

1. **Người dùng đang ở trạng thái nào?** Tập trung làm việc (SaaS), lướt và bị thuyết phục (marketing), cầm điện thoại một tay mua nhanh (ecommerce), lo lắng về tiền (fintech).
2. **Sản phẩm là vật liệu gì?** Ẩn dụ vật lý quyết định *mọi* chuyển động:
   - *Giấy/kính phẳng, chính xác* → không nảy, trượt ngắn, dừng dứt khoát (precise)
   - *Vật mềm, có trọng lượng trong tay* → spring, bám ngón tay, có quán tính (tactile)
   - *Sân khấu/tạp chí* → nhịp chậm hơn, có màn mở đầu, chữ lớn chuyển động (expressive)
3. **Một chữ ký (signature motion) là gì?** MỘT chuyển động riêng lặp lại ở mọi khoảnh khắc quan trọng: cách dialog mở, cách số tiền được xác nhận, cách logo phản hồi. Người dùng nhớ sản phẩm qua chữ ký, không qua 20 hiệu ứng ngẫu nhiên.
4. **Ngân sách chuyển động:** mỗi màn hình tối đa *một* chuyển động "nổi bật" (expressive) và mọi thứ khác subtle. Không có ngân sách thì mọi thứ tranh nhau.
5. **Điều KHÔNG bao giờ làm:** viết ra. Ví dụ fintech: "không nảy trên bất kỳ thứ gì liên quan tới tiền", "số tiền không bao giờ chạy ticker".

Skill bắt buộc ghi 5 câu này vào **Motion brief** trước khi viết code.

## 2. Bối cảnh thống nhất = MỘT bộ quy tắc, áp mọi nơi

Thống nhất không phải "giống nhau" mà là **cùng một vật lý**:

| Quy tắc | Ví dụ đúng | Ví dụ sai (mất bối cảnh) |
|---|---|---|
| Một personality preset cho cả sản phẩm | `personalities.precise` ở mọi màn hình | Dashboard không nảy, nhưng modal setting lại bounce |
| Một họ easing | Vào = `ease.enter`, ra = `ease.exit` ở mọi overlay | Mỗi component tự viết cubic-bezier |
| Hướng có nghĩa | Tiến = sang trái/lên, lùi = sang phải/xuống, nhất quán | Wizard bước 2 trượt từ phải, nhưng tab lại trượt từ trái |
| Nguồn gốc không gian | Popover nở ra *từ* nút mở nó; sheet đến *từ* đáy | Popover phóng từ tâm màn hình |
| Trục độ sâu (z) có thứ bậc | Lớp càng cao thì bóng càng đậm và nền dưới càng tối | Toast, dropdown, modal cùng một bóng |
| Thời lượng theo kích thước | Chip 150ms, dialog 240ms, trang 400ms | Mọi thứ 300ms |

**Tokens là hợp đồng.** `catalog/web/tokens.ts` copy sang dự án đích; code không có số magic. motion-lint bắt `magic-duration` / `magic-ease`.

## 3. Chiều sâu (depth) — làm UI có lớp, không phẳng lì

Chiều sâu = người dùng cảm được **lớp nào nằm trên lớp nào và vì sao**. Có 4 công cụ, dùng cùng lúc và nhất quán:

1. **Elevation scale** (bóng + nền): 3–4 bậc cố định (nền → card → popover → modal). Lớp cao hơn thì bóng lan rộng hơn, và nền bên dưới tối/mờ đi (backdrop).
2. **Chuyển động theo trục z:** vật nổi lên thì phóng nhẹ từ 0.96 → 1 *và* bóng tăng; vật chìm xuống thì ngược lại (`modal-scale-fade`, `hover-lift`). Bóng và scale phải đi cùng nhau. Scale mà bóng không đổi trông như "zoom ảnh".
3. **Chồng lớp có chủ đích:** card nội dung trượt *đè lên* ảnh hero khi cuộn (bo góc + bóng); header dính phía trên nội dung. Lớp đè chứng minh có lớp dưới.
4. **Parallax tiết chế:** lớp xa di chuyển chậm hơn lớp gần. Chỉ dùng ở marketing, 1 chỗ, ≤ 20–30% chênh lệch tốc độ, tắt khi reduced motion.

Thứ *không* tạo chiều sâu mà chỉ tạo nhiễu: glassmorphism blur ở mọi nơi, bóng đen đậm trên mọi card. Gradient thì ngược lại: dùng màu thương hiệu, gradient (kể cả có chuyển động chậm) tạo chiều sâu và giúp giao diện không nhạt nhoà (quy tắc `gradient-for-depth`).

## 4. Danh sách "AI slop" — dấu hiệu nhận diện và cách thay

| Dấu hiệu | Vì sao là slop | Thay bằng |
|---|---|---|
| Mọi section `fade-up` khi cuộn, cùng thông số | Mặc định thống kê; không có thứ bậc | Reveal ở 3–5 điểm nhấn; phần còn lại tĩnh; hero dùng chữ ký riêng |
| Mọi card `hover:-translate-y-1 shadow-lg` | Không phân biệt cái bấm được với cái không | Chỉ card bấm được mới lift; card tĩnh không phản ứng |
| Gradient tím–xanh **mặc định của template** làm nền hero | Màu không thuộc thương hiệu nào, ai cũng dùng | Gradient từ màu thương hiệu thật (vẫn khuyến khích, kể cả động); chữ trên nền vẫn đạt tương phản |
| Bounce/spring nảy ở mọi thứ | Vui nhưng mất uy tín; sai với fintech/SaaS | Chọn personality; chỉ tactile/expressive được nảy, và chỉ khoảnh khắc vui |
| Stagger cho mọi danh sách, delay lớn | Bắt người dùng chờ để đọc | Stagger ≤ 50ms, tổng ≤ 300ms, chỉ lần tải đầu |
| Number ticker cho mọi con số | Biến dữ liệu thành trò diễn | Chỉ số KPI tổng quan, lần đầu; không bao giờ cho số dư/giao dịch |
| Cursor follower, magnetic button, 3D tilt mặc định | Gimmick không gắn thương hiệu | Chỉ khi thương hiệu là "công cụ sáng tạo/agency" và có lý do |
| Emoji/icon SVG generic, minh hoạ blob | Thiếu tài sản thật | Ảnh/minh hoạ thật của sản phẩm; icon cùng một bộ, cùng nét |
| Mọi transition 300ms ease-in-out | Không theo kích thước, không phân vào/ra | Thang `dur.*`, `ease.enter`/`ease.exit` |

## 5. Quy trình chống slop (khi dùng AI để làm UI)

Rút từ các video tham khảo (Sergei Chyrkov, Jason Lee) và thực hành design system:

1. **Reference trước, không prompt trước.** Thu 3–5 tham chiếu thật (sản phẩm cùng ngành, Mobbin, app bạn dùng hàng ngày). Ghi *cái gì* trong đó bạn muốn (nhịp, vật liệu, chữ ký), không copy nguyên.
2. **Dựng design system từ tham chiếu:** màu, type, radius, elevation, **motion tokens + personality**. Đây là đầu vào bắt buộc cho mọi lần sinh UI.
3. **Chọn từ thư viện đã duyệt, không để model tự bịa.** AI chọn và ghép mẫu đã chứng minh (thư viện này), con người quyết định direction.
4. **Thay tài sản generic bằng tài sản thật:** ảnh sản phẩm, minh hoạ, nhân vật (Rive/Lottie khi cần chuyển động phức tạp).
5. **Kiểm bằng máy:** motion-lint (kỹ thuật) + eval kịch bản (đúng ngữ cảnh) + so sánh có/không skill.
6. **Kiểm bằng mắt, đặt cạnh nhau:** bản thuần vs bản hiệu ứng. Nếu không nói được khác biệt thì bỏ.

## Nguồn
- Material 3 — Elevation: https://m3.material.io/styles/elevation/overview
- IBM Carbon — Motion (productive vs expressive): https://carbondesignsystem.com/elements/motion/overview/
- Apple HIG — Motion: https://developer.apple.com/design/human-interface-guidelines/motion
- Video tham khảo: xem `05-video-references.md`
