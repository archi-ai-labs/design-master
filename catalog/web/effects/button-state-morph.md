---
id: button-state-morph
name: Button state morph
name_vi: Nút đổi trạng thái tại chỗ
category: feedback
purpose: [feedback, status, continuity]
components: [button]
platforms: [web-desktop, web-mobile, ios, android]
intensity: subtle
cost: low
a11y_risk: low
systems:
  saas: { fit: recommended, note: "Cho nút Lưu/Gửi/Tạo trong form. Nhãn trượt 8px, không nảy, xong trong 150ms. Thành công giữ ~1.5s rồi về idle." }
  marketing: { fit: recommended, note: "Hợp cho form đăng ký/newsletter: trạng thái Đã gửi chính là màn cảm ơn thu nhỏ. Có thể giữ trạng thái success luôn." }
  ecommerce: { fit: recommended, note: "Nút Thêm vào giỏ: idle → loading → Đã thêm ngay trên nút, người dùng không phải tìm toast ở góc màn hình." }
  fintech: { fit: restrained, note: "Chỉ cho thao tác nhẹ (lưu cài đặt). Nút chuyển tiền: loading trên nút được, nhưng kết quả phải là màn xác nhận đầy đủ, không chỉ một dấu ✓." }
params:
  duration: "Nhãn vào dur.sm (150ms), ra dur.xs (100ms); lớp nền success dur.md (240ms); spinner hiện sau ~2s chờ, fade vào dur.sm, 1 vòng dur.xl (700ms, chu kỳ lặp của chỉ báo chờ, không phải transition)"
  easing: "Nhãn vào ease.enter, ra ease.exit; nền ease.standard; spinner ease.linear (lặp)"
  other: "Nhãn dịch y distance.sm (8px); min-width cố định; AnimatePresence mode='wait' initial={false}; giữ success ~1500ms; khoá bằng aria-disabled, không dùng disabled"
reduced_motion: "Bỏ dịch chuyển y của nhãn và dừng xoay spinner (vòng tĩnh + chữ Đang lưu…). Giữ đổi màu nền và đổi chữ."
interaction: tap
related: [press-scale, copy-confirm, progress-indicator, optimistic-update, busy-submit, disabled-explains-why, response-time-feedback, success-fades-error-stays]
status: approved
review_note: ""
sources:
  - { title: "Motion — AnimatePresence (mode wait / popLayout)", url: "https://motion.dev/docs/react-animate-presence" }
  - { title: "NN/g — Response Times: The 3 Important Limits", url: "https://www.nngroup.com/articles/response-times-3-important-limits/" }
  - { title: "Carbon — Loading (inline loading)", url: "https://carbondesignsystem.com/components/loading/usage/" }
---

## Là gì
Một nút đi qua 3 trạng thái ngay tại chỗ: **idle** (Lưu thay đổi) → **loading** (Đang lưu…, thêm spinner nếu chờ từ ~2s, theo `response-time-feedback`) → **success** (✓ Đã lưu, nền xanh) → về idle. Nhãn cũ trượt lên biến mất, nhãn mới trượt từ dưới lên; kích thước nút không đổi.

Khi nào khoá nút, đổi chữ, hiện spinner là việc của rule `busy-submit` và `response-time-feedback`. Hiệu ứng này chỉ lo thời lượng, easing và bản giảm chuyển động.

`copy-confirm` là biến thể không có trạng thái đang chờ, cho hành động xong tức thì như sao chép.

## So với bản thuần
**Bản thuần:** Nhãn và màu nền đổi trong 1 frame. Nếu không để ý đúng lúc, người dùng bỏ lỡ chữ Đã lưu (nó chỉ hiện 1.5s). Nếu nút không có min-width, mỗi lần đổi chữ nút co giãn, đẩy các nút bên cạnh.

**Có hiệu ứng:** Mỗi lần đổi trạng thái có một chuyển động ngắn (150ms) ở đúng chỗ người dùng vừa bấm. Chờ từ ~2s thì spinner hiện ra và xoay, cho biết hệ thống vẫn chạy; nền xanh dâng lên khi xong.

