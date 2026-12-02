---
id: key-control-prominent
name_vi: Điều khiển quan trọng nhất trang phải trông quan trọng
rule: "Điều khiển quan trọng nhất trang (vd. trạng thái trong luồng duyệt) phải nổi bật, có nhãn, nhóm với hành động liên quan (duyệt, bước tiếp). Không phải dropdown trơn đứng một mình."
short: "Điều khiển quan trọng nhất trang nổi bật, có nhãn, nhóm cùng hành động liên quan; không là dropdown trơn đứng một mình."
group: hierarchy
kind: pattern
strength: must
origin: user
components: [button, card, badge]
interaction: tap
related: [attention-is-warm, control-beside-target, no-extra-control-row, attention-budget]
autoplay:
  - [click, "text=Duyệt bài"]
  - [wait, 1600]
  - [click, "text=Hoàn tác"]
  - [wait, 1100]
status: approved
review_note: ""
sources: []
---
## Quy tắc
Mỗi trang có một điều khiển quyết định công việc tiếp theo (ví dụ trang chi tiết bài: trạng thái trong luồng duyệt). Điều khiển đó phải:
- **nổi bật**: là một khối riêng ở đầu nội dung, trạng thái hiện to và có màu theo nghĩa (chờ duyệt là cam);
- **có nhãn**: "Trạng thái duyệt", không để người dùng tự đoán ô đó là gì;
- **nhóm với hành động liên quan**: "Duyệt bài", "Yêu cầu sửa", và sau khi duyệt là bước tiếp ("Lên lịch đăng →"), nằm cùng khối với trạng thái.

Không dùng một dropdown trơn, không nhãn, đứng một mình ở góc trang cho điều khiển này. Khối được nhóm bằng `role="group"` có `aria-labelledby` trỏ tới nhãn; trạng thái đổi được báo qua `aria-live`.

## Vì sao
Người dùng mở trang chi tiết bài phần lớn là để làm đúng một việc: duyệt hoặc trả về. Nếu việc đó nằm trong một dropdown nhỏ ở góc, trông y như mọi ô chọn khác, người dùng phải tìm nó, phải biết rằng "duyệt" nghĩa là đổi giá trị dropdown, và sau khi đổi thì không biết bước tiếp là gì. Khi trạng thái và các hành động nằm chung một khối nổi bật, trang tự nói: đây là việc cần làm, và đây là bước sau đó.

## Sai và đúng
**Sai:** Cạnh tiêu đề "Bài ra mắt khoá học" là một dropdown nhỏ "Chờ duyệt ▾", không nhãn. Muốn duyệt phải mở dropdown và chọn "Đã duyệt". Duyệt xong không có gợi ý bước tiếp.
**Đúng:** Dưới tiêu đề là khối viền cam: nhãn "Trạng thái duyệt", huy hiệu lớn "Chờ duyệt", ngay dưới là "Yêu cầu sửa" và "✓ Duyệt bài". Bấm duyệt thì trạng thái thành "Đã duyệt" và nút bước tiếp "Lên lịch đăng →" hiện ngay tại chỗ.
**Tại sao khác:** Việc quan trọng nhất trang là thứ nổi nhất trang. Hành động là động từ rõ ràng ("Duyệt bài") chứ không phải chọn giá trị, và bước tiếp theo xuất hiện ngay chỗ người dùng đang nhìn.

## Ngoại lệ
- Trang không có luồng công việc (trang chỉ xem, trang cài đặt) thì không cần khối nổi bật như vậy.
- Trạng thái có nhiều giá trị ngang hàng, không có thứ tự (ví dụ chọn kênh) thì dùng dropdown bình thường, xem `custom-dropdown`.
- Chuyển sang trạng thái khó quay lại (ví dụ "Đã huỷ") vẫn phải hỏi xác nhận, xem `confirm-delete-and-edit`.

## Cách kiểm
- Mỗi trang: chỉ ra điều khiển quan trọng nhất. Nó có phải thứ nổi bật nhất trong nội dung không? Có nhãn không?
- Hành động liên quan (duyệt, trả về, bước tiếp) nằm cùng khối với nó, không rải ở chỗ khác.
- Sau khi bấm hành động chính, bước tiếp theo hiện ra ngay trong khối đó.
