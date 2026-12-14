<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# busy-submit — Nút gửi khoá lại khi đang gửi
Phản hồi & trạng thái · Mẫu giải pháp UX (pattern) · nên

> Bấm gửi form thì nút khoá ngay (không nhận bấm hay Enter lần hai), đổi chữ thành "Đang lưu…" kèm chỉ báo, giữ nguyên bề rộng. Lỗi thì mở lại nút và báo lỗi. Máy chủ cũng phải chặn gửi trùng.

- **Liên quan:** `response-time-feedback`, `submit-after-required`, `keep-input-on-error`, `success-fades-error-stays`, `confirm-delete-and-edit`, `disabled-explains-why`, `button-state-morph`, `optimistic-update`


- **Nằm trong quy tắc gộp:** `form-submit`

## Quy tắc
- Áp cho nút gửi chính của form, sau khi nút đã mở khoá (`submit-after-required`). Form sửa thì trạng thái đang gửi bắt đầu sau khi người dùng xác nhận trong dialog của `confirm-delete-and-edit`.
- Khoá **ngay lúc gửi**, không đợi qua mốc chờ nào: bỏ qua mọi lần bấm hay Enter tiếp theo cho tới khi có kết quả.
- Khoá bằng `aria-disabled="true"` và chặn trong hàm xử lý gửi, để focus vẫn ở trên nút. Nút `disabled` thì rời khỏi thứ tự Tab, trình đọc màn hình mất chỗ đứng.
- Cùng lúc khoá, nút đổi chữ theo việc đang làm ("Đang lưu…", "Đang tạo…"). Vòng xoay nhỏ trong nút thì theo mốc thời gian chờ của `response-time-feedback`.
- Một dòng `role="status"` báo cho trình đọc màn hình biết đang gửi rồi kết quả.
- **Giữ bề rộng nút:** dành sẵn chỗ cho chữ dài hơn trong hai chữ (ví dụ xếp cả hai chữ chồng trong một ô lưới, ẩn chữ không dùng). Nút không co giãn, chữ xung quanh không nhảy.
- **Lỗi:** mở khoá nút, trả lại chữ cũ, giữ nguyên dữ liệu (`keep-input-on-error`), báo lỗi theo `success-fades-error-stays`.
- **Thành công:** báo kết quả theo `success-fades-error-stays`.
- Máy chủ cũng chặn gửi trùng (khoá theo mã yêu cầu), vì khoá ở giao diện không chạy khi JavaScript lỗi hay tắt.

## Vì sao
Nút còn nhận bấm trong lúc gửi thì một cú bấm đúp hay mạng chậm sinh ra hai bài, hai hoá đơn, hai lần trừ tiền. GOV.UK ghi nhận người dùng bấm đúp vì thói quen hệ điều hành, mạng chậm hay khó khăn vận động. Đổi chữ trên nút cho người dùng biết máy đã nhận lệnh nên không cần bấm lại. Giữ bề rộng để nút không nhảy dưới con trỏ ngay lúc người dùng có thể bấm tiếp.

## Sai và đúng
**Sai:** Form "Tạo bài" đã điền đủ. Bấm "Tạo bài" hai lần liền: nút không đổi gì, cả hai lần đều được gửi. Lát sau hiện hai dòng "✓ Đã tạo bài Ra mắt khoá IELTS": lịch có hai bài trùng.
**Đúng:** Cùng form, cùng hai lần bấm. Lần đầu nút đổi ngay thành vòng xoay + "Đang tạo…", cùng bề rộng, và khoá lại; lần bấm thứ hai bị bỏ qua. Xong chỉ có một dòng "✓ Đã tạo bài".
**Tại sao khác:** Một ý định tạo đúng một bài. Người dùng thấy máy đang làm nên không bấm lại, và nút không đổi kích thước dưới tay họ.

## Ngoại lệ
- Thao tác cập nhật lạc quan (thích, đánh dấu xong): hiện kết quả ngay, không có trạng thái đang gửi; xem `response-time-feedback`.
- Thao tác lặp lại có chủ đích (tăng số lượng, gửi tin nhắn liên tiếp): không khoá cả nút, chỉ chống gửi trùng cùng một nội dung ở máy chủ.

## Cách kiểm
- Bật mạng chậm (DevTools → Slow 3G), điền đủ form, bấm nút gửi hai lần thật nhanh: chỉ một yêu cầu gửi đi (xem tab Network), chỉ một bản ghi được tạo.
- Bấm gửi rồi bấm Enter liên tục: không có yêu cầu thứ hai.
- Lúc đang gửi: nút ghi "Đang …" có vòng xoay, bề rộng nút và vị trí các phần tử xung quanh không đổi.
- Lúc đang gửi, Tab và Shift+Tab: focus vẫn dừng được ở nút; trình đọc màn hình đọc trạng thái đang gửi.
- Tắt mạng (DevTools → Offline) rồi gửi: nút mở lại với chữ cũ, có lỗi, dữ liệu còn nguyên.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { motion } from "motion/react";
import { dur, ease } from "../tokens";
import { k, useReduced } from "../demo-kit";

