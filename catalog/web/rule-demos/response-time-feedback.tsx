import { useEffect, useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { dur, ease } from "../tokens";
import { k, useReduced } from "../demos/_kit";

const EXPORT_MS = 2000; // việc 1–10 giây
const UPLOAD_MS = 3800; // việc thật > 10 giây, rút ngắn cho demo
type Job = "idle" | "busy" | "done";

/** Chạy một việc giả: trả trạng thái + tiến độ 0..1; dọn timer khi demo dựng lại. */
function useJob(ms: number) {
  const [state, setState] = useState<Job>("idle");
  const [p, setP] = useState(0);
  useEffect(() => {
    if (state !== "busy") return;
    const t0 = Date.now();
    const iv = setInterval(() => setP(Math.min(1, (Date.now() - t0) / ms)), 100);
    const to = setTimeout(() => { setState("done"); setP(1); }, ms);
    return () => { clearInterval(iv); clearTimeout(to); };
  }, [state, ms]);
  return { state, p, start: () => state === "idle" && setState("busy"), cancel: () => { setState("idle"); setP(0); } };
}

const row = { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, minHeight: 36 } as const;
const btn = { background: "var(--k-fg)", padding: "7px 12px", fontSize: 13, display: "inline-flex", alignItems: "center", gap: 6 } as const;
const done = <span role="status" style={{ color: "var(--k-ok)", fontSize: 13, fontWeight: 600 }}><span aria-hidden="true">✓ </span>Đã xong</span>;

function Spinner() {
  const reduce = useReduced();
  return (
    <motion.span aria-hidden="true" style={{ width: 12, height: 12, borderRadius: "50%", border: "2px solid rgb(255 255 255 / .35)", borderTopColor: "#fff", display: "inline-block" }}
      animate={reduce ? undefined : { rotate: 360 }} transition={{ repeat: Infinity, duration: dur.xl, ease: ease.linear }} />
  );
}

function Card({ children }: { children: ReactNode }) {
  return (
    <div style={{ padding: 16, display: "grid", alignContent: "start" }}>
      <section className={k.card} aria-label="Báo cáo tháng 11" style={{ display: "grid", gap: 10 }}>
        <strong style={{ fontSize: 14 }}>Báo cáo tháng 11</strong>
        {children}
      </section>
    </div>
  );
}

/** Sai: bấm xong không có gì đổi cho tới khi việc xong. */
export function Wrong() {
  const pdf = useJob(EXPORT_MS);
  const vid = useJob(UPLOAD_MS);
  return (
    <Card>
      <div style={row}>
        <span>Bản PDF gửi đối tác</span>
        {pdf.state === "done" ? done : <button type="button" className={k.btn} style={btn} onClick={pdf.start}>Xuất PDF</button>}
      </div>
      <div style={row}>
        <span>Video tổng kết lớp</span>
        {vid.state === "done" ? done : <button type="button" className={k.btn} style={btn} onClick={vid.start}>Tải video lên</button>}
      </div>
    </Card>
  );
}

/** Đúng: 1–10 giây → vòng xoay + "Đang xuất…" trong nút, khoá nút; ≥10 giây → thanh phần trăm + Huỷ. */
export function Right() {
  const pdf = useJob(EXPORT_MS);
  const vid = useJob(UPLOAD_MS);
  const pct = Math.round(vid.p * 100);
  return (
    <Card>
      <div style={row}>
        <span>Bản PDF gửi đối tác</span>
        {pdf.state === "done" ? done : (
          <button type="button" className={k.btn} style={{ ...btn, opacity: pdf.state === "busy" ? 0.85 : 1 }} onClick={pdf.start}
            disabled={pdf.state === "busy"} aria-busy={pdf.state === "busy"}>
            {pdf.state === "busy" ? <><Spinner /> Đang xuất…</> : "Xuất PDF"}
          </button>
        )}
      </div>
      <div style={{ ...row, flexWrap: "wrap" }}>
        <span>Video tổng kết lớp</span>
        {vid.state === "done" ? done : vid.state === "idle" ? (
          <button type="button" className={k.btn} style={btn} onClick={vid.start}>Tải video lên</button>
        ) : (
          <span style={{ display: "flex", alignItems: "center", gap: 8, flex: 1, minWidth: 180 }}>
            <span role="progressbar" aria-label="Đang tải video lên" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}
              style={{ flex: 1, height: 6, borderRadius: 3, background: "var(--k-soft)", overflow: "hidden" }}>
              <span style={{ display: "block", height: "100%", background: "var(--k-fg)", transformOrigin: "left", transform: `scaleX(${vid.p})` }} />
            </span>
            <span style={{ fontSize: 12, fontVariantNumeric: "tabular-nums", width: 32, textAlign: "right" }}>{pct}%</span>
            <button type="button" className={k.btnGhost} style={{ padding: "5px 10px", fontSize: 13 }} onClick={vid.cancel}>Huỷ</button>
          </span>
        )}
      </div>
    </Card>
  );
}
