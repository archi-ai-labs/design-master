<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# enter-submits — Enter gửi ô một dòng, Ctrl/⌘ Enter gửi ô nhiều dòng
Form · Mẫu giải pháp UX (pattern) · nên

> Ô một dòng nằm trong <form> có nút type=submit, nên Enter gửi form như bấm nút chính. Trong textarea, Enter xuống dòng, Ctrl/⌘ Enter gửi. Enter đi cùng đường với bấm nút: nút đang khoá hay đang gửi thì Enter cũng không gửi.

- **Liên quan:** `submit-after-required`, `busy-submit`, `keyboard-reachable`, `custom-dropdown`, `confirm-delete-and-edit`


- **Nằm trong quy tắc gộp:** `form-submit`

## Quy tắc
- Ô nhập một dòng nằm trong `<form>` thật, có `<button type="submit">`. Trình duyệt tự cho Enter gửi form; không tự viết `onKeyDown` để bắt Enter.
- Enter đi đúng đường của nút gửi chính: nút đang khoá (`submit-after-required`) thì Enter không gửi mà đưa focus tới ô thiếu; nút đang gửi (`busy-submit`) thì Enter lần hai bị bỏ qua; form cần xác nhận thì Enter mở cùng dialog đó.
- Trong `<textarea>` (nội dung bài, bình luận dài): Enter xuống dòng. Ctrl Enter (Windows) hoặc ⌘ Enter (Mac) gửi. Ghi lối tắt đó cạnh nút gửi, vd. "Gửi (Ctrl Enter)".
- Bắt phím tắt trong textarea thì bỏ qua khi `event.isComposing` đúng: Enter lúc bộ gõ đang ghép chữ là để chốt chữ, không phải để gửi.
- Form có nhiều ô thì vẫn phải có nút gửi: theo chuẩn HTML, form có nhiều ô một dòng mà không có nút gửi thì Enter không làm gì.

## Vì sao
Người dùng bàn phím gõ xong là nhấn Enter; ô tìm kiếm hay form đăng nhập không phản hồi Enter thì họ phải với chuột chỉ để bấm một nút. Chuẩn HTML gọi đây là gửi ngầm (implicit submission): Enter trong ô một dòng bấm nút gửi đầu tiên của form. Chỉ cần đặt ô và nút trong `<form>` là có, và vì Enter đi qua chính nút đó, mọi chặn và khoá của nút vẫn còn nguyên.

## Sai và đúng
**Sai:** Ô "Tìm bài viết" và nút "Tìm" đặt trong một `<div>`, nút chỉ có `onClick`. Gõ "IELTS" rồi nhấn Enter: không có gì xảy ra, danh sách vẫn như cũ.
**Đúng:** Cùng ô và nút, đặt trong `<form role="search">` với nút `type="submit"`. Gõ "IELTS" rồi nhấn Enter: kết quả "2 bài khớp "IELTS"" hiện ngay, như khi bấm "Tìm".
**Tại sao khác:** Enter làm đúng việc người dùng chờ đợi mà không cần thêm code. Phím "⏎ Enter" trong demo chỉ mô phỏng; nhấn Enter thật trong ô cũng cho đúng kết quả đó.

## Ngoại lệ
- Ô đang mở danh sách gợi ý hay dropdown tự vẽ (`custom-dropdown`): Enter chọn mục đang trỏ, không gửi form.
- Ô một dòng đứng riêng để lọc ngay khi gõ (lọc danh sách tại chỗ): không cần nút, không cần Enter.

## Cách kiểm
- Ở mỗi form, đứng trong một ô một dòng và nhấn Enter: form gửi như bấm nút chính.
- Để trống một ô bắt buộc rồi nhấn Enter: không gửi, focus tới ô thiếu, giống bấm nút đang khoá.
- Nhấn Enter hai lần thật nhanh: chỉ có một yêu cầu gửi đi.
- Trong textarea, nhấn Enter: xuống dòng. Nhấn Ctrl Enter hoặc ⌘ Enter: gửi.
- Bật bộ gõ tiếng Việt kiểu Telex trên máy có bộ gõ dùng ô ghép chữ, gõ chữ rồi Enter để chốt: form không bị gửi.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useId, useRef, useState, type ReactNode } from "react";
import { k } from "../demo-kit";

