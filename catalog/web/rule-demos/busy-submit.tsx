import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { motion } from "motion/react";
import { dur, ease } from "../tokens";
import { k, useReduced } from "../demos/_kit";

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
