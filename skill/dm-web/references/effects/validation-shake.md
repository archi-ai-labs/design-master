<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# validation-shake — Lắc khi nhập sai (Validation shake)
Phản hồi & microinteraction · moderate · cost low · a11y medium

| Hệ thống | Fit | Lý do |
|---|---|---|
| saas | ◐ restrained | Chỉ khi submit form thất bại, lắc ô lỗi ĐẦU TIÊN. Không lắc khi blur từng ô, không lắc cả form. Chữ lỗi mới là thứ chính. |
| marketing | ◐ restrained | Form đăng ký ngắn 1–2 ô: một cú lắc nhẹ giúp người dùng thấy lỗi mà không phải đọc lại. Không lắc ô của người mới gõ chưa xong. |
| ecommerce | ● recommended | Mã giảm giá sai, OTP sai, đăng nhập sai: quy ước quen thuộc trên mobile, giúp nhận lỗi trước khi đọc chữ. |
| fintech | ◐ restrained | Hợp cho PIN/mật khẩu sai (quy ước iOS). Không lắc ô số tiền/số tài khoản: lỗi tiền cần câu giải thích rõ, cú lắc đọc như bị trách. |

- **Thông số:** dur.lg (400ms) cho cả chuỗi lắc; easing ease.standard (chuyển động tại chỗ); x keyframes [0, -8, 8, -4, 4, 0] (distance.sm → distance.nudge → 0); chỉ trục ngang; useAnimate để lắc lại mỗi lần submit sai
- **Reduced motion:** Không lắc. Giữ viền đỏ, chữ lỗi và role=alert: toàn bộ thông tin nằm ở đó.
- **Liên quan:** `input-focus-ring`, `nudge-wiggle`, `button-state-morph`, `helpful-error-messages`, `submit-after-required`, `validate-on-blur`, `attention-budget`

## Là gì
Khi submit với dữ liệu sai định dạng, hoặc server từ chối sau khi gửi, ô nhập lắc ngang vài lần với biên độ giảm dần (8px → 4px → 0) trong 400ms, cùng lúc viền chuyển đỏ và câu lỗi hiện ra bên dưới. Như cái lắc đầu "không".

Không bao giờ lắc vì trường bắt buộc còn trống: lúc đó nút gửi đang khoá, bấm vào chỉ đưa focus tới ô thiếu và tô viền cam (rule `submit-after-required`). Câu lỗi viết theo `helpful-error-messages`. Hiệu ứng này chỉ lo cú lắc.

## So với bản thuần
**Bản thuần:** Bấm Đăng ký, viền đỏ và câu lỗi hiện tức thì. Nếu người dùng bấm lại lần 2 mà vẫn sai, **không có gì thay đổi** trên màn hình: lỗi đã hiện sẵn, nên họ không chắc lần bấm này có được xử lý không.

**Có hiệu ứng:** Mỗi lần submit sai, ô lắc lại. Lần 1 kéo mắt về ô lỗi; lần 2, 3 xác nhận "đã kiểm tra lại, vẫn sai".

**Tại sao khác:**
- *Nhân quả mỗi lần bấm:* bản thuần thất bại ở lần submit thứ 2 trở đi vì trạng thái không đổi = không có phản hồi. Cú lắc là phản hồi lặp lại được cho hành động lặp lại.
- *Thu hút chú ý ngoại vi:* người dùng đang nhìn nút Đăng ký, ô lỗi nằm ngoài vùng nhìn trung tâm. Chuyển động được phát hiện ở ngoại vi tốt hơn đổi màu.
- *Ẩn dụ văn hoá:* lắc ngang = lắc đầu "không" (macOS login, iOS passcode). Hiểu ngay, không cần học.
- *Giới hạn:* cú lắc không nói *sai gì*. Nó chỉ chỉ chỗ. Thiếu câu lỗi cụ thể thì lắc chỉ làm người dùng bực.

**Khi bản thuần tốt hơn:** Form dài nhiều lỗi cùng lúc (lắc 5 ô = hỗn loạn, dùng tóm tắt lỗi + focus ô đầu). Validation inline khi đang gõ (lắc ngay khi người dùng chưa gõ xong là trách móc). Lỗi nghiệp vụ nghiêm trọng (số dư không đủ): cần giọng điềm tĩnh, không phải cử chỉ. Người dùng nhạy cảm chuyển động: luôn tắt.

## Khi dùng / khi tránh
- **Dùng:** submit thất bại ở form ngắn vì sai định dạng, hoặc server từ chối sau khi gửi: mã OTP/PIN/coupon sai, đăng nhập sai.
- **Tránh:** trường bắt buộc còn trống (nút gửi đang khoá theo `submit-after-required`, không có lần gửi nào để lắc); validation onBlur/onChange; lắc cả form hoặc cả trang; lắc theo trục dọc (đọc như nảy, không phải "không"); dùng lắc *thay cho* chữ lỗi.

## Thông số
- Tổng `dur.lg` (400ms), `ease.standard`. Ngắn hơn 300ms nhìn như rung/glitch; dài hơn 500ms là ồn.
- Biên độ `distance.sm` (8px) giảm về `distance.nudge` (4px) rồi 0. Lớn hơn 12px làm chữ trong ô khó đọc.
- Dùng `useAnimate` (hoặc đổi `key`) để chạy lại mỗi lần submit sai; prop `animate` không chạy lại khi giá trị đích không đổi.
- Chữ lỗi: `role="alert"` hoặc `aria-live`, ô có `aria-invalid` + `aria-describedby`.

