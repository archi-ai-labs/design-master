import { useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from "react";

const N = 500;
const ROW = 36; // chiều cao cố định mỗi dòng (px)
const OVERSCAN = 3;

const FAMILY = ["Nguyễn", "Trần", "Lê", "Phạm", "Hoàng", "Vũ", "Đặng", "Bùi"];
const GIVEN = ["Thị Lan", "Minh Châu", "Văn An", "Thu Hà", "Quốc Bảo", "Ngọc Mai", "Đức Huy", "Phương Thảo", "Gia Hân"];
const money = new Intl.NumberFormat("vi-VN");
const ROWS = Array.from({ length: N }, (_, i) => ({
  code: `#${10001 + i}`,
  name: `${FAMILY[i % FAMILY.length]} ${GIVEN[(i * 7) % GIVEN.length]}`,
  amount: `${money.format(((i * 37) % 40 + 5) * 100000)} ₫`,
}));

const rowStyle = { height: ROW, boxSizing: "border-box", display: "flex", alignItems: "center", gap: 8, padding: "0 12px", borderBottom: "1px solid var(--k-line)", fontSize: 13 } as const;

function Cells({ r }: { r: (typeof ROWS)[number] }) {
  return (
    <>
      <span style={{ color: "var(--k-muted)", fontVariantNumeric: "tabular-nums", width: 52 }}>{r.code}</span>
      <span style={{ flex: 1, minWidth: 0 }}>{r.name}</span>
      <span style={{ fontVariantNumeric: "tabular-nums" }}>{r.amount}</span>
    </>
  );
}

/** Đếm số dòng đang thật sự có trong DOM (đo, không đoán), cập nhật khi cuộn. */
function useDomRowCount(scroller: RefObject<HTMLDivElement | null>) {
  const [count, setCount] = useState(0);
  useLayoutEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const measure = () => setCount(el.querySelectorAll("[data-row]").length);
    measure();
    const mo = new MutationObserver(measure);
    mo.observe(el, { childList: true, subtree: true });
    return () => mo.disconnect();
  }, [scroller]);
  return count;
}

function Frame({ scroller, onScroll, children }: { scroller: RefObject<HTMLDivElement | null>; onScroll?: () => void; children: ReactNode }) {
  const count = useDomRowCount(scroller);
  return (
    <div style={{ display: "grid", gridTemplateRows: "auto 1fr", height: "100%", background: "var(--k-bg)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 12px", borderBottom: "1px solid var(--k-line)" }}>
        <h2 style={{ margin: 0, fontSize: 14 }}>Lịch sử thanh toán</h2>
        <span aria-hidden="true" style={{ fontSize: 12, fontVariantNumeric: "tabular-nums", padding: "2px 8px", borderRadius: 999, background: count > 50 ? "var(--k-warn-soft)" : "var(--k-soft)", color: count > 50 ? "var(--k-warn)" : "var(--k-fg)", fontWeight: 600 }}>
          Dòng trong DOM: {count}/{N}
        </span>
      </div>
      <div ref={scroller} className="list-scroller" onScroll={onScroll} style={{ overflowY: "auto", minHeight: 0, position: "relative" }}>
        {children}
      </div>
    </div>
  );
}

/** Sai: dựng đủ 500 dòng ngay khi mở. */
export function Wrong() {
  const scroller = useRef<HTMLDivElement>(null);
  return (
    <Frame scroller={scroller}>
      <ul aria-label="Lịch sử thanh toán" style={{ listStyle: "none", margin: 0, padding: 0 }}>
        {ROWS.map((r) => <li key={r.code} data-row="" style={rowStyle}><Cells r={r} /></li>)}
      </ul>
    </Frame>
  );
}

/** Đúng: chỉ dựng dòng trong khung nhìn + OVERSCAN dòng dư; khối chứa giữ tổng chiều cao thật; aria-setsize/posinset báo vị trí. */
export function Right() {
  const scroller = useRef<HTMLDivElement>(null);
  const [top, setTop] = useState(0);
  const [height, setHeight] = useState(240);
  useLayoutEffect(() => { if (scroller.current) setHeight(scroller.current.clientHeight); }, []);

  const first = Math.max(0, Math.floor(top / ROW) - OVERSCAN);
  const last = Math.min(N, Math.ceil((top + height) / ROW) + OVERSCAN);

  return (
    <Frame scroller={scroller} onScroll={() => setTop(scroller.current?.scrollTop ?? 0)}>
      <div role="list" aria-label="Lịch sử thanh toán" style={{ height: N * ROW, position: "relative" }}>
        {ROWS.slice(first, last).map((r, j) => {
          const i = first + j;
          return (
            <div key={r.code} role="listitem" aria-setsize={N} aria-posinset={i + 1} data-row=""
              style={{ ...rowStyle, position: "absolute", left: 0, right: 0, top: 0, transform: `translateY(${i * ROW}px)` }}>
              <Cells r={r} />
            </div>
          );
        })}
      </div>
    </Frame>
  );
}