const POSTS = ["Ra mắt khoá IELTS 7.0", "Video hậu trường lớp học", "Lịch thi thử IELTS tháng 12"];

function Results({ query }: { query: string | null }) {
  const list = query ? POSTS.filter((p) => p.toLowerCase().includes(query.toLowerCase())) : POSTS;
  return (
    <div style={{ display: "grid", gap: 4 }}>
      <p role="status" className={k.muted} style={{ margin: 0, minHeight: 17 }}>
        {query ? `${list.length} bài khớp "${query}"` : `Tất cả ${POSTS.length} bài`}
      </p>
      <ul className={k.list} style={{ gap: 4 }}>
        {list.map((p) => (
          <li key={p} className={k.card} style={{ padding: "6px 10px", fontSize: 13 }}>{p}</li>
        ))}
      </ul>
    </div>
  );
}

/** Phím Enter mô phỏng: gọi đúng việc trình duyệt làm khi nhấn Enter trong ô (chỉ để autoplay và người xem bấm thử). */
function SimEnter({ onPress }: { onPress: () => void }) {
  return (
    <button type="button" data-enter onClick={onPress} className={k.btnGhost}
      style={{ justifySelf: "start", padding: "4px 10px", fontSize: 12, fontFamily: "ui-monospace, monospace" }}>
      ⏎ Enter <span className={k.muted} style={{ fontFamily: "inherit" }}>(mô phỏng phím)</span>
    </button>
  );
}

function Field({ id, value, onChange }: { id: string; value: string; onChange: (v: string) => void }) {
  return (
    <>
      <label htmlFor={id} style={{ fontSize: 13, fontWeight: 600 }}>Tìm bài viết</label>
      <input id={id} name="query" type="search" className={k.input} placeholder="VD: IELTS" value={value}
        onChange={(e) => onChange(e.target.value)} style={{ padding: "6px 10px" }} />
    </>
  );
}

function Shell({ children }: { children: ReactNode }) {
  return <div style={{ padding: 12, display: "grid", gap: 8, alignContent: "start" }}>{children}</div>;
}

/** Sai: ô và nút nằm trong div, nút chỉ có onClick — Enter trong ô không làm gì. */
export function Wrong() {
  const id = useId();
  const [value, setValue] = useState("");
  const [query, setQuery] = useState<string | null>(null);
  return (
    <Shell>
      <div style={{ display: "grid", gap: 4 }}>
        <Field id={id} value={value} onChange={setValue} />
      </div>
      <div style={{ display: "flex", gap: 8, alignItems: "center", justifyContent: "space-between" }}>
        {/* Enter trong div không gửi gì: phím mô phỏng cũng không làm gì */}
        <SimEnter onPress={() => {}} />
        <button type="button" className={k.btn} onClick={() => setQuery(value.trim() || null)} style={{ padding: "6px 14px", fontSize: 13 }}>Tìm</button>
      </div>
      <Results query={query} />
    </Shell>
  );
}

/** Đúng: <form role="search"> + nút type="submit" — Enter trong ô gửi form như bấm "Tìm". */
export function Right() {
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [value, setValue] = useState("");
  const [query, setQuery] = useState<string | null>(null);
  return (
    <Shell>
      <form ref={formRef} role="search" aria-label="Tìm bài viết" onSubmit={(e) => { e.preventDefault(); setQuery(value.trim() || null); }}
        style={{ display: "grid", gap: 8 }}>
        <div style={{ display: "grid", gap: 4 }}>
          <Field id={id} value={value} onChange={setValue} />
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center", justifyContent: "space-between" }}>
          <SimEnter onPress={() => formRef.current?.requestSubmit()} />
          <button type="submit" className={k.btn} style={{ padding: "6px 14px", fontSize: 13 }}>Tìm</button>
        </div>
      </form>
      <Results query={query} />
    </Shell>
  );
}
```

Nguồn: [Vercel Web Interface Guidelines (commit 434b7f9)](https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/AGENTS.md) · [WHATWG HTML — 4.10.22.2 Implicit submission](https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#implicit-submission) · [MDN — KeyboardEvent.isComposing](https://developer.mozilla.org/en-US/docs/Web/API/KeyboardEvent/isComposing)
