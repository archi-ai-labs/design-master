<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# char-limit-counter — Ô giới hạn ký tự có bộ đếm, không cắt chữ âm thầm
Form · Mẫu giải pháp UX (pattern) · bắt buộc

> Ô có giới hạn ký tự không cắt chữ âm thầm: vẫn cho gõ và dán quá giới hạn, báo đỏ phần vượt. Gợi ý nói trước giới hạn; bộ đếm "Còn X ký tự" hiện từ 75% giới hạn, gần hết thì cam. Trình đọc màn hình nghe bộ đếm khi ngừng gõ, không theo từng phím.

- **Liên quan:** `attention-is-warm`, `red-means-danger`, `helpful-error-messages`, `validate-on-blur`, `keep-input-on-error`, `example-placeholder`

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

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useEffect, useId, useState } from "react";
import { k } from "../demo-kit";

const MAX = 40;
/** Hiện bộ đếm từ 75% giới hạn (ví dụ của GOV.UK); cam khi còn ≤ 10% (tự chọn). */
const SHOW_AT = Math.ceil(MAX * 0.75);
const WARN_LEFT = Math.floor(MAX * 0.1);
/** Đọc cho trình đọc màn hình khi ngừng gõ khoảng 1 giây (tự chọn). */
const SPEAK_AFTER = 1000;

const wrap = { padding: 18, display: "grid", gap: 4, alignContent: "start" } as const;
const lab = { fontSize: 13, fontWeight: 600 } as const;
const hidden = { position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap" } as const;

const message = (len: number) => {
  const left = MAX - len;
  return left >= 0 ? `Còn ${left} ký tự` : `Quá ${-left} ký tự`;
};

/** Sai: maxlength cắt chữ âm thầm (giá trị gán bằng script cũng bị cắt), bộ đếm xám luôn hiện, không đổi màu. */
export function Wrong() {
  const id = useId();
  const [value, setValue] = useState("");
  return (
    <div style={wrap}>
      <label htmlFor={id} style={lab}>Tiêu đề quảng cáo</label>
      <input id={id} name="tieu-de" className={k.input} maxLength={MAX} placeholder="VD: Ưu đãi học phí tháng 12"
        value={value} onChange={(e) => setValue(e.target.value.slice(0, MAX))} />
      <p className={k.muted} style={{ margin: 0, textAlign: "right", fontSize: 12 }}>{value.length}/{MAX}</p>
    </div>
  );
}

/** Đúng: không cắt chữ; gợi ý nói giới hạn; bộ đếm từ 75%, cam khi gần hết, đỏ khi vượt; vùng live đọc khi ngừng gõ. */
export function Right() {
  const id = useId();
  const [value, setValue] = useState("");
  const [spoken, setSpoken] = useState("");
  const len = value.length;
  const left = MAX - len;
  const over = left < 0;
  const show = len >= SHOW_AT;
  const color = over ? "var(--k-danger)" : left <= WARN_LEFT ? "var(--k-warn)" : "var(--k-muted)";

  // Chỉ cập nhật vùng live khi người dùng ngừng gõ, và chỉ từ mốc hiện bộ đếm
  useEffect(() => {
    if (!show) { setSpoken(""); return; }
    const t = setTimeout(() => setSpoken(message(len)), SPEAK_AFTER);
    return () => clearTimeout(t);
  }, [len, show]);

  return (
    <div style={wrap}>
      <label htmlFor={id} style={lab}>Tiêu đề quảng cáo</label>
      <p id={`${id}-hint`} className={k.muted} style={{ margin: 0, fontSize: 12 }}>Tối đa {MAX} ký tự</p>
      <input id={id} name="tieu-de" className={k.input} placeholder="VD: Ưu đãi học phí tháng 12"
        aria-describedby={`${id}-hint`} aria-invalid={over || undefined}
        value={value} onChange={(e) => setValue(e.target.value)}
        style={over ? { borderColor: "var(--k-danger)", boxShadow: "inset 0 0 0 1px var(--k-danger)" } : undefined} />
      <p aria-hidden="true" style={{ margin: 0, minHeight: 18, fontSize: 12, fontWeight: over || left <= WARN_LEFT ? 600 : 400, color, display: "flex", gap: 6 }}>
        {show && <>{over && <span>⚠</span>}<span>{message(len)}</span></>}
      </p>
      <p aria-live="polite" style={hidden}>{spoken}</p>
    </div>
  );
}
```

Nguồn: [GOV.UK Design System — Character count](https://design-system.service.gov.uk/components/character-count/)
