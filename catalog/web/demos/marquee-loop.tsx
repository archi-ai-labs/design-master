import { useEffect, useRef, useState } from "react";
import { animate } from "motion/react";
import { ease } from "../tokens";
import { Center, k, useReduced } from "./_kit";

const logos = ["Acme", "Globex", "Initech", "Umbrella", "Hooli", "Stark", "Wayne"];
/**
 * Một vòng (dịch hết 1 bản sao của dãy) mất 14s. Đây là TỐC ĐỘ của vòng lặp, không phải
 * thời lượng transition UI nên không lấy từ dur.*. Chậm ~40px/s để vẫn đọc được tên.
 */
const LOOP_S = 14;

const viewport = {
  width: "100%",
  overflow: "hidden",
  // Mờ 2 mép: logo không bị "cắt cụt" đột ngột ở rìa
  maskImage: "linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)",
} as const;
// gap của track = 0, khoảng cách cuối mỗi nhóm nằm trong paddingRight: track rộng đúng 2× nhóm → -50% khớp đúng 1 chu kỳ, không giật ở chỗ nối
const track = { display: "flex", width: "max-content" } as const;
const group = { display: "flex", gap: 8, paddingRight: 8 } as const;

function Logos({ hidden }: { hidden?: boolean }) {
  // Bản sao thứ 2 aria-hidden: screen reader chỉ đọc danh sách 1 lần
  return (
    <div style={group} aria-hidden={hidden || undefined}>
      {logos.map((l) => (
        <span key={l} className={k.chip}>{l}</span>
      ))}
    </div>
  );
}

export function Plain() {
  return (
    <Center>
      <p className={k.muted}>Được tin dùng bởi</p>
      <div style={viewport}>
        <div style={track}>
          <Logos />
          <Logos hidden />
        </div>
      </div>
    </Center>
  );
}

export function Animated() {
  const reduce = useReduced();
  const trackRef = useRef<HTMLDivElement>(null);
  const ctrl = useRef<ReturnType<typeof animate> | null>(null);
  const [paused, setPaused] = useState(false); // nút Tạm dừng (WCAG 2.2.2)
  const [hovered, setHovered] = useState(false); // hover/focus cũng dừng

  useEffect(() => {
    // Reduced motion: KHÔNG chạy, hiển thị tĩnh như bản thuần
    if (reduce || !trackRef.current) return;
    // Track gồm 2 bản sao giống hệt → dịch -50% rồi lặp lại là liền mạch, không thấy chỗ nối.
    // ease.linear: vòng lặp đều; easing vào/ra sẽ làm dãy khựng lại mỗi vòng.
    const c = animate(trackRef.current, { x: ["0%", "-50%"] }, { duration: LOOP_S, ease: ease.linear, repeat: Infinity });
    ctrl.current = c;
    return () => c.stop(); // Replay remount → dọn animation cũ
  }, [reduce]);

  useEffect(() => {
    if (paused || hovered) ctrl.current?.pause();
    else ctrl.current?.play();
  }, [paused, hovered]);

  return (
    <Center>
      <p className={k.muted}>Được tin dùng bởi</p>
      <div
        style={viewport}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
      >
        <div ref={trackRef} style={track}>
          <Logos />
          <Logos hidden />
        </div>
      </div>
      {!reduce && (
        // Đặt tuyệt đối ở góc để bố cục phần còn lại giống hệt bản thuần
        <button
          className={k.btnGhost}
          style={{ position: "absolute", right: 12, bottom: 12, padding: "6px 10px", fontSize: 12 }}
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
        >
          {paused ? "▶ Chạy tiếp" : "⏸ Tạm dừng"}
        </button>
      )}
    </Center>
  );
}
