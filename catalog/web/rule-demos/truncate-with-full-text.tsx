import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactElement } from "react";

const ROWS = [
  { id: "1", name: "Black Friday 2026 – ưu đãi học phí nhóm Hà Nội", ch: { mark: "f", color: "#1877f2", label: "Facebook" } },
  { id: "2", name: "Black Friday 2026 – ưu đãi học phí nhóm TP.HCM", ch: { mark: "f", color: "#1877f2", label: "Facebook" } },
  { id: "3", name: "Ra mắt khoá Canva nâng cao cho giáo viên tiểu học, đợt 2 tháng 12/2026 tại ba cơ sở", ch: { mark: "Z", color: "#0068ff", label: "Zalo" } },
];

const table = { width: "100%", borderCollapse: "collapse", fontSize: 13, background: "var(--k-bg)" } as const;
const th = { textAlign: "left", fontSize: 12, color: "var(--k-muted)", fontWeight: 600, padding: "8px 10px", borderBottom: "1px solid var(--k-line)" } as const;
const td = { padding: "8px 10px", borderBottom: "1px solid var(--k-line)", verticalAlign: "top" } as const;
const link = { color: "var(--k-fg)", textDecoration: "none", fontWeight: 500 } as const;

function Channel({ ch }: { ch: (typeof ROWS)[number]["ch"] }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 6, whiteSpace: "nowrap" }}>
      <span aria-hidden="true" style={{ width: 18, height: 18, borderRadius: 5, background: ch.color, color: "#fff", display: "inline-grid", placeItems: "center", fontSize: 11, fontWeight: 700 }}>{ch.mark}</span>
      {ch.label}
    </span>
  );
}

function Table({ Name }: { Name: (p: { row: (typeof ROWS)[number] }) => ReactElement }) {
  return (
    <div style={{ padding: 12 }}>
      <table style={table}>
        <thead><tr><th style={{ ...th, width: "68%" }}>Chiến dịch</th><th style={th}>Kênh</th></tr></thead>
        <tbody>
          {ROWS.map((r) => (
            <tr key={r.id}><td style={td}><Name row={r} /></td><td style={td}><Channel ch={r.ch} /></td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Sai: một dòng, cắt bằng …, chữ đầy đủ chỉ nằm trong title: bàn phím và màn cảm ứng không xem được, hai dòng đầu trông như nhau. */
export function Wrong() {
  return (
    <Table Name={({ row }) => (
      <a href={`#chien-dich-${row.id}`} data-name={row.id} title={row.name} onClick={(e) => e.preventDefault()}
        style={{ ...link, display: "block", maxWidth: 196, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
        {row.name}
      </a>
    )} />
  );
}

const clamp2: CSSProperties = { display: "-webkit-box", WebkitBoxOrient: "vertical", WebkitLineClamp: 2, overflow: "hidden" };

/** Tên xuống tối đa 2 dòng; nếu vẫn bị cắt thì rê chuột hoặc focus hiện chữ đầy đủ (rê vào được, Esc đóng). */
function ClampedName({ row }: { row: (typeof ROWS)[number] }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [cut, setCut] = useState(false);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useLayoutEffect(() => {
    const el = ref.current;
    if (el) setCut(el.scrollHeight > el.clientHeight + 1);
  }, []);

  const open = cut && (hover || focus) && !dismissed;
  // WCAG 1.4.13: Esc đóng được cả khi đang rê chuột (không chỉ khi link có focus)
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setDismissed(true); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div style={{ position: "relative" }}
      onMouseEnter={() => { setHover(true); setDismissed(false); }} onMouseLeave={() => setHover(false)}>
      <a ref={ref} href={`#chien-dich-${row.id}`} data-name={row.id} onClick={(e) => e.preventDefault()}
        onFocus={() => { setFocus(true); setDismissed(false); }} onBlur={() => setFocus(false)}
        style={{ ...link, ...clamp2 }}>
        {row.name}
      </a>
      {open && (
        // Chữ đầy đủ đã nằm trong link (cắt bằng CSS), nên ô này chỉ để nhìn.
        // Lớp ngoài có padding-bottom làm cầu nối: rê chuột từ tên lên ô không đi qua khoảng trống nào.
        <div aria-hidden="true" style={{ position: "absolute", left: -4, right: -60, bottom: "100%", paddingBottom: 6, zIndex: 3 }}>
          <div style={{ background: "var(--k-fg)", color: "#fff", fontSize: 12, lineHeight: 1.4, padding: "7px 9px", borderRadius: 8, boxShadow: "0 6px 18px rgb(16 24 40 / .25)" }}>
            {row.name}
          </div>
        </div>
      )}
    </div>
  );
}

/** Đúng: xuống 2 dòng để phần khác nhau (Hà Nội / TP.HCM) luôn thấy; tên quá 2 dòng mở được bằng chuột và bàn phím. */
export function Right() {
  return <Table Name={ClampedName} />;
}
