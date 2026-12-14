/*
 * Thanh duyệt cố định ở đáy màn hình, dùng chung cho hiệu ứng và quy tắc (phương án B người dùng chọn).
 * Ba lựa chọn ngang hàng: Loại (L) · Cần sửa (S) · Duyệt (D). U = hoàn tác.
 * "Cần sửa" mở bảng nhỏ: bấm nhanh lý do, chọn phần, gõ thêm nếu muốn → ghi vào catalog/<dir>/feedback.json
 * và đổi status thành "changes". Hộp góp ý (Inbox.tsx) gom lại; người dùng nói "sửa theo góp ý" để Claude sửa.
 * Quyết xong tự sang mục chưa quyết kế tiếp. Chỉ chạy với npm run dev (API trong vite.config.ts).
 */
import { useEffect, useRef, useState } from "react";
import { HAS_RULE_DEMOS, openFeedbackFor, STATUS_GLYPH as GLYPH, STATUS_LABEL } from "./data";
export { STATUS_LABEL };

export type ReviewStatus = "draft" | "approved" | "rejected" | "changes";
export type Kind = "effects" | "rules";
type Item = { id: string; status: ReviewStatus };
type Last = { id: string; name: string; status: ReviewStatus; prev: ReviewStatus; feedbackAt?: string };

const VERB: Record<ReviewStatus, string> = { approved: "Đã duyệt", rejected: "Đã loại", changes: "Đã gửi góp ý cho", draft: "Đã đưa về chờ duyệt" };

const PARTS: Record<Kind, string[]> = {
  // Cùng khung cho hai loại: cả mục → tên → hai demo → lời giải thích → chi tiết → code, nguồn
  // Sản phẩm chưa có demo (products.yaml › rule_demos: false): bỏ các phần demo
  rules: ["Cả quy tắc", "Tên, câu quy tắc", ...(HAS_RULE_DEMOS ? ["Demo Sai", "Demo Đúng"] : []), "Lời Sai / Đúng", "Vì sao", "Chi tiết, ngoại lệ", "Cách kiểm", ...(HAS_RULE_DEMOS ? ["Code demo"] : []), "Nguồn, liên quan"],
  effects: ["Cả hiệu ứng", "Tên", "Bản thuần", "Bản có hiệu ứng", "Thông số", "Phù hợp theo hệ thống", "Mô tả, khi nào dùng", "Lỗi thường gặp", "Code demo", "Nguồn, liên quan"],
};
const REASONS: Record<Kind, string[]> = {
  // Lý do chung đứng trước, lý do riêng từng loại theo sau
  rules: [...(HAS_RULE_DEMOS ? ["Demo chưa rõ"] : []), "Ví dụ không sát thực tế", "Câu khó hiểu / dài", "Sai ý tôi", "Trùng mục khác", "Quá chặt", "Quá lỏng"],
  effects: ["Demo chưa rõ", "Ví dụ không sát thực tế", "Câu khó hiểu / dài", "Sai ý tôi", "Trùng mục khác", "Chuyển động quá nhiều", "Quá chậm", "Quá nhanh", "Không hợp hệ thống"],
};