**Tại sao khác:**
- *Change blindness:* đổi chữ tức thì trong vùng nhỏ rất dễ bị bỏ qua, nhất là khi mắt đã rời nút sau khi bấm. Chuyển động là tín hiệu ngoại vi kéo mắt về đúng chỗ.
- *Liên tục vật thể:* người dùng thấy **cùng một nút** đổi trạng thái, không phải nút bị thay bằng thứ khác. Phản hồi nằm tại điểm hành động, không phải toast ở góc (khoảng cách mắt phải di chuyển = chi phí nhận thức).
- *Cảm nhận chờ:* với thao tác 1–10s (ngưỡng NN/g), spinner trên nút cho biết lệnh đã nhận và đang chạy, chặn bấm lặp. Hướng chuyển động (lên trên) mã hoá "tiến tới bước sau".
- *Ra nhanh hơn vào:* nhãn cũ là thông tin đã hết hạn, cho nó đi trong 100ms.

**Khi bản thuần tốt hơn:** Thao tác xong dưới ~300ms: chèn loading vào làm nút nhấp nháy 3 trạng thái trong chớp mắt, rối hơn là đổi thẳng sang kết quả. Thao tác dưới ~1s: không bao giờ hiện spinner (`response-time-feedback`). Với thao tác hàng loạt (bulk save) hoặc nút trong dòng bảng lặp lại, dùng optimistic-update hoặc trạng thái tĩnh.

## Khi dùng / khi tránh
- **Dùng:** submit form, Lưu, Thêm vào giỏ, Gửi lời mời. Thao tác dưới 10s, kết quả gói gọn trong một câu. Spinner chỉ hiện khi chờ từ ~2s.
- **Tránh:** thao tác >10s (dùng progress-indicator có %); thao tác có lỗi cần giải thích dài (lỗi phải nằm ngoài nút); chỉ báo success khi server chưa thực sự xác nhận.

## Thông số
- Nhãn: vào `dur.sm` (150ms) `ease.enter`, ra `dur.xs` (100ms) `ease.exit`, dịch `distance.sm` (8px).
- Lớp nền success: opacity 0 → 1, `dur.md` (240ms) `ease.standard`. Là lớp phủ riêng, không animate `background-color` của nút.
- `AnimatePresence mode="wait"`: tổng chuyển ~250ms, không chồng chữ. `mode="popLayout"` nhanh hơn (vào/ra song song) nhưng cần nhãn absolute.
- Nút có `min-width`. Nếu thật cần nút đổi kích thước (vd thu thành hình tròn chỉ có spinner), dùng prop `layout` trên nút và `layout="position"` cho nhãn để chữ không bị kéo méo.
- Khoá bằng `aria-disabled="true"` trong lúc loading/success, không dùng `disabled`: nút vẫn giữ focus và trình đọc màn hình vẫn đọc được (`busy-submit`, `disabled-explains-why`). Hàm xử lý tự bỏ qua bấm, Enter, Space để chặn double-submit. `aria-live="polite"` để screen reader đọc trạng thái mới.
- Spinner: hẹn giờ ~2s sau khi bấm mới hiện, fade vào `dur.sm`. Xong trước mốc đó thì huỷ hẹn giờ, không bao giờ thấy spinner. Xoay một vòng `dur.xl`, `ease.linear`, lặp vô hạn: đây là chu kỳ của chỉ báo chờ, không phải transition lặp lại mỗi lần bấm, nên không trái ghi chú "không dùng cho UI lặp lại" của `dur.xl` trong `tokens.ts`.

## Lỗi thường gặp
- Không có `initial={false}`: nhãn idle chạy animation ngay khi trang tải.
- Thiếu `key` thay đổi theo trạng thái: AnimatePresence không thấy phần tử mới, không có exit.
- Dùng `layout` mà không có `layout="position"` ở con: chữ bị scale méo trong lúc nút co giãn.
- Spinner hiện ngay khi bấm: request xong trong 50ms thì chớp nháy. Chỉ hiện spinner khi chờ từ ~2s.
- Dùng thuộc tính `disabled` để khoá: focus rơi khỏi nút, người dùng bàn phím mất chỗ đứng.
- Success biến mất quá nhanh (<1s): người dùng không kịp đọc.

## Ghi chú nền tảng
- **iOS:** nút có thể thay nhãn bằng `ProgressView` trong lúc chờ; kèm haptic `.success` khi xong cho thao tác quan trọng.
- **Android:** Material không có button-loading chuẩn; dùng circular indicator nhỏ trong nút, giữ kích thước nút.
- **Web:** đặt `aria-busy="true"` hoặc `aria-live` để công nghệ hỗ trợ biết trạng thái; đừng chỉ dựa vào màu xanh để báo thành công.
