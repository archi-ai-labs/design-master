---
id: action-button-labels
name_vi: Nút có chữ ghi rõ hành động
rule: "Chữ trên nút gọi tên hành động (\"Đăng ngay\", \"Lưu\"), thêm đối tượng khi ngữ cảnh chưa rõ (\"Thêm kênh\"). Không dùng nhãn không phải hành động như \"OK\", \"Có\", \"Không\", \"Đồng ý\", \"Xong\"."
short: "Nhãn nút gọi tên hành động (“Lưu”, “Thêm kênh”); không dùng nhãn không phải hành động như “OK”, “Có”, “Đồng ý”, “Xong”."
group: content
kind: content
strength: should
origin: proposed
components: [button, modal]
interaction: static
related: [confirm-delete-and-edit, icon-first, one-primary-action, plain-words, sentence-case]
status: approved
review_note: ""
sources:
  - { title: "GOV.UK Design System — Button: writing button text", url: "https://design-system.service.gov.uk/components/button/" }
  - { title: "NN/g — Confirmation Dialogs Can Prevent User Errors", url: "https://www.nngroup.com/articles/confirmation-dialog/" }
---
## Quy tắc
- Chữ trên nút **gọi tên hành động** sẽ xảy ra khi bấm: "Lưu", "Tạo", "Gửi", "Đăng ngay", "Thử lại".
- **Thêm đối tượng** khi trên màn hình có nhiều thứ có thể bị tác động, hoặc nút đứng xa đối tượng: "Thêm kênh", "Xuất báo cáo", "Lưu bài".
- Không dùng nhãn không phải hành động: "OK", "Có", "Không", "Đồng ý", "Xong".
- Hai lựa chọn đặt cạnh nhau phải đọc riêng từng nút vẫn hiểu: "Chờ lịch" / "Đăng ngay", không phải "Không" / "Có".
- Nút thoát giữ "Huỷ" như các quy tắc khác; quy tắc này áp cho nút làm việc.
- Viết ngắn: 1–3 từ, viết hoa kiểu câu (`sentence-case`).
- Quy tắc áp cho nút **có chữ**. Nút chỉ có icon theo `icon-first`; khi đó `aria-label` cũng ghi động từ + đối tượng ("Xoá Hoá đơn #1042"), không ghi "Nút".

## Vì sao
Người dùng đọc nút trước khi đọc câu hỏi, nên nút phải tự nói nó làm gì. GOV.UK yêu cầu chữ trên nút "mô tả hành động nó thực hiện". NN/g khuyên thay Có/Không bằng các lựa chọn tóm tắt điều sẽ xảy ra, vì "OK" dễ bị bấm theo thói quen mà không đọc.

## Sai và đúng
**Sai:** Thẻ hỏi có nên đăng bài Ra mắt khoá IELTS ngay thay vì chờ lịch 19:30, với hai nút "Không" / "Có". Form nhập tên tài khoản TikTok kết thúc bằng "Huỷ" / "OK".
**Đúng:** Cùng câu hỏi, hai nút là "Chờ lịch" / "Đăng ngay". Form nhập tài khoản TikTok kết thúc bằng "Huỷ" / "Thêm kênh".
**Tại sao khác:** Nhìn lướt qua nút đã biết bấm vào sẽ ra sao, không cần quay lên đọc câu hỏi. Không ai lỡ đăng bài chỉ vì bấm "Có" theo phản xạ.

## Ngoại lệ
- Thông báo chỉ để đọc, không có lựa chọn (ví dụ "Đã lưu nháp"): nút đóng là ✕ có `aria-label="Đóng"`, không cần động từ + đối tượng.
- Nút trong cụm nối tiếp mà ngữ cảnh đã rõ (trình hướng dẫn từng bước): "Tiếp tục" / "Quay lại" được dùng.
- Nút dialog xoá và sửa theo `confirm-delete-and-edit`.

## Cách kiểm
- Che hết chữ trong dialog và form, chỉ để lại nút: đọc từng nút vẫn biết nó làm gì và tác động vào đâu.
- Tìm trong chuỗi giao diện các nhãn "OK", "Có", "Không", "Đồng ý", "Xong": mỗi chỗ phải là ngoại lệ ở trên.
- Kiểm `aria-label` của nút chỉ có icon: là động từ + đối tượng, không phải tên icon.
