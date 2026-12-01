import { useId } from "react";
import { k } from "../demos/_kit";

type Words = { title: string; handle: string; url: string; copy: string; save: string };
const EN: Words = { title: "Thêm tài khoản TikTok", handle: "Handle", url: "URL", copy: "Copy", save: "Save" };
const VI: Words = { title: "Thêm tài khoản TikTok", handle: "Tên tài khoản", url: "Đường dẫn", copy: "Sao chép", save: "Lưu" };

function Form({ w }: { w: Words }) {
  const id = useId();
  return (
    <form style={{ padding: 16, display: "grid", gap: 8 }} onSubmit={(e) => e.preventDefault()}>
      <strong style={{ fontSize: 14 }}>{w.title}</strong>
      <label htmlFor={`${id}-h`} style={{ fontSize: 13, fontWeight: 600 }}>{w.handle}</label>
      <input id={`${id}-h`} name="ten-tai-khoan" className={k.input} placeholder="VD: @beecenter.edu" style={{ padding: "7px 10px" }} />
      <label htmlFor={`${id}-u`} style={{ fontSize: 13, fontWeight: 600 }}>{w.url}</label>
      <div style={{ display: "flex", gap: 6 }}>
        <input id={`${id}-u`} name="duong-dan" className={k.input} readOnly value="tiktok.com/@beecenter.edu" style={{ padding: "7px 10px" }} />
        <button type="button" className={k.btnGhost} aria-label={`${w.copy} ${w.url.toLowerCase()}`} style={{ flex: "none", padding: "7px 10px" }}>⧉ {w.copy}</button>
      </div>
      <div className={k.row} style={{ marginTop: 4 }}>
        <button type="submit" className={k.btn} style={{ background: "var(--k-fg)" }}>{w.save}</button>
      </div>
    </form>
  );
}

/** Sai: nhãn và nút tiếng Anh ("Handle", "URL", "Copy", "Save") giữa form tiếng Việt. */
export function Wrong() {
  return <Form w={EN} />;
}

/** Đúng: cả form một ngôn ngữ; chỉ "TikTok" giữ nguyên vì là tên nền tảng. */
export function Right() {
  return <Form w={VI} />;
}
