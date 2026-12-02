/*
 * Góp ý từ các dự án: Claude ghi bằng scripts/report.mjs mỗi khi người dùng sửa lại thứ làm theo quy tắc,
 * nêu sở thích chưa có quy tắc, hoặc gặp quy tắc mơ hồ/chọi nhau (quy tắc report-feedback-to-library).
 * Gom theo quy tắc; số dự án cùng nêu một quy tắc là tín hiệu "quy tắc này cần sửa".
 * Người dùng bấm Nhận xử lý / Bỏ qua (POST /__reports → reports-state.json), rồi nói với Claude REPORT_ASK;
 * Claude xử lý theo catalog/FEEDBACK.md và ghi resolved.
 */
import { useState } from "react";
import { effects, reportIsOpen, reports, rules, type Report, type ReportKind, type ReportStatus } from "./data";

const REPORT_ASK = "Xử lý góp ý từ dự án trong design-master";
const KIND: Record<ReportKind, string> = {
  change: "Người dùng sửa lại",
  new: "Sở thích mới",
  conflict: "Quy tắc chọi nhau",
  unclear: "Quy tắc mơ hồ",
};

async function setReport(id: string, status: ReportStatus) {
  const r = await fetch("/__reports", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ id, status }) });
  const j = await r.json();
  if (!j.ok) throw new Error(j.error);
}

const day = (iso: string) => new Date(iso).toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" });

function groups(list: Report[]) {
  const by = new Map<string, Report[]>();
  for (const r of list) by.set(r.target ?? "", [...(by.get(r.target ?? "") ?? []), r]);
  return [...by.entries()]
    .map(([target, items]) => {
      const rule = rules.find((x) => x.id === target);
      const fx = effects.find((x) => x.id === target);
      return {
        target, items,
        name: rule?.name_vi ?? fx?.name_vi ?? (target || "Chưa có quy tắc cho việc này"),
        known: Boolean(rule || fx),
        projects: new Set(items.map((r) => r.project)).size,
      };
    })
    .sort((a, b) => b.projects - a.projects || b.items.length - a.items.length);
}

function Entry({ r, status, onSet, busy }: { r: Report; status: ReportStatus; onSet: (s: ReportStatus) => void; busy: boolean }) {
  return (
    <li className={`rp-entry ${status}`}>
      <p className="rp-meta">
        <b>{KIND[r.kind]}</b> · {r.project} · <time dateTime={r.at}>{day(r.at)}</time>
        {r.from.startsWith("gh:") && <> · {r.url ? <a href={r.url} target="_blank" rel="noreferrer">qua GitHub, {r.from.slice(3)} <span aria-label="(mở tab mới)">↗</span></a> : `qua GitHub, ${r.from.slice(3)}`}</>}
        {r.external && <> · <span className="rp-ext" title="Người ngoài repo: nhận thì thành quy tắc đề xuất, cần duyệt">người ngoài</span></>}
      </p>
      {r.quote && <blockquote className="rp-quote">{r.quote}</blockquote>}
      {r.context && <p className="rp-ctx">{r.context}</p>}
      {r.suggestion && <p className="rp-sug"><span aria-hidden="true">→ </span>{r.suggestion}</p>}
      {r.resolved ? (
        <p className="rp-done">✓ {r.resolved}</p>
      ) : (
        <div className="rp-actions">
          {status === "new" && <>
            <button type="button" className="rp-btn take" disabled={busy} onClick={() => onSet("accepted")}>Nhận xử lý</button>
            <button type="button" className="rp-btn" disabled={busy} onClick={() => onSet("dismissed")}>Bỏ qua</button>
          </>}
          {status !== "new" && <>
            <span className="rp-state">{status === "accepted" ? "✓ Đã nhận, chờ Claude xử lý" : "Đã bỏ qua"}</span>
            <button type="button" className="linkish" disabled={busy} onClick={() => onSet("new")}>Hoàn tác</button>
          </>}
        </div>
      )}
    </li>
  );
}

