import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { distance, dur, ease } from "../tokens";
import { Center, k, useReduced } from "./_kit";

type Phase = "idle" | "loading" | "success";

// Giả lập gọi mạng: 2.4s lưu, giữ trạng thái "Đã lưu" 1.5s rồi về idle
const LOAD_MS = 3200;
const DONE_MS = 1500;
// Vòng xoay chỉ hiện khi chờ đã quá ~1s (rule response-time-feedback): việc xong sớm hơn không bao giờ thấy vòng xoay nháy lên
const SPINNER_DELAY_MS = 2000;

/** Cùng một state machine cho Plain và Animated — chỉ khác cách hiển thị */
function useSaveFlow() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [slow, setSlow] = useState(false);
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const start = () => {
    // Khoá bằng aria-disabled: hàm xử lý tự bỏ qua mọi lần bấm/Enter/Space khi không ở idle (rule busy-submit)
    if (phase !== "idle") return;
    setPhase("loading");
    timers.current.push(
      window.setTimeout(() => setSlow(true), SPINNER_DELAY_MS),
      window.setTimeout(() => { setSlow(false); setPhase("success"); }, LOAD_MS),
      window.setTimeout(() => setPhase("idle"), LOAD_MS + DONE_MS),
    );
  };
  return { phase, slow, start };
}

const label: Record<Phase, string> = { idle: "Lưu thay đổi", loading: "Đang lưu…", success: "✓ Đã lưu" };

// min-width cố định: nút không co giãn giữa 3 trạng thái → không đẩy layout xung quanh
const btnStyle = { position: "relative", minWidth: 150, overflow: "hidden" } as const;
const ring = { display: "inline-block", width: 12, height: 12, borderRadius: "50%", border: "2px solid currentColor", borderTopColor: "transparent" } as const;

export function Plain() {
  const { phase, slow, start } = useSaveFlow();
  return (
    <Center>
      <button
        className={k.btn}
        style={{ ...btnStyle, background: phase === "success" ? "var(--k-ok)" : undefined }}
        onClick={start}
        aria-disabled={phase !== "idle"}
        aria-live="polite"
      >
        <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
          {/* Bản thuần: vòng tĩnh, không xoay */}
          {phase === "loading" && slow && <span aria-hidden style={ring} />}
          {label[phase]}
        </span>
      </button>
    </Center>
  );
}

function Spinner() {
  const reduce = useReduced();
  return (
    <motion.span
      aria-hidden
      style={ring}
      // Hiện ra sau ~1s chờ: fade vào dur.sm. Reduced motion: vòng tĩnh, chữ "Đang lưu…" vẫn báo trạng thái
      initial={{ opacity: 0 }}
      animate={reduce ? { opacity: 1 } : { opacity: 1, rotate: 360 }}
      // Xoay lặp vô hạn đều → ease.linear là hợp lệ (ngoại lệ duy nhất của linear).
      // dur.xl ở đây là chu kỳ một vòng của chỉ báo đang chờ, không phải transition UI lặp lại mỗi lần bấm
      transition={{ opacity: { duration: dur.sm, ease: ease.standard }, rotate: { repeat: Infinity, duration: dur.xl, ease: ease.linear } }}
    />
  );
}

export function Animated() {
  const { phase, slow, start } = useSaveFlow();
  return (
    <Center>
      {/* aria-disabled thay cho disabled: nút vẫn giữ focus và vẫn được trình đọc màn hình đọc trong lúc gửi */}
      <button className={k.btn} style={btnStyle} onClick={start} aria-disabled={phase !== "idle"} aria-live="polite">
        {/* Nền xanh "thành công" là lớp phủ riêng, chỉ fade opacity — không animate màu nền */}
        <motion.span
          aria-hidden
          style={{ position: "absolute", inset: 0, background: "var(--k-ok)" }}
          initial={false}
          animate={{ opacity: phase === "success" ? 1 : 0 }}
          transition={{ duration: dur.md, ease: ease.standard }}
        />
        {/* mode="wait": nhãn cũ ra hẳn rồi nhãn mới mới vào → không chồng chữ.
            initial={false}: lần mount đầu không chạy animation */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={phase}
            style={{ position: "relative", display: "inline-flex", alignItems: "center", gap: 8 }}
            // Vào từ dưới lên (trạng thái "tiến lên"), ra nhanh hơn vào
            initial={{ opacity: 0, y: distance.sm }}
            animate={{ opacity: 1, y: 0, transition: { duration: dur.sm, ease: ease.enter } }}
            exit={{ opacity: 0, y: -distance.sm, transition: { duration: dur.xs, ease: ease.exit } }}
          >
            {phase === "loading" && slow && <Spinner />}
            {label[phase]}
          </motion.span>
        </AnimatePresence>
      </button>
    </Center>
  );
}
