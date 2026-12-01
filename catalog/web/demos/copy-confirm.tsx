import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { distance, dur, ease } from "../tokens";
import { Center, k } from "./_kit";

const TEXT = "VN12 0001 2345 6789";
// Giữ trạng thái "Đã chép" 1.5s: đủ đọc, rồi tự về để có thể chép lại
const DONE_MS = 1500;

function useCopy() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(TEXT);
    } catch {
      // Gallery có thể chặn clipboard (iframe) — demo vẫn hiển thị trạng thái. App thật: báo lỗi nếu ghi thất bại
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), DONE_MS);
  };
  return { copied, copy };
}

const field = { display: "flex", alignItems: "center", gap: 8, width: 280, padding: "6px 6px 6px 12px" } as const;
// min-width + căn giữa: nhãn đổi độ dài nhưng nút không nhảy kích thước
const copyBtn = { position: "relative", minWidth: 92, padding: "7px 10px", display: "inline-grid", placeItems: "center", overflow: "hidden" } as const;

export function Plain() {
  const { copied, copy } = useCopy();
  return (
    <Center>
      <div className={k.card} style={field}>
        <code style={{ flex: 1 }}>{TEXT}</code>
        <button className={k.btnGhost} style={copyBtn} onClick={copy}>
          <span aria-live="polite" style={{ display: "grid" }}>
            <span style={{ color: copied ? "var(--k-ok)" : undefined }}>{copied ? "✓ Đã chép" : "Sao chép"}</span>
          </span>
        </button>
      </div>
    </Center>
  );
}

export function Animated() {
  const { copied, copy } = useCopy();
  return (
    <Center>
      <div className={k.card} style={field}>
        <code style={{ flex: 1 }}>{TEXT}</code>
        <button className={k.btnGhost} style={copyBtn} onClick={copy}>
          <span aria-live="polite" style={{ display: "grid" }}>
            {/* popLayout: nhãn cũ rời đi đồng thời nhãn mới vào → phản hồi ngay frame đầu, không chờ exit xong */}
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={copied ? "done" : "idle"}
                style={{ color: copied ? "var(--k-ok)" : undefined }}
                // Vào: từ dưới lên, giảm tốc; ra: lên trên, nhanh hơn vào
                initial={{ opacity: 0, y: distance.sm }}
                animate={{ opacity: 1, y: 0, transition: { duration: dur.sm, ease: ease.enter } }}
                exit={{ opacity: 0, y: -distance.sm, transition: { duration: dur.xs, ease: ease.exit } }}
              >
                {copied ? "✓ Đã chép" : "Sao chép"}
              </motion.span>
            </AnimatePresence>
          </span>
        </button>
      </div>
    </Center>
  );
}
