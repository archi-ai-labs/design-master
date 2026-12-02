---
id: success-fades-error-stays
name_vi: Thành công báo nhẹ rồi tự tắt, lỗi ở lại tới khi xử lý
rule: "Báo thành công bằng một dòng nhẹ (role=status) tự tắt sau vài giây, không bắt bấm đóng. Báo lỗi bằng khối đỏ (role=alert) ở lại tới khi người dùng xử lý hoặc tự đóng, kèm cách sửa. Không báo lỗi bằng toast tự biến mất."
short: "Thành công: dòng nhẹ role=status tự tắt; lỗi: khối đỏ role=alert ở lại, kèm cách sửa; không báo lỗi bằng toast tự tắt."
group: feedback
kind: pattern
strength: should
origin: proposed
components: [toast, button]
interaction: tap
related: [response-time-feedback, error-state-retry, helpful-error-messages, red-means-danger, toast-stack, copy-confirm, button-state-morph, optimistic-update, undo-instead-of-confirm]
autoplay:
  - [click, "text=Lưu nháp"]
  - [wait, 1700]
  - [click, "text=Đăng ngay"]
  - [wait, 3600]
status: approved
review_note: ""
sources:
  - { title: "NN/g — Indicators, Validations, and Notifications", url: "https://www.nngroup.com/articles/indicators-validations-notifications/" }
  - { title: "WAI-ARIA APG — Alert pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/alert/" }
  - { title: "W3C — Understanding SC 4.1.3 Status Messages (AA)", url: "https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html" }
---
## Quy tắc
- **Thành công** (đã lưu, đã đăng, đã sao chép):
  - một dòng ngắn, màu trung tính hoặc xanh, gần chỗ vừa bấm hoặc ở toast;
  - `role="status"`, không lấy focus;
  - tự tắt, không có nút "OK" bắt bấm. Thời gian hiện:
    - dòng ngắn ngay tại chỗ bấm ("✓ Đã lưu", "✓ Đã chép"): khoảng 1,5–2 giây;
    - toast: khoảng 4 giây;
    - toast có nút "Hoàn tác": lâu hơn, khoảng 6–8 giây, để kịp đọc và bấm;
  - dừng đếm giờ khi con trỏ đang ở trên thông báo hoặc focus đang ở trong nó; rời ra thì đếm tiếp.
- **Lỗi** (không lưu được, không đăng được):
  - khối đỏ có icon (`red-means-danger`), nói lỗi gì và cách sửa (`helpful-error-messages`), có nút hành động ("Kết nối lại", "Thử lại");
  - `role="alert"`;
  - **không tự tắt**: ở lại tới khi người dùng xử lý xong hoặc bấm ✕ (`aria-label="Đóng thông báo lỗi"`).
- Không báo lỗi bằng toast tự biến mất.
- Không dùng dialog chặn màn hình để báo thành công.

## Vì sao
Thành công không cần người dùng làm gì, còn lỗi thì cần, nên chỉ lỗi được giữ lại trên màn hình. NN/g ghi toast tự biến mất hợp với thông báo thụ động nhưng là cách tệ để báo lỗi: một người dùng đã chờ năm phút vì bỏ lỡ toast lỗi tắt sau năm giây. WAI-ARIA APG khuyên tránh cảnh báo tự biến mất, và WCAG 4.1.3 (mức AA) yêu cầu thông báo trạng thái đọc được bằng `role="status"` hoặc `role="alert"`.

## Sai và đúng
**Sai:** Bấm "Lưu nháp": khối xanh "Đã lưu nháp" có nút "OK" nằm lì cho tới khi bấm. Bấm "Đăng ngay" (bị lỗi): toast đỏ "Đăng thất bại" hiện vài giây rồi tự biến mất, không nói vì sao, không cách sửa.
**Đúng:** Bấm "Lưu nháp": dòng "✓ Đã lưu nháp" hiện rồi tự tắt. Bấm "Đăng ngay": khối đỏ "Chưa đăng được: Facebook đã ngắt kết nối." kèm nút "Kết nối lại" và ✕, ở lại cho tới khi người dùng xử lý.
**Tại sao khác:** Điều không cần làm gì thì tự đi, điều cần làm thì ở lại chờ. Người dùng không phải đóng những tin vui và không thể bỏ lỡ tin xấu.

## Ngoại lệ
- Thành công dẫn tới việc tiếp theo quan trọng (đã tạo đường dẫn chia sẻ cần sao chép): giữ lại tới khi người dùng rời đi.
- Lỗi đã tự hết (mạng có lại và lần gửi tự động sau thành công): đổi khối lỗi thành dòng thành công rồi tự tắt.

## Cách kiểm
- Bấm lưu một mục: thấy dòng thành công, không phải bấm gì, tự tắt sau khoảng 1,5–2 giây (toast khoảng 4 giây, toast có "Hoàn tác" khoảng 6–8 giây); focus vẫn ở nút vừa bấm.
- Rê chuột vào toast đang hiện, hoặc Tab vào nút trong toast: toast không tắt cho tới khi rời ra.
- Gây lỗi (tắt mạng rồi gửi): khối lỗi hiện và vẫn còn sau một phút; có nút để sửa và nút ✕.
- Bật trình đọc màn hình: nghe được cả câu thành công lẫn câu lỗi mà không phải di chuyển focus.
- Tìm toast có màu lỗi trong code: không có cái nào tự tắt bằng hẹn giờ.
