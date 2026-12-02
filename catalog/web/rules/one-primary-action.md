---
id: one-primary-action
name_vi: Mỗi vùng chỉ một nút chính
rule: "Mỗi vùng (hero trang, thẻ, khối điều khiển, dialog) có tối đa một nút chính dạng đặc. Các hành động khác trong vùng là nút phụ (viền hoặc chữ), nhóm cạnh nút chính."
short: "Mỗi vùng (hero, thẻ, khối điều khiển, dialog) tối đa một nút chính dạng đặc; hành động khác là nút viền/chữ cạnh nó."
group: color
kind: guideline
strength: should
origin: proposed
components: [button, card, modal]
interaction: static
related: [key-control-prominent, control-beside-target, mostly-neutral-color, icon-first, confirm-delete-and-edit]
status: approved
review_note: ""
sources:
  - { title: "GOV.UK Design System — Button", url: "https://design-system.service.gov.uk/components/button/" }
---
## Quy tắc
- Mỗi vùng chỉ có **một** nút chính (nền đặc): hành động người dùng đến vùng đó để làm.
- Hành động khác trong cùng vùng dùng nút phụ (viền hoặc chữ), đặt cùng nhóm với nút chính.
- "Vùng" là: hero trang, một thẻ, khối điều khiển quan trọng (xem `key-control-prominent`), một dialog.
- Nút chính đổi theo bước: duyệt xong thì "Lên lịch đăng →" thành nút chính, "Duyệt bài" không còn.
- Trong dialog xoá, nút xoá đỏ là nút chính duy nhất; Huỷ là nút phụ.
- Quá nhiều nút phụ trong một vùng: tách bớt sang menu "Thêm" hoặc trang khác trước khi thêm nút.

## Vì sao
Khi mọi nút cùng đặc và cùng màu, không nút nào nổi bật và người dùng phải đọc hết mới biết bấm gì. Một nút chính cho mắt điểm dừng đầu tiên đúng với việc cần làm. Nút phụ vẫn ở đó cho người cần.

## Sai và đúng
**Sai:** Thẻ "Hoá đơn #1042 · Chờ gửi" có ba nút "Gửi hoá đơn", "Tải PDF", "Nhân bản", cả ba cùng nền xanh đặc.
**Đúng:** Cùng thẻ, cùng ba nút. Chỉ "Gửi hoá đơn" là nút đặc; "Tải PDF" và "Nhân bản" là nút viền, cùng hàng.
**Tại sao khác:** Mắt dừng ngay ở "Gửi hoá đơn", đúng việc hoá đơn đang chờ. Hai hành động phụ vẫn bấm được nhưng không tranh chỗ.

## Ngoại lệ
- Trang có nhiều vùng thì có nhiều nút chính, mỗi vùng một nút (ví dụ hero có "+ Tạo bài", khối duyệt có "Duyệt bài").
- Hai lựa chọn ngang hàng thật sự (ví dụ "Duyệt bài" và "Yêu cầu sửa") vẫn chọn một nút chính theo việc thường làm nhất; nút kia là nút phụ.
- Danh sách lặp (mỗi dòng một nút giống nhau) dùng nút phụ hoặc icon, không phải nút chính trên mỗi dòng.

## Cách kiểm
- Chia màn hình thành từng vùng: hero, thẻ, khối điều khiển, dialog.
- Đếm nút nền đặc trong mỗi vùng: tối đa một.
- Nheo mắt nhìn màn hình: nút nổi nhất trong vùng phải là hành động chính của vùng đó.
