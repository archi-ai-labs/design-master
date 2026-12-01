import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { k } from "../demos/_kit";

const NB = " ";
const kbd = { fontFamily: "ui-monospace, monospace", fontSize: 12, padding: "0 4px", border: "1px solid var(--k-line)", borderRadius: 4, background: "var(--k-soft)" } as const;

/**
 * Thẻ hẹp có bề rộng vừa khít phần chữ tới hết con số (hoặc phím đầu), đo trên chính trình duyệt.
 * Nhờ vậy cả hai bản cùng bề rộng, và bản Sai chắc chắn đẩy đơn vị/phím sau xuống dòng.
 */
function NarrowCard({ title, measure, children }: { title: string; measure: ReactNode; children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [width, setWidth] = useState<number>();
  // offsetWidth: bề rộng bố cục, không bị transform của khung xem thu phóng
  useLayoutEffect(() => { if (ref.current) setWidth(ref.current.offsetWidth + 1); }, []);
  return (
    <div className={k.card} style={{ position: "relative", padding: "10px 12px", alignSelf: "start" }}>
      <span ref={ref} aria-hidden="true" style={{ position: "absolute", visibility: "hidden", whiteSpace: "nowrap", fontSize: 14 }}>{measure}</span>
      <p style={{ margin: "0 0 4px", fontSize: 13, fontWeight: 700 }}>{title}</p>
      <p style={{ margin: 0, fontSize: 14, lineHeight: 1.5, width }}>{children}</p>
    </div>
  );
}

function Cards({ keepTogether }: { keepTogether: boolean }) {
  const sp = keepTogether ? NB : " ";
  return (
    <div style={{ padding: 16, display: "flex", gap: 10, alignItems: "flex-start" }}>
      <NarrowCard title="Tải video lên" measure="Video tối đa 500">
        Video tối đa 500{sp}MB, dài tối đa 10{sp}phút.
      </NarrowCard>
      <NarrowCard title="Tìm nhanh" measure={<>Tìm nhanh bằng <kbd style={kbd}>Ctrl</kbd></>}>
        Tìm nhanh bằng{" "}
        {keepTogether ? (
          <span style={{ whiteSpace: "nowrap" }}><kbd style={kbd}>Ctrl</kbd>{NB}<kbd style={kbd}>K</kbd></span>
        ) : (
          <><kbd style={kbd}>Ctrl</kbd> <kbd style={kbd}>K</kbd></>
        )}{" "}
        ở mọi trang.
      </NarrowCard>
    </div>
  );
}

/** Sai: khoảng trắng thường — "500" / "MB" và "Ctrl" / "K" bị tách hai dòng. */
export function Wrong() {
  return <Cards keepTogether={false} />;
}

/** Đúng: &nbsp; giữa số và đơn vị, tổ hợp phím bọc nowrap — cụm luôn đi cùng nhau. */
export function Right() {
  return <Cards keepTogether />;
}