## Lỗi thường gặp
- Chỉ lắc, không có chữ lỗi: screen reader và người tắt animation không nhận được gì.
- Lắc ô trống khi bấm nút gửi: ô trống chưa phải lỗi, chỉ là chưa điền. Viền cam và focus là đủ.
- Lắc phần tử có `overflow` cha bị cắt (8px ra ngoài mép).
- Dùng spring bounce cao để lắc: dao động kéo dài, khó kiểm soát số lần.
- Lắc kèm âm thanh/haptic mạnh ở web: quá tay. Trên iOS, haptic `.error` nhẹ là đủ.

## Ghi chú nền tảng
- **iOS:** quy ước gốc (passcode sai). Kèm `UINotificationFeedbackGenerator` `.error`.
- **Android:** Material không có shake chuẩn; dùng viền đỏ + supporting text. Lắc vẫn hiểu được nhưng ít quen hơn iOS.
- **Web:** focus vào ô lỗi đầu tiên sau submit; cú lắc chỉ bổ sung cho việc focus đó.

## Code (React + Motion — `Animated` là bản dùng; `Plain` để so sánh)
```tsx
import { useId, useRef, useState, type FormEvent, type Ref } from "react";
import { useAnimate } from "motion/react";
import { distance, dur, ease } from "../tokens";
import { Center, k, useReduced } from "../demo-kit";

const isEmail = (v: string) => /^\S+@\S+\.\S+$/.test(v);

/** Form dùng chung: cùng markup cho Plain và Animated. onInvalid chỉ có ở bản Animated */
function EmailForm({ onInvalid, scopeRef }: { onInvalid?: () => void; scopeRef?: Ref<HTMLDivElement> }) {
  // Bắt đầu với email sai định dạng để lần bấm đầu tiên đã thấy cú lắc. Xoá trắng ô thì thấy trạng thái nút khoá.
  const [value, setValue] = useState("ban@congty");
  const [error, setError] = useState("");
  const [missing, setMissing] = useState(false); // bấm khi còn trống → viền cam, không lắc
  const [ask, setAsk] = useState(false); // bong bóng "Còn thiếu" khi rê/focus vào nút đang khoá
  const inputRef = useRef<HTMLInputElement>(null);
  const errId = useId(); // Plain và Animated nằm cạnh nhau → id phải duy nhất
  const tipId = useId();
  const empty = value.trim() === "";
  const submit = (e: FormEvent) => {
    e.preventDefault();
    // Trường bắt buộc còn trống: nút đang khoá (rule submit-after-required) → không gửi, không lắc, đưa focus tới ô thiếu
    if (empty) { setMissing(true); inputRef.current?.focus(); return; }
    if (isEmail(value)) return setError("");
    // Chỉ lắc khi sai định dạng (hoặc server từ chối sau khi gửi)
    setError("Email chưa đúng định dạng, ví dụ: ban@congty.vn");
    onInvalid?.();
  };
  return (
    <Center>
      <form onSubmit={submit} noValidate style={{ width: 260, display: "flex", flexDirection: "column", gap: 8 }}>
        <div ref={scopeRef}>
          <input
            ref={inputRef}
            className={k.input}
            value={value}
            placeholder="VD: ban@congty.vn"
            aria-invalid={!!error}
            aria-describedby={errId}
            style={{ borderColor: error ? "var(--k-danger)" : missing && empty ? "var(--k-warn)" : undefined }}
            onChange={(e) => { setValue(e.target.value); setError(""); }}
          />
        </div>
        {/* Lỗi bằng chữ + role=alert: thứ mang thông tin là câu này, không phải cú lắc */}
        <p id={errId} role="alert" className={k.muted} style={{ color: "var(--k-danger)", minHeight: 17 }}>{error}</p>
        <span style={{ position: "relative", display: "flex", flexDirection: "column" }}>
          <button
            className={k.btn}
            aria-disabled={empty}
            aria-describedby={empty ? tipId : undefined}
            style={empty ? { background: "var(--k-line)", color: "var(--k-muted)" } : undefined}
            onMouseEnter={() => setAsk(true)} onMouseLeave={() => setAsk(false)}
            onFocus={() => setAsk(true)} onBlur={() => setAsk(false)}
            onKeyDown={(e) => e.key === "Escape" && setAsk(false)}
          >
            Đăng ký
          </button>
          {empty && ask && (
            <span id={tipId} role="tooltip" className={k.panel} style={{ position: "absolute", bottom: "100%", left: 0, marginBottom: 6, padding: "4px 8px", fontSize: 12 }}>
              Còn thiếu: Email
            </span>
          )}
        </span>
      </form>
    </Center>
  );
}

export function Plain() {
  return <EmailForm />;
}

export function Animated() {
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const reduce = useReduced();
  const shake = () => {
    // Reduced motion: không lắc, viền đỏ + chữ lỗi vẫn đủ thông tin
    if (reduce || !scope.current) return;
    // useAnimate: gọi lại mỗi lần submit sai → lắc lại từ đầu (prop animate sẽ không chạy lại nếu giá trị không đổi)
    // Biên độ giảm dần 8 → 4 → 0, như vật bị lắc rồi dừng
    animate(
      scope.current,
      { x: [0, -distance.sm, distance.sm, -distance.nudge, distance.nudge, 0] },
      { duration: dur.lg, ease: ease.standard },
    );
  };
  return <EmailForm onInvalid={shake} scopeRef={scope} />;
}
```

Nguồn: [WCAG 2.2 — Understanding 3.3.1 Error Identification](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html) · [NN/g — Error-Message Guidelines](https://www.nngroup.com/articles/error-message-guidelines/) · [Motion — useAnimate](https://motion.dev/docs/react-use-animate)