async function call(path: string, body: unknown) {
  const r = await fetch(path, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
  const j = await r.json();
  if (!j.ok) throw new Error(j.error);
}
const setStatus = (id: string, status: ReviewStatus) => call("/__review", { id, status });
// char-limit-counter: API giữ tối đa 1000 ký tự; hiện bộ đếm từ 75% (ngưỡng GOV.UK), vượt thì báo, không cắt âm thầm
const NOTE_MAX = 1000;
const NOTE_WARN = 750;

/** Góp ý còn mở của một mục, hiện ngay trên trang để người duyệt thấy mục đang chờ sửa gì. */
export function OpenFeedback({ id }: { id: string }) {
  const open = openFeedbackFor(id);
  if (!open.length) return null;
  return (
    <section className="fb-open" aria-label="Góp ý đang chờ sửa">
      <b><span aria-hidden="true">✎</span> Đang chờ Claude sửa theo {open.length} góp ý</b>
      <ul>{open.map((f) => <li key={f.at}><span className="fb-part">{f.part}</span>{[f.reasons.join(", "), f.note].filter(Boolean).join(": ")}</li>)}</ul>
    </section>
  );
}

export function ReviewBar({ item, name, kind, hint, done, total, onNext, onGo }: {
  item: Item; name: string; kind: Kind; hint?: string;
  done: number; total: number;
  onNext?: () => void;           // sang mục chưa quyết kế tiếp
  onGo: (id: string) => void;    // quay về một mục (khi hoàn tác)
}) {
  const [status, setLocal] = useState<ReviewStatus>(item.status);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [last, setLast] = useState<Last | null>(null);
  const [sheet, setSheet] = useState(false);
  const [reasons, setReasons] = useState<string[]>([]);
  const [part, setPart] = useState(PARTS[kind][0]);
  const [note, setNote] = useState("");
  const [pending, setPending] = useState<"" | ReviewStatus | "undo">("");   // busy-submit: nút nào đang ghi
  const [showMsg, setShowMsg] = useState(false);                          // success-fades-error-stays
  const [confirmDrop, setConfirmDrop] = useState(false);                  // unsaved-changes-guard
  const retry = useRef<() => void>(() => {});
  const fixBtn = useRef<HTMLButtonElement>(null);
  const firstChip = useRef<HTMLButtonElement>(null);
  const noteRef = useRef<HTMLTextAreaElement>(null);
  const stayBtn = useRef<HTMLButtonElement>(null);

  // Đổi mục: cập nhật trạng thái, đóng bảng, xoá lựa chọn dở
  useEffect(() => { setLocal(item.status); setErr(""); setSheet(false); setConfirmDrop(false); setReasons([]); setNote(""); setPart(PARTS[kind][0]); }, [item.id, item.status, kind]);
  useEffect(() => { if (sheet) firstChip.current?.focus({ preventScroll: true }); }, [sheet]);
  useEffect(() => { if (confirmDrop) stayBtn.current?.focus({ preventScroll: true }); }, [confirmDrop]);
  // Báo thành công tự tắt sau 8 giây (vẫn hoàn tác được bằng phím U); báo lỗi ở lại tới khi xử lý
  useEffect(() => { if (!showMsg) return; const t = setTimeout(() => setShowMsg(false), 8000); return () => clearTimeout(t); }, [showMsg, last]);

  const fail = (e: unknown, again: () => void) => { retry.current = again; setErr(e instanceof TypeError ? "Không gọi được API duyệt. Nút duyệt chỉ chạy với npm run dev." : `Không ghi được: ${(e as Error).message}`); };
  const after = (next: ReviewStatus, feedbackAt?: string) => {
    setLast({ id: item.id, name, status: next, prev: status, feedbackAt });
    setLocal(next); setShowMsg(true);
    if (onNext && next !== "draft") setTimeout(onNext, 250);
  };

  const decide = async (next: "approved" | "rejected" | "draft") => {
    if (busy) return;
    setBusy(true); setPending(next); setErr("");
    try { await setStatus(item.id, next); after(next); } catch (e) { fail(e, () => decide(next)); }
    setBusy(false); setPending("");
  };

  const over = note.length > NOTE_MAX;
  const canSend = (reasons.length > 0 || note.trim().length > 0) && !over;
  const why = over ? `Góp ý dài quá ${NOTE_MAX} ký tự, rút ngắn để gửi` : "Chọn ít nhất một lý do hoặc gõ góp ý để gửi";
  const dirty = reasons.length > 0 || note.trim().length > 0;
  useEffect(() => { if (!dirty) setConfirmDrop(false); }, [dirty]);   // đã xoá hết thì không cần hỏi nữa
  const sendFix = async () => {
    if (busy) return;
    // Nút đang khoá: không gửi, đưa con trỏ tới chỗ cần làm (submit-after-required, phương án 1A)
    if (!canSend) { (over ? noteRef.current : firstChip.current)?.focus({ preventScroll: true }); return; }
    setBusy(true); setPending("changes"); setErr("");
    const at = new Date().toISOString();
    try {
      await call("/__feedback", { op: "add", entry: { id: item.id, kind, part, reasons, note: note.trim(), at } });
      await setStatus(item.id, "changes");
      setSheet(false); setReasons([]); setNote("");
      after("changes", at);
    } catch (e) { fail(e, sendFix); }
    setBusy(false); setPending("");
  };

  const undo = async () => {
    if (!last || busy) return;
    setBusy(true); setPending("undo"); setErr("");
    try {
      if (last.feedbackAt) await call("/__feedback", { op: "remove", at: last.feedbackAt });
      await setStatus(last.id, last.prev);
      onGo(last.id); setLast(null);
    } catch (e) { retry.current = undo; setErr(`Không hoàn tác được: ${(e as Error).message}`); }
    setBusy(false); setPending("");
  };

  const closeSheet = (force = false) => {
    if (dirty && !force) { setConfirmDrop(true); return; }   // đang viết dở thì hỏi trước khi bỏ
    setSheet(false); setConfirmDrop(false); setReasons([]); setNote("");
    fixBtn.current?.focus({ preventScroll: true });
  };

  useEffect(() => {
    const k = (ev: KeyboardEvent) => {
      if (ev.metaKey || ev.ctrlKey || ev.altKey || ev.repeat) return;
      const t = ev.target as HTMLElement;
      if (ev.key === "Escape" && confirmDrop) { ev.preventDefault(); setConfirmDrop(false); return; }
      if (ev.key === "Escape" && sheet) { ev.preventDefault(); closeSheet(); return; }
      if (t.closest(".stage, .rbar-sheet, input, textarea, select, [contenteditable]")) return;
      const key = ev.key.toLowerCase();
      if (key === "d") { ev.preventDefault(); decide("approved"); }
      if (key === "l") { ev.preventDefault(); decide("rejected"); }
      if (key === "s") { ev.preventDefault(); setSheet(true); }
      if (key === "u") { ev.preventDefault(); undo(); }
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  });

  const toggle = (r: string) => setReasons((xs) => (xs.includes(r) ? xs.filter((x) => x !== r) : [...xs, r]));
  const pct = total ? Math.round((done / total) * 100) : 0;

  return (
    <section className="rbar" aria-label={`Duyệt: ${name}`}>
      {sheet && (
        <div className="rbar-sheet" role="dialog" aria-modal="false" aria-labelledby="fix-title">
          <div className="sheet-head">
            <h2 id="fix-title">Cần sửa gì ở “{name}”?</h2>
            <button className="sheet-x" onClick={() => closeSheet()} aria-label="Đóng bảng góp ý" title="Đóng (Esc)">✕</button>
          </div>
          <div className="sheet-row">
            <span className="sheet-lab" id="fix-reasons">Lý do <small>chọn nhiều được</small></span>
            <div className="chips" role="group" aria-labelledby="fix-reasons">
              {REASONS[kind].map((r, n) => (
                <button key={r} ref={n === 0 ? firstChip : undefined} className="chip" aria-pressed={reasons.includes(r)} onClick={() => toggle(r)}>
                  {reasons.includes(r) && <span aria-hidden="true">✓ </span>}{r}
                </button>
              ))}
            </div>
          </div>
          <div className="sheet-row">
            <span className="sheet-lab" id="fix-part">Phần nào</span>
            <div className="chips" role="radiogroup" aria-labelledby="fix-part">
              {PARTS[kind].map((p) => (
                <button key={p} role="radio" aria-checked={part === p} className="chip part" onClick={() => setPart(p)}>{p}</button>
              ))}
            </div>
          </div>
          <div className="sheet-row">
            <label className="sheet-lab" htmlFor="fix-note">Nói thêm <small>không bắt buộc</small></label>
            <textarea id="fix-note" ref={noteRef} value={note} onChange={(ev) => setNote(ev.target.value)} rows={2}
              aria-invalid={over || undefined} aria-describedby={note.length >= NOTE_WARN ? "fix-count" : undefined}
              placeholder="VD: dòng gợi ý chữ nhỏ quá, nhìn không ra là nó thay chỗ nút"
              onKeyDown={(ev) => { if (ev.key === "Enter" && (ev.metaKey || ev.ctrlKey)) { ev.preventDefault(); sendFix(); } }} />
            {note.length >= NOTE_WARN && (
              <small id="fix-count" className={`sheet-count ${over ? "bad" : ""}`} aria-live="polite">
                {over ? `Dài quá ${note.length - NOTE_MAX} ký tự, rút ngắn để gửi` : `Còn ${NOTE_MAX - note.length} ký tự`}
              </small>
            )}
          </div>
          <div className="sheet-foot">
            {/* submit-after-required (1A): nút luôn ở chỗ cũ, khoá khi chưa đủ; rê chuột hoặc focus thì bong bóng nói thiếu gì */}
            <span className="tip-wrap">
              <button className="rbar-btn fix" aria-disabled={!canSend || undefined} aria-describedby={!canSend ? "fix-why" : undefined}
                disabled={busy} onClick={sendFix}>
                <span aria-hidden="true">✎</span> {pending === "changes" ? "Đang ghi…" : "Gửi góp ý"} <kbd>⌘↵</kbd>
              </button>
              {!canSend && <span className="tip" role="tooltip" id="fix-why">{why}</span>}
            </span>
            <button className="rbar-reset" onClick={() => closeSheet()}>Huỷ</button>
          </div>
          {confirmDrop && (
            <div className="sheet-confirm" role="alertdialog" aria-labelledby="drop-t" aria-describedby="drop-d">
              <p><b id="drop-t">Bỏ góp ý đang viết?</b> <span id="drop-d">Lý do đã chọn và chữ đã gõ sẽ mất.</span></p>
              <button ref={stayBtn} className="rbar-btn" onClick={() => setConfirmDrop(false)}>Ở lại viết tiếp</button>
              <button className="rbar-btn reject" onClick={() => closeSheet(true)}>Bỏ góp ý</button>
            </div>
          )}
        </div>
      )}

      {/* success-fades-error-stays: báo xong tự tắt sau 8 giây (phím U vẫn hoàn tác), báo lỗi ở lại kèm Thử lại */}
      {err ? (
        <p className="rbar-msg bad" role="alert">
          {err} <button onClick={() => retry.current()} disabled={busy}>{busy ? "Đang thử…" : "Thử lại"}</button>
          <button onClick={() => setErr("")} disabled={busy}>Đóng</button>
        </p>
      ) : last && showMsg ? (
        <p className="rbar-msg" role="status">
          {VERB[last.status]} “{last.name}”.{last.id !== item.id && " Đã sang mục kế tiếp."}{" "}
          <button onClick={undo} disabled={busy}>{pending === "undo" ? "Đang hoàn tác…" : <>Hoàn tác <kbd>U</kbd></>}</button>
        </p>
      ) : null}
      <div className="rbar-row">
        <div className={`rbar-state ${status}`}>
          <span className="rbar-glyph" aria-hidden="true">{GLYPH[status]}</span>
          <span><b>{STATUS_LABEL[status]}</b>{hint && <small>{hint}</small>}</span>
        </div>
        <div className="rbar-actions">
          <button className="rbar-btn reject" disabled={busy} aria-pressed={status === "rejected"} onClick={() => decide("rejected")}>
            <span aria-hidden="true">✕</span> {pending === "rejected" ? "Đang ghi…" : "Loại"} <kbd>L</kbd>
          </button>
          <button ref={fixBtn} className="rbar-btn fix" disabled={busy} aria-pressed={status === "changes"} aria-expanded={sheet} onClick={() => (sheet ? closeSheet() : setSheet(true))}>
            <span aria-hidden="true">✎</span> Cần sửa <kbd>S</kbd>
          </button>
          <button className="rbar-btn approve" disabled={busy} aria-pressed={status === "approved"} onClick={() => decide("approved")}>
            <span aria-hidden="true">✓</span> {pending === "approved" ? "Đang ghi…" : "Duyệt"} <kbd>D</kbd>
          </button>
          {status !== "draft" && <button className="rbar-reset" disabled={busy} onClick={() => decide("draft")}>{pending === "draft" ? "Đang ghi…" : "Đưa về chờ duyệt"}</button>}
        </div>
        <div className="rbar-progress">
          <span><b>{done}</b> / {total} đã quyết</span>
          <span className="rbar-meter" aria-hidden="true"><i style={{ width: `${pct}%` }} /></span>
          {onNext && done < total && <button className="linkish" onClick={onNext}>Mục chưa quyết kế tiếp<span aria-hidden="true"> →</span></button>}
        </div>
      </div>
    </section>
  );
}
