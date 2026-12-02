---
id: illustration-beside-text
name_vi: Minh hoạ trang trí đặt cạnh chữ, luôn phụ so với dữ liệu
rule: "Minh hoạ trang trí (ngoài banner đầu trang) đặt cạnh chữ, không chiếm cả hàng. Màn hẹp giữ nhỏ, khoảng 20–30% bề ngang. Minh hoạ luôn phụ so với dữ liệu."
short: "Minh hoạ trang trí (trừ banner đầu trang) đặt cạnh chữ, không chiếm cả hàng; màn hẹp ~20–30% bề ngang; luôn phụ dữ liệu."
group: illustration
kind: guideline
strength: must
origin: user
components: [image, card, page]
interaction: static
demo: true
related: [page-banner-always, no-fake-numbers, illustration-plays-once, hide-empty-sections]
status: approved
review_note: ""
sources: []
---
## Quy tắc
- Minh hoạ trang trí trong trang (đầu section, card, trạng thái rỗng) **đặt cạnh chữ**: cùng hàng với tiêu đề hoặc mô tả, không nằm riêng một hàng chiếm hết bề ngang.
- Màn hẹp: minh hoạ vẫn cạnh chữ và giữ nhỏ, khoảng **20–30%** bề ngang khối chứa nó. Không phóng to thành ảnh bìa khi cột hẹp lại.
- Minh hoạ **luôn phụ so với dữ liệu**: nhỏ hơn, nhạt hơn, đứng sau dữ liệu trong thứ tự đọc. Dữ liệu không bị đẩy xuống dưới vì minh hoạ.
- Minh hoạ chỉ để trang trí thì `aria-hidden="true"` (hoặc `alt=""`).
- Banner đầu trang có quy tắc riêng: xem `page-banner-always`.

## Vì sao
Người dùng mở trang để xem và làm việc với dữ liệu. Minh hoạ chiếm cả hàng trên cùng là phần đầu tiên mắt chạm tới và chiếm phần màn hình quý nhất, trong khi nó không mang thông tin. Đặt cạnh chữ, minh hoạ vẫn làm trang có cá tính nhưng chỉ dùng phần chỗ mà chữ để lại.

## Sai và đúng
**Sai:** Card "Ý tưởng nội dung" mở đầu bằng một hình bóng đèn và sticky note rộng hết card, cao gần trăm pixel. Tiêu đề nằm dưới hình, danh sách ý tưởng bị đẩy xuống, ý cuối rơi ra ngoài khung.
**Đúng:** Cùng hình đó thu nhỏ còn khoảng 28% bề ngang, đặt bên phải tiêu đề và mô tả. Ba ý tưởng hiện đủ ngay bên dưới.
**Tại sao khác:** Hình vẫn còn nhưng không còn tranh chỗ với dữ liệu. Tiêu đề và danh sách lên đầu thứ tự đọc.

## Ngoại lệ
- Banner đầu trang: minh hoạ phủ kín chiều cao bên phải banner theo `page-banner-always`.
- Màn hình chỉ có minh hoạ và một lời nhắn (trang hoàn tất onboarding, trang lỗi 404): không có dữ liệu để tranh chỗ, minh hoạ có thể là phần chính.

## Cách kiểm
- Tìm ảnh hoặc SVG minh hoạ có `width: 100%` đứng riêng một hàng trong section, card: phải chuyển sang cạnh chữ.
- Thu hẹp màn hình: minh hoạ vẫn chiếm khoảng 20–30% bề ngang, không nhảy lên thành hàng riêng.
- Nhìn màn hình đầu tiên: dữ liệu (danh sách, số liệu) phải thấy được mà không cần cuộn qua minh hoạ.