const SEND_MS = 2000; // việc giả mất 2 giây
const TITLE = "Ra mắt khoá IELTS";

const label = { fontSize: 13, fontWeight: 600 } as const;
const star = <span aria-hidden="true" style={{ color: "var(--k-warn)" }}> *</span>;
const srOnly = { position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap" } as const;

function Spinner() {
  const reduce = useReduced();
  return (
    <motion.span aria-hidden="true" style={{ width: 12, height: 12, borderRadius: "50%", border: "2px solid rgb(255 255 255 / .35)", borderTopColor: "#fff", display: "inline-block" }}
      animate={reduce ? undefined : { rotate: 360 }} transition={{ repeat: Infinity, duration: dur.xl, ease: ease.linear }} />
  );
}

/** Gửi giả: mỗi lần gọi là một yêu cầu tới máy chủ, xong thì ghi một dòng kết quả. Dọn timer khi demo dựng lại. */
function useServer() {
  const [done, setDone] = useState<number[]>([]);
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const send = (onEnd?: () => void) => {
    timers.current.push(window.setTimeout(() => { setDone((d) => [...d, d.length]); onEnd?.(); }, SEND_MS));
  };
  return { done, send };
}

function Form({ busy, onSubmit, button, status }: { busy: boolean; onSubmit: (e: FormEvent) => void; button: ReactNode; status: ReactNode }) {
  const id = useId();
  return (
    <form onSubmit={onSubmit} style={{ padding: 16, display: "grid", gap: 8 }} aria-busy={busy}>
      <strong style={{ fontSize: 14 }}>Tạo bài</strong>
      <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: "4px 10px" }}>
        <label htmlFor={`${id}-t`} style={label}>Tiêu đề bài{star}</label>
        <label htmlFor={`${id}-d`} style={label}>Ngày đăng{star}</label>
        <input id={`${id}-t`} name="title" className={k.input} defaultValue={TITLE} placeholder="VD: Ra mắt khoá IELTS" aria-required="true" style={{ padding: "6px 10px", fontSize: 13 }} />
        <input id={`${id}-d`} name="publish-date" className={k.input} defaultValue="05/12/2026" placeholder="VD: 05/12/2026" aria-required="true" style={{ padding: "6px 10px", fontSize: 13 }} />
      </div>
      <div style={{ justifySelf: "start", marginTop: 2 }}>{button}</div>
      <div role="status" style={{ display: "grid", gap: 2, fontSize: 12, color: "var(--k-ok)", fontWeight: 600, minHeight: 34 }}>{status}</div>
    </form>
  );
}

const doneLines = (done: number[]) => done.map((n) => <span key={n}>✓ Đã tạo bài {TITLE}</span>);

/** Sai: nút không đổi gì khi đang gửi; bấm hai lần là gửi hai lần, tạo hai bài trùng. */
export function Wrong() {
  const server = useServer();
  return (
    <Form busy={false} onSubmit={(e) => { e.preventDefault(); server.send(); }}
      button={<button type="submit" data-submit className={k.btn} style={{ background: "var(--k-fg)" }}>Tạo bài</button>}
      status={doneLines(server.done)} />
  );
}

/** Đúng: khoá ngay lúc gửi (aria-disabled, giữ focus), đổi chữ + vòng xoay, giữ bề rộng; bỏ qua lần bấm thứ hai. */
export function Right() {
  const server = useServer();
  const [busy, setBusy] = useState(false);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (busy) return; // khoá: bỏ qua bấm và Enter lần hai
    setBusy(true);
    server.send(() => setBusy(false)); // lỗi cũng gọi setBusy(false) và hiện lỗi, giữ dữ liệu
  };
  // Hai chữ xếp chồng trong một ô lưới: nút luôn rộng bằng chữ dài hơn, không nhảy bố cục.
  const face = (on: boolean) => ({ gridArea: "1 / 1", visibility: on ? "visible" : "hidden", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 6 } as const);
  return (
    <Form busy={busy} onSubmit={submit}
      button={
        <button type="submit" data-submit className={k.btn} aria-disabled={busy}
          style={{ background: "var(--k-fg)", display: "inline-grid", opacity: busy ? 0.85 : 1, cursor: busy ? "progress" : "pointer" }}>
          <span style={face(!busy)}>Tạo bài</span>
          <span style={face(busy)}><Spinner /> Đang tạo…</span>
        </button>
      }
      status={busy ? <span style={srOnly}>Đang tạo bài</span> : doneLines(server.done)} />
  );
}
```

Nguồn: [GOV.UK Design System — Button: stop users sending information more than once](https://design-system.service.gov.uk/components/button/) · [WCAG 2.2 Understanding 4.1.3 — Status Messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) · [MDN — aria-disabled](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-disabled)
