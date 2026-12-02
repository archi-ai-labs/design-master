/*
 * Hộp góp ý: gom mọi góp ý "Cần sửa" (catalog/web/feedback.json) theo từng mục.
 * Người dùng nói với Claude "sửa theo góp ý" → Claude làm theo catalog/FEEDBACK.md,
 * ghi `resolved` cho từng góp ý và đưa mục về "Chờ duyệt" để người dùng xem lại.
 */
import { useState } from "react";
import { effects, feedback, rules, type FeedbackEntry } from "./data";
import { Reports } from "./Reports";

const ASK = "Sửa theo góp ý trong design-master";

function when(iso: string) {
  const d = new Date(iso);
  const exact = `${d.toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" })} ${d.toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit", hour12: false })}`;
  const min = Math.round((Date.now() - d.getTime()) / 60000);
  const rel = min < 1 ? "vừa xong" : min < 60 ? `${min} phút trước` : min < 1440 ? `${Math.round(min / 60)} giờ trước` : min < 7 * 1440 ? `${Math.round(min / 1440)} ngày trước` : exact;
  return <time dateTime={iso} title={exact}>{rel}</time>;
}

function group(entries: FeedbackEntry[]) {
  const by = new Map<string, FeedbackEntry[]>();
  for (const f of entries) by.set(f.id, [...(by.get(f.id) ?? []), f]);
  return [...by.entries()].map(([id, list]) => {
    const r = rules.find((x) => x.id === id);
    const e = effects.find((x) => x.id === id);
    return { id, list, name: r?.name_vi ?? e?.name_vi ?? id, kind: r ? "Quy tắc" : "Hiệu ứng", status: r?.status ?? e?.status };
  });
}

export function Inbox({ go }: { go: () => void }) {
  const [copied, setCopied] = useState(false);
  const open = group(feedback.filter((f) => !f.resolved));
  const done = group(feedback.filter((f) => f.resolved));
  const openCount = feedback.filter((f) => !f.resolved).length;

  const copy = async () => {
    try { await navigator.clipboard.writeText(ASK); setCopied(true); setTimeout(() => setCopied(false), 2500); } catch { setCopied(false); }
  };

  return (
    <div className="inbox-page">
      <header className="inbox-head">
        <div>
          <h1>Hộp góp ý</h1>
          <p className="lede">
            Mục nào anh bấm <b>✎ Cần sửa</b> (phím S) sẽ nằm ở đây. Khi muốn sửa, nói với Claude:{" "}
            <q>{ASK}</q>. Claude sửa từng mục rồi đưa về <b>Chờ duyệt</b> để anh xem lại.
          </p>
        </div>
        <button className="rbar-btn approve" onClick={copy}>{copied ? "✓ Đã chép" : "Chép câu gửi Claude"}</button>
      </header>

      {open.length ? (
        <>
          <p className="inbox-count" role="status"><b>{open.length}</b> mục · <b>{openCount}</b> góp ý chờ sửa</p>
          <ol className="inbox-list">
            {open.map((g) => (
              <li key={g.id}>
                <div className="inbox-item-head">
                  <a href={`#${g.id}`}>{g.name}</a>
                  <span className="inbox-kind">{g.kind}</span>
                </div>
                <ul>
                  {g.list.map((f) => (
                    <li key={f.at}>
                      <span className="fb-part">{f.part}</span>
                      {f.reasons.map((r) => <span key={r} className="fb-reason">{r}</span>)}
                      {f.note && <p className="fb-note">{f.note}</p>}
                      <small>{when(f.at)}</small>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </>
      ) : (
        <div className="inbox-empty">
          <p><b>Chưa có góp ý nào chờ sửa.</b> Ở một trang bất kỳ trong Thư viện, bấm <b>✎ Cần sửa</b> (phím S) khi chưa ưng.</p>
          <p><button className="linkish" onClick={go}>Mở Thư viện<span aria-hidden="true"> →</span></button></p>
        </div>
      )}

      {done.length > 0 && (
        <details className="inbox-done">
          <summary>Đã sửa ({feedback.length - openCount} góp ý)</summary>
          <ol className="inbox-list">
            {done.map((g) => (
              <li key={g.id}>
                <div className="inbox-item-head"><a href={`#${g.id}`}>{g.name}</a><span className="inbox-kind">{g.kind}</span></div>
                <ul>{g.list.map((f) => <li key={f.at}><span className="fb-part">{f.part}</span><s>{[f.reasons.join(", "), f.note].filter(Boolean).join(": ")}</s><p className="fb-note">→ {f.resolved}</p></li>)}</ul>
              </li>
            ))}
          </ol>
        </details>
      )}

      <Reports />
    </div>
  );
}
