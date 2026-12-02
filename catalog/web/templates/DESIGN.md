---
# DESIGN.md của dự án: skill dm-web đọc file này trước khi làm UI. Lệch với thư viện thì file này thắng, trừ quy tắc [cố định].
# Tạo bằng "/dm-web init" (Claude quét code, điền giá trị đo được, người dùng duyệt rồi mới lưu). Chỗ chưa rõ ghi ở mục "Chưa rõ", không bịa.
version: 1
name: "<tên sản phẩm>"
mode: direct            # direct = làm luôn | review = mọi thay đổi UI qua trang tư vấn trước
system: saas            # saas | marketing | ecommerce | fintech
platform: [web-desktop] # web-desktop | web-mobile | ios | android
personality: precise    # precise | expressive | tactile (chuyển động)
colors:
  fg: "#111111"
  muted: "#5c5c5c"
  line: "#d9d9d9"
  bg: "#ffffff"
  accent: "#2563eb"     # một màu nhấn
  danger: "#b3261e"     # chỉ lỗi, nguy hiểm, xoá
  warn: "#8f5300"       # chờ, cần chú ý
  ok: "#1b7a3a"
typography:
  family: "Inter, system-ui, sans-serif"
  scale: [12, 14, 16, 20, 28]   # px, ít bậc
spacing: [4, 8, 12, 16, 24, 32]
radius: [4, 8]                  # con ≤ cha
motion: "src/lib/motion-tokens.ts"   # hoặc "dùng references/tokens.ts của dm-web"
---

# <Tên sản phẩm>: thiết kế

## Hướng đi
- Cảm giác: <vd. công cụ làm việc, gọn, chính xác; không trang trí>
- Mật độ: <gọn (bảng, quản trị) | vừa | thoáng (marketing)>
- Chữ ký chuyển động: <một câu, vd. "overlay nổi lên 0.96→1 + nền tối, mọi dialog dùng chung">

## Token
Giá trị ở phần đầu file. Trong code dùng biến, không viết số thẳng (`{colors.accent}`, `{spacing.4}`).

## Component dùng chung
Ghi khi một component dùng từ 2 chỗ trở lên, kèm số đo thật. Cột "Theo quy tắc" ghi id quy tắc dm-web mà component phải đáp ứng;
trước khi ghi một component vào đây, đối chiếu nó với các quy tắc đó: component trái quy tắc thì không ghi như chuẩn mà ghi vào "Chưa rõ" (hoặc "Ngoại lệ" nếu người dùng đã quyết).
| Component | File | Số đo / biến thể | Theo quy tắc | Ghi chú |
|---|---|---|---|---|
| Nút chính | src/ui/Button.tsx | cao 36, padding 0 14, radius 8 | one-primary-action, busy-submit | một nút chính mỗi vùng |
| Hộp form | src/ui/FormDialog.tsx | rộng 560 / 720 (wide) | entry-form-in-dialog, unsaved-changes-guard | form tạo/sửa mở trong dialog, có hash deep link |

## Ngoại lệ so với thư viện
Mỗi dòng một quy tắc dm-web mà dự án làm khác. Quy tắc [cố định] không ghi ngoại lệ ở đây được trừ khi người dùng nói rõ, kèm lý do.
| Quy tắc (id) | Dự án làm thế nào | Lý do | Ngày | Ai quyết |
|---|---|---|---|---|
| required-mark-warm | dấu * màu thương hiệu #e11d48 | màu nhận diện của khách hàng | 2026-12-01 | người dùng |

## Quyết định
| Ngày | Quyết định | Vì sao |
|---|---|---|

## Không bao giờ
- <vd. bo góc 24px mọi chỗ, nảy tưng trong app, z-index 9999>

## Chưa rõ
- <thứ Claude chưa đo được hoặc chưa ai quyết>
