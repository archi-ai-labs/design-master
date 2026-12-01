import { useEffect, useRef, useState } from "react";
import { animate } from "motion/react";
import { ease } from "../tokens";
import { k, useReduced } from "./_kit";

/**
 * Chu kỳ trôi của mỗi đốm: 9–15s, cố ý KHÁC NHAU để không lộ nhịp lặp.
 * Đây là tốc độ vòng lặp nền, không phải transition UI nên không lấy từ dur.*.
 */
const AMBIENT_S = 9;

const blobs = [
  { left: -60, top: -80, color: "var(--k-accent)", dx: 60, dy: 30 },
  { left: 170, top: -40, color: "var(--k-ok)", dx: -50, dy: 40 },
  { left: 60, top: 90, color: "var(--k-danger)", dx: 40, dy: -30 },
];

const hero = { position: "absolute", inset: 0, overflow: "hidden", background: "var(--k-bg)" } as const;
// radial-gradient tự mềm mép → KHÔNG cần filter: blur (blur trên vùng lớn rất đắt, nhất là mobile)
const blobStyle = (b: (typeof blobs)[number]) =>
  ({
    position: "absolute",
    left: b.left,
    top: b.top,
    width: 260,
    height: 260,
    borderRadius: "50%",
    opacity: 0.35,
    background: `radial-gradient(circle, ${b.color} 0%, transparent 65%)`,
    pointerEvents: "none",
  }) as const;
const content = { position: "relative", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8, textAlign: "center" } as const;

function Content() {
  return (
    <div style={content}>
      <strong style={{ fontSize: 20 }}>Xây sản phẩm nhanh hơn</strong>
      <p className={k.muted}>Một nền tảng cho cả đội thiết kế và kỹ sư.</p>
      <button className={k.btn}>Dùng thử miễn phí</button>
    </div>
  );
}

export function Plain() {
  return (
    <div style={hero}>
      {blobs.map((b, i) => (
        <div key={i} aria-hidden style={blobStyle(b)} />
      ))}
      <Content />
    </div>
  );
}

export function Animated() {
  const reduce = useReduced();
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  const ctrls = useRef<ReturnType<typeof animate>[]>([]);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduce) return; // Reduced motion: nền tĩnh như bản thuần
    const cs = blobs.flatMap((b, i) => {
      const el = refs.current[i];
      if (!el) return [];
      // Chỉ x/y/scale (transform). repeatType mirror: đi rồi về, không có cú "nhảy" về đầu vòng.
      // motion-lint-allow duration-too-long: vòng lặp nền 9–15s, chậm để gần như không nhận ra
      return [animate(el, { x: [0, b.dx], y: [0, b.dy], scale: [1, 1.15] }, { duration: AMBIENT_S + i * 3, ease: ease.standard, repeat: Infinity, repeatType: "mirror" })];
    });
    ctrls.current = cs;
    return () => cs.forEach((c) => c.stop()); // Replay remount → dọn vòng lặp cũ
  }, [reduce]);

  useEffect(() => {
    ctrls.current.forEach((c) => (paused ? c.pause() : c.play()));
  }, [paused]);

  return (
    <div style={hero}>
      {blobs.map((b, i) => (
        <div
          key={i}
          aria-hidden
          ref={(el) => {
            refs.current[i] = el;
          }}
          style={blobStyle(b)}
        />
      ))}
      <Content />
      {!reduce && (
        // WCAG 2.2.2: chuyển động tự chạy >5s, song song nội dung → phải có cách dừng
        <button
          className={k.btnGhost}
          style={{ position: "absolute", right: 10, bottom: 10, padding: "5px 9px", fontSize: 11 }}
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          aria-label={paused ? "Chạy nền động" : "Tạm dừng nền động"}
        >
          {paused ? "▶" : "⏸"}
        </button>
      )}
    </div>
  );
}
