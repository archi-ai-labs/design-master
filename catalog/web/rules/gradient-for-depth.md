---
id: gradient-for-depth
name_vi: "Gradient có chiều sâu: nền yên, màu dồn về một phía"
rule: "Hero, banner, thẻ nổi bật có gradient từ màu thương hiệu: phần lớn nền để yên, màu dồn về một phía bằng nhiều lớp sáng mờ, chữ nằm ở phần yên. Không kéo thẳng hai màu đậm đổ kín cả khối."
short: "Gradient màu thương hiệu: nền yên, màu dồn một phía, chữ ở phần yên; không kéo thẳng hai màu đậm kín khối."
group: style
kind: guideline
strength: should
origin: user
quote: "KHông đúng gradient vẫn ok thậm chí có cả hiệu ứng cũng được để không như vậy nhìn nhạt nhoà lắm · gradient của bạn trông quê quá đã tham khảo kỹ các mẫu trên mạng chưa · Cả 3 đều nhìn rất ok"
components: [hero, card, button, page]
interaction: static
demo: true
related: [contrast-aa, red-means-danger, attention-is-warm, mostly-neutral-color, one-accent-per-view, one-primary-action, gradient-ambient-bg, no-glow-affordance, page-banner-always]
status: approved
review_note: ""
verified_at: 2026-12-03
sources:
  - { title: "Stripe — trang chủ: nền trắng, màu là một dải sáng lệch phải", url: "https://stripe.com" }
  - { title: "Josh W. Comeau — Make Beautiful Gradients (vùng xám ở giữa, trộn màu OKLCH)", url: "https://www.joshwcomeau.com/css/make-beautiful-gradients/" }
  - { title: "CSS-Tricks — Grainy Gradients", url: "https://css-tricks.com/grainy-gradients/" }
  - { title: "W3C — F83: chữ trên ảnh nền không đủ tương phản", url: "https://www.w3.org/WAI/WCAG22/Techniques/failures/F83" }
  - { title: "WCAG 2.2 — Understanding 2.2.2 Pause, Stop, Hide", url: "https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html" }
---
## Quy tắc
- Chọn một trong ba kiểu, lấy code từ demo Đúng, không tự kéo gradient mới:
  - **Rạng sáng** (`dawn`): mặc định cho app. Nền gần trắng, ánh sáng mềm tụ ở góc phải, chữ màu mực.
  - **Chàm đêm** (`night`): một thẻ cần nổi bật trên trang. Nền rất tối, sáng dần từ mép dưới, có hạt mịn, chữ trắng.
  - **Lụa** (`Silk`): trang giới thiệu, hero. Nền trắng, một dải lụa dệt từ sợi mảnh ở bên phải.
- Cả ba lấy màu từ **một biến màu thương hiệu**. Đổi biến đó theo DESIGN.md, không chép mã màu chàm của demo.
- Phần lớn nền để yên. Màu dồn về một phía, gồm 2–4 lớp sáng mờ chồng nhau.
- Chữ và nút nằm ở phần nền yên. Nút trên đó để màu đặc.
- Trộn màu bằng `in oklab` hoặc `oklch()`, để chỗ chuyển màu không bị xỉn.
- Một màn hình app có tối đa một khối gradient; bảng, ô nhập và thẻ số liệu thường để phẳng.
- Không dùng đỏ, cam đậm của màu trạng thái để trang trí (`red-means-danger`, `attention-is-warm`). Ánh ấm rất nhạt thì được.
- Muốn có chuyển động thì cho các lớp sáng trôi thật chậm, có nút tạm dừng khi chạy quá 5 giây, đứng yên khi bật giảm chuyển động (`gradient-ambient-bg`).

## Vì sao
Gradient trông quê khi đổ màu đậm kín cả khối, vì mắt không còn chỗ nghỉ và chữ phải nằm ngay trên màu. Các trang làm tốt để phần lớn nền trắng hoặc tối hẳn, rồi cho màu xuất hiện như ánh sáng ở một phía. Trộn thẳng hai màu bằng RGB còn làm đoạn giữa bị xám. Để hẳn màu phẳng thì ngược lại: giao diện nhạt nhoà, không có điểm nhấn.

## Sai và đúng
**Sai:** Ba khối (doanh thu, gói dịch vụ, trang giới thiệu) đều đổ kín màu xanh sang xanh đậm. Ba chỗ khác nhau mà trông như một, chữ nằm trên màu.
**Đúng:** Doanh thu có nền gần trắng với ánh sáng ở góc phải. Gói dịch vụ có nền chàm tối, sáng lên từ mép dưới. Trang giới thiệu có nền trắng với dải lụa bên phải.
**Tại sao khác:** Mỗi khối có một chỗ để nhìn và một chỗ yên để đọc. Cả ba cùng một màu thương hiệu nhưng mỗi kiểu nói một vai trò.

## Ngoại lệ
- Gradient kỹ thuật (mép minh hoạ mờ dần, bóng báo còn nội dung khi cuộn, khung xương đang tải) theo quy tắc riêng của chúng.
- Thương hiệu có gradient chính thức ghi trong DESIGN.md: dùng đúng gradient đó.

## Cách kiểm
- Che phần có màu đi: hơn nửa khối vẫn là nền yên, và toàn bộ chữ nằm trong phần đó.
- Đổi biến màu thương hiệu sang màu khác: cả khối đổi theo, không còn sót màu chàm của demo.
- Đo tương phản ở cuối dòng chữ, chỗ gần màu nhất, cả trên màn 390 px: chữ thường ≥ 4.5:1, chữ lớn ≥ 3:1.
- Đếm trên một màn hình app: không quá một khối gradient.
- Có chuyển động thì bật giảm chuyển động rồi tải lại: nền đứng yên.
