---
id: truncate-with-full-text
name_vi: Chữ bị cắt thì xem được đầy đủ, ưu tiên xuống dòng
rule: "Có chỗ thì cho chữ dài xuống tối đa 2 dòng thay vì cắt. Chữ vẫn bị cắt bằng … thì xem được đầy đủ khi rê chuột và khi focus bằng bàn phím. Không cắt mất phần chữ dùng để phân biệt các mục với nhau."
short: "Chữ dài ưu tiên xuống tối đa 2 dòng; bị cắt bằng … thì hiện đủ khi rê và focus; không cắt phần chữ phân biệt các mục."
group: content
kind: pattern
strength: should
origin: proposed
components: [list, popover]
interaction: hover
related: [readable-line-length, reflow-320, keyboard-reachable, visible-focus, link-vs-button, tooltip-delay]
autoplay:
  - [hover, "[data-name='3']"]
  - [wait, 1300]
  - [leave, "[data-name='3']"]
  - [wait, 400]
  - [focus, "[data-name='3']"]
  - [wait, 1300]
  - [blur, "[data-name='3']"]
  - [wait, 500]
status: approved
review_note: ""
sources:
  - { title: "WCAG 2.2 Understanding 1.4.13 Content on Hover or Focus", url: "https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html" }
  - { title: "MDN — line-clamp", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/line-clamp" }
---
## Quy tắc
- Tên dài trong danh sách, bảng, thẻ: cho xuống dòng, tối đa **2 dòng** (`display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden`, vì `line-clamp` chuẩn chưa chạy ở mọi trình duyệt). Chỉ cắt một dòng khi chỗ thật sự không đủ (ô bảng dày đặc, chip).
- Cắt thì đặt dấu **…** đúng chỗ bị cắt, không để chữ bị xén ngang.
- Chữ bị cắt phải xem được đầy đủ bằng **cả** rê chuột **và** focus bàn phím. Thứ chứa nó (link, nút, ô bảng) phải nhận focus được.
- Ô hiện chữ đầy đủ theo WCAG 1.4.13: rê chuột vào ô đó không làm nó biến mất, Esc đóng được, ở yên tới khi rời chuột hoặc focus.
- Không dựa vào `title` để hiện chữ đầy đủ: nó không hiện khi focus bằng bàn phím và không hiện trên màn cảm ứng.
- Chỉ hiện ô chữ đầy đủ khi chữ thực sự bị cắt.
- Các mục trùng phần đầu (cùng tên chiến dịch, khác nhóm hay khác đợt): phần khác nhau phải còn thấy. Cho xuống dòng, cắt ở giữa ("Black Friday… – Hà Nội"), hoặc tách phần khác nhau thành dòng phụ.
- Cắt bằng CSS (`line-clamp`, `text-overflow`): chữ đầy đủ vẫn nằm trong DOM. Tự cắt chuỗi bằng JS: đặt chữ đầy đủ vào `aria-label` hoặc phần ẩn cho trình đọc màn hình.

## Vì sao
Tên bị cắt mà không mở ra được thì người dùng phải đoán, và chọn nhầm khi hai mục chỉ khác nhau ở đoạn bị cắt. WCAG 1.4.13 đặt yêu cầu cho nội dung hiện khi rê chuột hoặc focus: đóng được, rê vào được, không tự biến mất. `title` của trình duyệt nằm ngoài tiêu chí đó và không mở được bằng bàn phím. Xuống 2 dòng thường đủ cho tên dài mà vẫn giữ hàng gọn.

## Sai và đúng
**Sai:** Cột "Chiến dịch" chỉ một dòng, cắt bằng …: hai dòng đầu cùng hiện "Black Friday 2026 – ưu đãi họ…", không biết đâu là Hà Nội, đâu là TP.HCM. Tên đầy đủ chỉ nằm trong `title`, rê chuột trong demo không hiện gì, Tab tới cũng không.
**Đúng:** Cùng ba chiến dịch, tên xuống 2 dòng nên thấy đủ "…nhóm Hà Nội" và "…nhóm TP.HCM". Tên thứ ba dài hơn 2 dòng thì cắt bằng …, rê chuột hoặc Tab tới đều hiện ô chữ đầy đủ.
**Tại sao khác:** Phần phân biệt các mục luôn thấy được mà không cần thao tác. Tên nào vẫn bị cắt thì mở ra được bằng cả chuột lẫn bàn phím.

## Ngoại lệ
- Đoạn văn dài có trang chi tiết riêng (mô tả, ghi chú): cắt kèm link "Xem thêm" hoặc mở trang chi tiết, không cần ô chữ đầy đủ.
- Đường dẫn, tên tệp dài: cắt ở giữa, giữ đầu và đuôi (phần mở rộng tệp).
- Màn cảm ứng không có rê chuột: chạm mở trang chi tiết, hoặc cho xuống dòng đầy đủ.

## Cách kiểm
- Thu hẹp cửa sổ: tên dài xuống tối đa 2 dòng trước khi bị cắt.
- Tìm hai mục có tên giống nhau phần đầu: phần khác nhau vẫn thấy.
- Rê chuột vào tên bị cắt: hiện chữ đầy đủ. Rê chuột vào ô đó: ô không biến mất.
- Nhấn Tab tới tên bị cắt: cũng hiện chữ đầy đủ. Nhấn Esc: ô đóng, focus vẫn ở chỗ cũ.
- Tên không bị cắt: rê chuột không hiện ô thừa.
