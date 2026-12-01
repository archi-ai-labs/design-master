import { useCallback, useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";

/**
 * Mô phỏng mạng (không tải thật): mỗi ảnh cần SLOT ms nếu tải một mình; n ảnh tải cùng lúc thì chia băng thông,
 * cùng xong sau n × SLOT ms. Thuộc tính loading/fetchpriority trên <img> là code thật; phần "khi nào ảnh về" do mô phỏng.
 */
const SLOT = 350;

const svg = (bg: string, fg: string, w: number, h: number) =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="${bg}"/><path d="M0 ${h * 0.85} L${w * 0.3} ${h * 0.45} L${w * 0.55} ${h * 0.75} L${w * 0.75} ${h * 0.5} L${w} ${h * 0.8} V${h} H0Z" fill="${fg}"/></svg>`)}`;

const HERO = { id: "hero", src: svg("#dfe7fb", "#7d97e0", 640, 240), w: 640, h: 240 };
const OLDER = [
  { id: "p1", title: "Lịch khai giảng tháng 12", bg: "#fdeccd", fg: "#e0a04a" },
  { id: "p2", title: "5 mẹo luyện nghe IELTS mỗi ngày", bg: "#dcf1e4", fg: "#5bb07f" },
  { id: "p3", title: "Gặp gỡ giáo viên bản ngữ mới", bg: "#f1e1f5", fg: "#b071c2" },
  { id: "p4", title: "Học viên đạt 7.5 chia sẻ bí quyết", bg: "#e3eef7", fg: "#5b8fc0" },
  { id: "p5", title: "Ưu đãi học phí Black Friday", bg: "#f7e3e0", fg: "#c87a6e" },
].map((p) => ({ ...p, src: svg(p.bg, p.fg, 128, 80), w: 128, h: 80 }));
const TOTAL = 1 + OLDER.length;

/** Ảnh "về" sau `ms` kể từ lúc bắt đầu (start = true). */
function useArrive(start: boolean, ms: number, onLoad: () => void) {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    if (!start) return;
    const t = setTimeout(() => { setLoaded(true); onLoad(); }, ms);
    return () => clearTimeout(t);
  }, [start, ms, onLoad]);
  return loaded;
}

/** Mô phỏng loading="lazy": bắt đầu tải khi ảnh tới gần khung nhìn của vùng cuộn (đo lại mỗi lần cuộn). */
function useNearViewport(root: RefObject<HTMLDivElement | null>, enabled: boolean, scrollTick: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(!enabled);
  useLayoutEffect(() => {
    if (near || !ref.current || !root.current) return;
    const box = root.current.getBoundingClientRect();
    if (ref.current.getBoundingClientRect().top < box.bottom + 40) setNear(true);
  }, [root, near, scrollTick]);
  return { ref, near };
}

type Mode = "wrong" | "right";

function Page({ mode }: { mode: Mode }) {
  const scroller = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);
  const [scrollTick, setScrollTick] = useState(0);
  const onLoad = useCallback(() => setCount((c) => c + 1), []);
  // Sai: 6 ảnh cùng tải từ đầu → ảnh bìa cũng phải chờ 6 × SLOT. Đúng: ảnh bìa tải một mình → SLOT.
  const heroLoaded = useArrive(true, mode === "wrong" ? TOTAL * SLOT : SLOT, onLoad);

  return (
    <div style={{ display: "grid", gridTemplateRows: "auto 1fr", height: "100%" }}>
      <p aria-hidden="true" style={{ margin: 0, padding: "8px 12px", fontSize: 12, display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--k-line)", background: "var(--k-bg)" }}>
        <span>Ảnh bìa: <b style={{ color: heroLoaded ? "var(--k-ok)" : "var(--k-warn)" }}>{heroLoaded ? "đã hiện" : "đang chờ…"}</b></span>
        <span style={{ fontVariantNumeric: "tabular-nums" }}>Ảnh đã tải: {count}/{TOTAL}</span>
      </p>
      <div ref={scroller} className="page-scroller" onScroll={() => setScrollTick((t) => t + 1)} style={{ overflowY: "auto", padding: 12, minHeight: 0 }}>
        <article style={{ display: "grid", gap: 8 }}>
          <div style={{ aspectRatio: `${HERO.w} / ${HERO.h}`, background: "var(--k-line)", borderRadius: 8, overflow: "hidden" }}>
            {heroLoaded && (mode === "wrong"
              ? <img src={HERO.src} alt="Lớp IELTS cấp tốc trong giờ luyện nói" width={HERO.w} height={HERO.h} loading="lazy" style={{ width: "100%", height: "auto", display: "block" }} />
              : <img src={HERO.src} alt="Lớp IELTS cấp tốc trong giờ luyện nói" width={HERO.w} height={HERO.h} fetchPriority="high" style={{ width: "100%", height: "auto", display: "block" }} />)}
          </div>
          <h2 style={{ margin: 0, fontSize: 14 }}>Khoá IELTS cấp tốc mở lớp mới</h2>
          <h3 style={{ margin: "6px 0 0", fontSize: 12, color: "var(--k-muted)" }}>Bài cũ hơn</h3>
          <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 8 }}>
            {OLDER.map((p) => <Older key={p.id} post={p} mode={mode} root={scroller} scrollTick={scrollTick} onLoad={onLoad} />)}
          </ul>
        </article>
      </div>
    </div>
  );
}

function Older({ post, mode, root, scrollTick, onLoad }: { post: (typeof OLDER)[number]; mode: Mode; root: RefObject<HTMLDivElement | null>; scrollTick: number; onLoad: () => void }) {
  const { ref, near } = useNearViewport(root, mode === "right", scrollTick);
  // Sai: tải ngay cùng ảnh bìa (chia băng thông). Đúng: chỉ bắt đầu khi tới gần khung nhìn.
  const loaded = useArrive(near, mode === "wrong" ? TOTAL * SLOT : SLOT, onLoad);
  return (
    <li style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <div ref={ref} style={{ width: 64, height: 40, flex: "none", borderRadius: 6, overflow: "hidden", background: "var(--k-line)" }}>
        {loaded && <img src={post.src} alt="" width={post.w} height={post.h} loading={mode === "right" ? "lazy" : undefined} style={{ width: "100%", height: "auto", display: "block" }} />}
      </div>
      <span style={{ fontSize: 13 }}>{post.title}</span>
    </li>
  );
}

/** Sai: ảnh bìa đầu trang loading="lazy", ảnh bên dưới tải ngay → ảnh bìa hiện muộn. */
export function Wrong() {
  return <Page mode="wrong" />;
}

/** Đúng: ảnh bìa fetchpriority="high", không lazy; ảnh bên dưới loading="lazy", tải khi cuộn tới gần. */
export function Right() {
  return <Page mode="right" />;
}
