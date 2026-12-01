---
id: copy-confirm
name: Copy confirm
name_vi: Xác nhận đã sao chép
category: feedback
purpose: [feedback, status]
components: [button, input]
platforms: [web-desktop, web-mobile, ios, android]
intensity: subtle
cost: low
a11y_risk: low
systems:
  saas: { fit: recommended, note: "API key, link chia sẻ, ID bản ghi, đoạn code. Đổi nhãn ngay trên nút, không bắn toast: người dùng chép xong là dán ngay, mắt vẫn ở nút." }
  marketing: { fit: restrained, note: "Chỉ có ở trang docs/code snippet hoặc mã mời. Giữ nhỏ; không biến thành khoảnh khắc ăn mừng." }
  ecommerce: { fit: recommended, note: "Mã giảm giá, mã đơn hàng, số tài khoản chuyển khoản. Xác nhận rõ giúp người dùng tự tin chuyển sang app khác để dán." }
  fintech: { fit: recommended, note: "Số tài khoản, nội dung chuyển khoản, mã giao dịch. Chép sai = chuyển sai, nên nhãn phải đổi rõ ràng và nói đã chép CÁI GÌ nếu có nhiều ô." }
params:
  duration: "Nhãn vào dur.sm (150ms), ra dur.xs (100ms); giữ trạng thái đã chép 1500ms"
  easing: "Vào ease.enter, ra ease.exit"
  other: "y distance.sm (8px); AnimatePresence mode='popLayout' initial={false}; nút có min-width cố định"
reduced_motion: "Bỏ dịch chuyển y, chỉ đổi nhãn và màu (có thể fade opacity)."
interaction: tap
related: [button-state-morph, toast-stack, press-scale, success-fades-error-stays, icon-near-object]
status: approved
review_note: ""
sources:
  - { title: "MDN — Clipboard.writeText()", url: "https://developer.mozilla.org/en-US/docs/Web/API/Clipboard/writeText" }
  - { title: "WCAG 2.2 — Understanding 4.1.3 Status Messages", url: "https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html" }
  - { title: "Motion — AnimatePresence (mode popLayout)", url: "https://motion.dev/docs/react-animate-presence" }
---

## Là gì
Bấm Sao chép: nhãn "Sao chép" trượt lên biến mất, "✓ Đã chép" (màu xanh) trượt từ dưới lên thế chỗ. Sau 1.5s tự trở về.

Biến thể của `button-state-morph` cho hành động tức thì. Khác ở chỗ: không có trạng thái đang chờ (chép vào clipboard xong ngay), chỉ có idle → đã chép → idle. Thời gian giữ "Đã chép" theo rule `success-fades-error-stays`.

## So với bản thuần
**Bản thuần:** Bản tệ nhất: bấm Sao chép và **không có gì xảy ra**: sao chép là hành động vô hình, clipboard không hiển thị. Bản thuần tốt hơn: nhãn đổi tức thì sang Đã chép. Nhưng khi bấm lần 2 trong lúc nhãn vẫn là Đã chép, màn hình không đổi.

**Có hiệu ứng:** Mỗi lần bấm có chuyển động thấy được ngay tại nút trong 150ms. Hướng đi lên đọc như "xong, chuyển sang trạng thái tiếp".

**Tại sao khác:**
- *Hành động vô hình cần phản hồi hữu hình:* clipboard không có giao diện. Không phản hồi → người dùng bấm lại 2–3 lần hoặc mở app khác dán thử để kiểm tra (chi phí lớn).
- *Phản hồi <100ms tại điểm chạm:* nhãn cũ bắt đầu rời đi ngay frame kế tiếp (popLayout chạy vào/ra song song), nên nhân quả rõ.
- *Change blindness:* đổi chữ tức thì trong nút nhỏ dễ bị bỏ qua khi mắt đã chuyển sang nơi sẽ dán. Chuyển động bắt mắt ở ngoại vi.
- *Không dùng toast:* toast ở góc kéo mắt khỏi chỗ đang làm. Phản hồi tại chỗ có chi phí nhận thức thấp nhất.

**Khi bản thuần tốt hơn:** Bảng nhiều nút copy cạnh nhau (mỗi dòng một ID): đổi nhãn tức thì + icon check đủ rõ, nhiều nhãn trượt cùng lúc khi người dùng chép nhanh từng dòng là nhiễu. Nút chỉ có icon rất nhỏ (16px): đổi icon tức thì sang ✓ rõ hơn là trượt.

## Khi dùng / khi tránh
- **Dùng:** mọi nút Sao chép: mã, link, số tài khoản, API key.
- **Tránh:** báo Đã chép khi `writeText` thất bại (quyền clipboard bị chặn); toast cho mỗi lần chép; hiệu ứng ăn mừng (hạt, confetti) cho một thao tác tiện ích.

## Thông số
- Vào `dur.sm` (150ms) `ease.enter`; ra `dur.xs` (100ms) `ease.exit`; dịch `distance.sm` (8px).
- `mode="popLayout"`: phản hồi bắt đầu ngay. `mode="wait"` chậm hơn ~100ms nhưng không bao giờ chồng chữ.
- Giữ trạng thái 1.5–2s. Bấm lại trong lúc đó: reset bộ đếm.
- Nút `min-width` đủ cho nhãn dài nhất. Nhãn có `aria-live="polite"` để screen reader đọc "Đã chép".

## Lỗi thường gặp
- Không `await` `writeText` và không bắt lỗi: báo thành công giả.
- Nút đổi độ rộng theo nhãn → ô nhập bên cạnh co giãn mỗi lần chép.
- Không xoá timeout khi unmount → setState trên component đã huỷ.
- Chép chuỗi có khoảng trắng hiển thị (số tài khoản `VN12 0001…`) trong khi ô dán chỉ nhận số: cân nhắc chép bản không dấu cách.

## Ghi chú nền tảng
- **iOS:** từ iOS 16, hệ thống có thể hỏi quyền dán ở app nhận; phản hồi tại nút vẫn cần. Kèm haptic `.success` nhẹ.
- **Android:** từ Android 13, hệ thống tự hiện overlay xác nhận khi chép. Tránh báo trùng bằng toast; đổi nhãn nút vẫn ổn.
- **Web:** `navigator.clipboard` cần HTTPS và user gesture. Iframe có thể bị chặn bởi Permissions Policy.
