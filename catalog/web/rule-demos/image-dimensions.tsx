import { useEffect, useState, type ReactNode } from "react";
import { k } from "../demos/_kit";

/** Ảnh bìa minh hoạ (SVG trừu tượng, 640×200). */
const COVER = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="200" viewBox="0 0 640 200"><rect width="640" height="200" fill="#dfe7fb"/><circle cx="530" cy="62" r="30" fill="#f6c35b"/><path d="M0 170 L150 92 L290 160 L420 100 L640 180 V200 H0Z" fill="#7d97e0"/></svg>',
)}`;
const W = 640, H = 200;
const LOAD_MS = 1200; // mô phỏng ảnh về chậm hơn chữ

/** Mô phỏng mạng: ảnh "về" sau LOAD_MS; bấm Tải lại thì chạy lại. */
function useCoverLoaded() {
  const [round, setRound] = useState(0);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    setLoaded(false);
    const t = setTimeout(() => setLoaded(true), LOAD_MS);
    return () => clearTimeout(t);
  }, [round]);
  return { loaded, reload: () => setRound((r) => r + 1) };
}

function Post({ cover, onReload }: { cover: ReactNode; onReload: () => void }) {
  return (
    <div style={{ padding: 12 }}>
      <article className={k.card} style={{ display: "grid", gap: 8, padding: 12 }}>
        <h2 style={{ margin: 0, fontSize: 14 }}>Ra mắt khoá IELTS cấp tốc</h2>
        {cover}
        <p style={{ margin: 0, fontSize: 13, color: "var(--k-muted)" }}>Khai giảng 05/12, tối thứ 3, 5, 7 ở Cầu Giấy.</p>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
          <button type="button" className={k.btnGhost} style={{ padding: "7px 10px", fontSize: 12 }} onClick={onReload}>↻ Tải lại ảnh</button>
          <button type="button" className={k.btn} style={{ padding: "7px 12px", fontSize: 13 }}>Duyệt bài</button>
        </div>
      </article>
    </div>
  );
}

const ALT = "Ảnh bìa khoá IELTS cấp tốc";

/** Sai: <img> không có width/height. Trước khi ảnh về, nó cao 0 px; ảnh về thì đẩy chữ và nút xuống. */
export function Wrong() {
  const { loaded, reload } = useCoverLoaded();
  return (
    <Post onReload={reload} cover={loaded && <img src={COVER} alt={ALT} style={{ width: "100%", height: "auto", display: "block", borderRadius: 6 }} />} />
  );
}

/** Đúng: width/height khai sẵn + khung aspect-ratio nền xám; ảnh về lấp vào khung, không gì dịch chuyển. */
export function Right() {
  const { loaded, reload } = useCoverLoaded();
  return (
    <Post onReload={reload} cover={
      <div style={{ aspectRatio: `${W} / ${H}`, background: "var(--k-soft)", borderRadius: 6, overflow: "hidden" }}>
        {loaded && <img src={COVER} alt={ALT} width={W} height={H} style={{ width: "100%", height: "auto", display: "block" }} />}
      </div>
    } />
  );
}
