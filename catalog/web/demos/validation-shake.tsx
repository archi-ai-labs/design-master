import { useId, useRef, useState, type FormEvent, type Ref } from "react";
import { useAnimate } from "motion/react";
import { distance, dur, ease } from "../tokens";
import { Center, k, useReduced } from "./_kit";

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
