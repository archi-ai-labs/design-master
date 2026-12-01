import { useEffect, useId, useState } from "react";
import { k } from "../demos/_kit";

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
