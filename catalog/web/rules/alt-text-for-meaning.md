---
id: alt-text-for-meaning
name_vi: Ảnh mang nghĩa có alt, ảnh trang trí alt=""
rule: "Ảnh mang thông tin có alt nói đúng thông tin đó; ảnh là liên kết hay nút có alt nói nơi đến hoặc việc nó làm; ảnh chỉ để trang trí có alt=\"\" để trình đọc màn hình bỏ qua."
short: "Ảnh mang thông tin: alt nói thông tin đó; ảnh là link/nút: alt nói nơi đến hay việc làm; ảnh trang trí: `alt=\"\"`."
group: illustration
kind: content
strength: must
scope: fixed
origin: proposed
components: [image, hero, button]
interaction: static
related: [page-banner-always, illustration-beside-text, icon-first, real-brand-logos, chart-direct-labels]
status: approved
review_note: ""
sources:
  - { title: "WCAG 2.2 — Understanding SC 1.1.1 Non-text Content (A)", url: "https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html" }
  - { title: "W3C WAI — An alt Decision Tree", url: "https://www.w3.org/WAI/tutorials/images/decision-tree/" }
---
## Quy tắc
Hỏi "bỏ ảnh này đi thì người đọc mất gì?", rồi chọn:
- **Ảnh mang thông tin** (ảnh bìa bài, ảnh sản phẩm, ảnh chụp màn hình): alt nói ngắn gọn điều ảnh cho thấy, không bắt đầu bằng "Ảnh của…".
- **Ảnh là liên kết hoặc nút** (logo về trang chủ, icon ảnh trong nút): alt nói nơi đến hoặc hành động, không tả hình.
- **Ảnh trang trí** (minh hoạ banner, hoa văn, icon lặp lại chữ ngay cạnh): `alt=""`. SVG inline trang trí: `aria-hidden="true"`.
- **Ảnh chứa chữ**: chữ đó không có ở chỗ khác thì đưa vào alt; đã có ngay cạnh thì `alt=""`.
- **Biểu đồ, sơ đồ**: alt ngắn nêu kết luận chính, chi tiết số liệu đặt ở chữ hoặc bảng trên trang.
- Không bao giờ để alt là tên file, "image", "ảnh", "icon"; không để `<img>` thiếu thuộc tính `alt` (khi thiếu, nhiều trình đọc màn hình đọc tên file).
- Nút chỉ có icon theo `icon-first`: tên nút nằm ở `aria-label`, icon bên trong là trang trí.
- Minh hoạ trang trí theo `page-banner-always`, `illustration-beside-text`: luôn `alt=""`.

## Vì sao
Người dùng trình đọc màn hình chỉ biết ảnh qua alt, nên alt sai là mất thông tin còn alt thừa là tiếng ồn. WCAG 2.2 tiêu chí 1.1.1 (mức A) yêu cầu mọi nội dung không phải chữ có văn bản thay thế phục vụ cùng mục đích, điều khiển có tên nói mục đích, và thứ trang trí phải để công nghệ hỗ trợ bỏ qua được. Alt kiểu "spacer" hay "image" cho ảnh trang trí là lỗi được nêu tên (F39).

## Sai và đúng
**Sai:** Thẻ bài "Ra mắt khoá IELTS buổi tối": logo có alt "logo.png", ảnh bìa có alt "image", ngôi sao trang trí có alt "sparkle-decor". Trình đọc màn hình đọc ba cụm vô nghĩa.
**Đúng:** Cùng thẻ. Logo-liên kết đọc "Bee Center, trang chủ", ảnh bìa đọc điều nó cho thấy, ngôi sao trang trí có `alt=""` nên bị bỏ qua.
**Tại sao khác:** Người không nhìn thấy nhận đúng thông tin người nhìn thấy nhận, và không phải nghe những thứ chỉ để làm đẹp.

## Ngoại lệ
- Ảnh trong trình chỉnh sửa do người dùng tải lên: cho người dùng nhập alt, gợi ý từ tên bài; không tự sinh alt là tên file.
- CAPTCHA, ảnh dùng để kiểm tra giác quan: alt nói mục đích của ảnh, không nói đáp án.

## Cách kiểm
- Tìm `<img` thiếu thuộc tính `alt`: phải không còn.
- Tìm alt có đuôi file (`.png`, `.svg`) hoặc chữ "image", "ảnh", "icon": sửa hết.
- Bật VoiceOver hoặc NVDA, đi qua trang: mỗi ảnh được đọc lên đều có ích; minh hoạ trang trí không được đọc.
- Với mỗi ảnh trong liên kết hay nút: tên đọc lên nói nơi đến hoặc hành động.
