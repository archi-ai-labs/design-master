---
id: char-limit-counter
name_vi: Ô giới hạn ký tự có bộ đếm, không cắt chữ âm thầm
rule: "Ô có giới hạn ký tự không cắt chữ âm thầm: vẫn cho gõ và dán quá giới hạn, báo đỏ phần vượt. Gợi ý nói trước giới hạn; bộ đếm \"Còn X ký tự\" hiện từ 75% giới hạn, gần hết thì cam. Trình đọc màn hình nghe bộ đếm khi ngừng gõ, không theo từng phím."
short: "Ô giới hạn ký tự không cắt âm thầm: cho gõ/dán quá, báo đỏ phần vượt; đếm “Còn X ký tự” từ 75%, gần hết thì cam."
group: form
kind: pattern
strength: must
origin: proposed
components: [input]
interaction: tap
related: [attention-is-warm, red-means-danger, helpful-error-messages, validate-on-blur, keep-input-on-error, example-placeholder]
autoplay:
  - [type, "input[name=title]", "Khoá học Canva cơ bản giảm 30% đến hết 15/12"]
  - [wait, 1300]
  - [type, "input[name=title]", "Khoá Canva cơ bản giảm 30% đến 15/12"]
  - [wait, 1000]
status: approved
review_note: ""
sources:
  - { title: "GOV.UK Design System — Character count", url: "https://design-system.service.gov.uk/components/character-count/" }
---
## Quy tắc
- Không dùng `maxlength` hay `slice()` để chặn hoặc cắt chữ. Người dùng gõ hay dán quá giới hạn vẫn thấy đủ chữ của mình.
- Dòng gợi ý dưới nhãn nói giới hạn ngay từ đầu: "Tối đa 40 ký tự".
- Bộ đếm nằm **dưới** ô, ghi số còn lại: "Còn 8 ký tự". Hiện từ **75%** giới hạn (ngưỡng ví dụ của GOV.UK), để lúc mới gõ không bị làm phiền. Muốn hiện ngay từ đầu cũng được, vì gợi ý đã nói giới hạn.
- Còn ≤ 10% giới hạn: bộ đếm chuyển **cam** (`attention-is-warm`). Mốc 10% là tự chọn.
- Vượt giới hạn: bộ đếm đỏ kèm icon, ghi "Quá 4 ký tự", viền ô đỏ. Chữ vẫn nguyên, người dùng tự sửa.
- Bấm gửi khi còn vượt: thêm câu lỗi cho ô theo `helpful-error-messages` ("Tiêu đề tối đa 40 ký tự, bớt 4 ký tự"), giữ nguyên chữ (`keep-input-on-error`).
- Trình đọc màn hình: bộ đếm nhìn thấy để `aria-hidden`. Một vùng `aria-live="polite"` riêng cập nhật khi người dùng **ngừng gõ** (khoảng 1 giây, tự chọn), chỉ từ mốc 75%.
- Ô liên kết dòng gợi ý bằng `aria-describedby`, để lần đầu vào ô đã nghe giới hạn.

## Vì sao
Cắt chữ âm thầm làm mất phần cuối người dùng vừa dán vào mà họ không hề biết. GOV.UK cho gõ quá giới hạn rồi báo "quá nhiều ký tự", để người dùng dán trọn câu rồi tự rút gọn. Bộ đếm chỉ hiện khi sắp chạm giới hạn thì không làm phiền lúc mới gõ. Trình đọc màn hình đọc theo từng phím thì người dùng không nghe được chữ mình đang gõ.

## Sai và đúng
**Sai:** Ô "Tiêu đề quảng cáo" có `maxlength` 40 và bộ đếm xám "40/40". Gõ "Khoá học Canva cơ bản giảm 30% đến hết 15/12" thì ô dừng ở "…đến hết 1", mất phần cuối mà không báo gì.
**Đúng:** Cùng câu đó: bộ đếm hiện "Còn 10 ký tự" từ chữ thứ 30, sang cam khi còn 4, rồi đỏ "Quá 4 ký tự" với viền đỏ, chữ vẫn đủ. Sửa thành "Khoá Canva cơ bản giảm 30% đến 15/12" thì về cam "Còn 4 ký tự".
**Tại sao khác:** Người dùng thấy giới hạn trước khi chạm, thấy rõ mình thừa bao nhiêu và tự chọn bỏ chữ nào. Không phần nào biến mất sau lưng họ.

## Ngoại lệ
- Mã có độ dài cố định (mã xác nhận 6 số, số tài khoản): được chặn bằng `maxlength`, vì không ai cần gõ quá. Không cần bộ đếm.
- Bộ đếm đỏ khi đang gõ là ngoại lệ có chủ đích của `validate-on-blur`: đây là phản hồi liên tục người dùng cần để rút gọn, không phải lỗi định dạng.
- Giới hạn tính theo từ (không theo ký tự): cùng cách làm, đổi "ký tự" thành "từ".

## Cách kiểm
- Dán một đoạn dài hơn giới hạn vào ô: toàn bộ chữ vẫn còn trong ô.
- Gõ dần tới 75% giới hạn: bộ đếm "Còn X ký tự" xuất hiện dưới ô.
- Gõ tới còn khoảng 10%: bộ đếm chuyển cam. Gõ quá: đỏ kèm icon, ghi "Quá X ký tự".
- Bật VoiceOver hoặc NVDA, vào ô: nghe giới hạn. Gõ liền một mạch: không nghe đọc từng phím; dừng lại thì nghe số còn lại.
- Tìm `maxLength`, `maxlength`, `.slice(0,` trên các ô chữ tự do: không còn.
