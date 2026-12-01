/**
 * Bộ phần tử dùng chung cho demo — để Plain và Animated trông giống hệt nhau,
 * chỉ khác chuyển động. Style nằm trong gallery/styles.css (class k-*).
 */
import { useContext, type ReactNode } from "react";
import { MotionConfigContext, useReducedMotion } from "motion/react";

/**
 * Đang giảm chuyển động không. Đúng khi máy bật prefers-reduced-motion, HOẶC khi app ép
 * <MotionConfig reducedMotion="always"> (gallery: "Xem như giảm chuyển động").
 * Dùng thay useReducedMotion() cho chuyển động chạy bằng code (lặp vô hạn, gắn cuộn, animate(), setInterval):
 * useReducedMotion() chỉ đọc cài đặt máy, bỏ qua MotionConfig.
 */
export function useReduced() {
  const os = useReducedMotion();
  const { reducedMotion } = useContext(MotionConfigContext);
  return reducedMotion === "always" || !!os;
}

export const k = {
  btn: "k-btn",
  btnGhost: "k-btn k-btn--ghost",
  card: "k-card",
  /** Panel căn giữa stage (dialog) */
  surface: "k-surface",
  /** Panel chung (nền, viền, bo góc) — tự đặt vị trí */
  panel: "k-panel",
  row: "k-row",
  list: "k-list",
  chip: "k-chip",
  input: "k-input",
  badge: "k-badge",
  muted: "k-muted",
  scroller: "k-scroller",
  backdrop: "k-backdrop",
  center: "k-center",
} as const;

/** Khung căn giữa nội dung demo */
export function Center({ children }: { children: ReactNode }) {
  return <div className={k.center}>{children}</div>;
}

/** Dữ liệu mẫu dùng chung */
export const sampleItems = [
  { id: 1, title: "Hoá đơn #1042", meta: "2.450.000 ₫" },
  { id: 2, title: "Hoá đơn #1043", meta: "980.000 ₫" },
  { id: 3, title: "Hoá đơn #1044", meta: "12.300.000 ₫" },
  { id: 4, title: "Hoá đơn #1045", meta: "560.000 ₫" },
];