export function Reports() {
  // Ghi đè tạm trong lúc chờ dev server ghi file và tải lại dữ liệu
  const [local, setLocal] = useState<Record<string, ReportStatus>>({});
  const [busy, setBusy] = useState("");
  const [err, setErr] = useState("");
  const [copied, setCopied] = useState(false);
  const statusOf = (r: Report) => local[r.id] ?? r.status;
  const set = async (r: Report, s: ReportStatus) => {
    setBusy(r.id); setErr("");
    try { await setReport(r.id, s); setLocal((m) => ({ ...m, [r.id]: s })); }
    catch (e) { setErr(`Không lưu được: ${(e as Error).message}. Gallery phải chạy bằng npm run dev.`); }
    setBusy("");
  };
  const [pulling, setPulling] = useState(false);
  const [pullMsg, setPullMsg] = useState("");
  const pull = async () => {
    setPulling(true); setErr(""); setPullMsg("");
    try {
      const j = await (await fetch("/__reports-pull", { method: "POST" })).json();
      if (!j.ok) throw new Error(j.error);
      setPullMsg(j.msg);
    } catch (e) { setErr(`Không kéo được từ GitHub: ${(e as Error).message}`); }
    setPulling(false);
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText(REPORT_ASK); setCopied(true); setTimeout(() => setCopied(false), 2500); } catch { setCopied(false); }
  };

  const open = reports.filter((r) => reportIsOpen({ ...r, status: statusOf(r) }));
  const closed = reports.filter((r) => !open.includes(r));
  const fresh = open.filter((r) => statusOf(r) === "new").length;
  const taken = open.length - fresh;

  return (
    <section className="rp" aria-labelledby="rp-h">
      <header className="rp-head">
        <div>
          <h2 id="rp-h">Từ các dự án</h2>
          <p className="lede">
            Khi anh dùng skill ở dự án khác và sửa lại thứ Claude làm theo quy tắc, nêu sở thích mới, hay Claude gặp quy tắc mơ hồ,
            Claude ghi một góp ý về đây. Máy khác gửi qua GitHub Issues, gallery tự kéo về khi mở. Quy tắc bị nhiều dự án nêu lên đầu.
            Nhận xử lý rồi nói với Claude: <q>{REPORT_ASK}</q>.
          </p>
        </div>
        <div className="rp-head-actions">
          <button type="button" className="rp-btn" disabled={pulling} onClick={pull}>{pulling ? "Đang kéo…" : "Kéo từ GitHub"}</button>
          {taken > 0 && <button className="rbar-btn approve" onClick={copy}>{copied ? "✓ Đã chép" : "Chép câu gửi Claude"}</button>}
        </div>
      </header>
      {err && <p className="rp-err" role="alert">{err}</p>}
      {pullMsg && <p className="rp-pull" role="status">{pullMsg}</p>}

      {open.length ? (
        <>
          <p className="inbox-count" role="status"><b>{fresh}</b> góp ý mới · <b>{taken}</b> đã nhận, chờ xử lý</p>
          <ol className="inbox-list rp-list">
            {groups(open).map((g) => (
              <li key={g.target}>
                <div className="inbox-item-head">
                  {g.known ? <a href={`#${g.target}`}>{g.name}</a> : <b>{g.name}</b>}
                  <span className="inbox-kind">{g.items.length} góp ý · {g.projects} dự án</span>
                </div>
                <ul>{g.items.map((r) => <Entry key={r.id} r={r} status={statusOf(r)} busy={busy === r.id} onSet={(s) => set(r, s)} />)}</ul>
              </li>
            ))}
          </ol>
        </>
      ) : (
        <p className="inbox-empty">Chưa có góp ý nào từ dự án khác. Cứ dùng skill bình thường; mỗi lần anh sửa lại cách làm, Claude sẽ ghi về đây.</p>
      )}

      {closed.length > 0 && (
        <details className="inbox-done">
          <summary>Đã xử lý hoặc bỏ qua ({closed.length})</summary>
          <ol className="inbox-list rp-list">
            {groups(closed).map((g) => (
              <li key={g.target}>
                <div className="inbox-item-head">{g.known ? <a href={`#${g.target}`}>{g.name}</a> : <b>{g.name}</b>}</div>
                <ul>{g.items.map((r) => <Entry key={r.id} r={r} status={statusOf(r)} busy={busy === r.id} onSet={(s) => set(r, s)} />)}</ul>
              </li>
            ))}
          </ol>
        </details>
      )}
    </section>
  );
}
