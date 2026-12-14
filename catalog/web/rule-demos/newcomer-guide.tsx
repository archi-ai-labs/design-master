import type { CSSProperties, ReactNode } from "react";
import { k } from "../demos/_kit";

const small: CSSProperties = { padding: "4px 10px", fontSize: 12 };
const CLASSES = ["Lớp vẽ sáng thứ Bảy", "Lớp vẽ chiều Chủ nhật"];

function HelpButton() {
  return (
    <button type="button" className={k.btnGhost} style={{ ...small, display: "inline-flex", alignItems: "center", gap: 4 }}>
      <span aria-hidden="true" style={{ display: "inline-grid", placeItems: "center", width: 14, height: 14, borderRadius: "50%", boxShadow: "inset 0 0 0 1.5px currentColor", fontSize: 10, fontWeight: 700 }}>?</span>
      Hướng dẫn
    </button>
  );
}

/** Một màn nhỏ: header (tên + chỗ cho nút Hướng dẫn) và thân. */
function Screen({ title, help, grow, children }: { title: string; help: boolean; grow: number; children: ReactNode }) {
  return (
    <section aria-label={title} style={{ position: "relative", flex: grow, minHeight: 0, display: "grid", gridTemplateRows: "auto 1fr", background: "var(--k-bg)", border: "1px solid var(--k-line)", borderRadius: 10, overflow: "hidden" }}>
      <header style={{ display: "flex", alignItems: "center", minHeight: 30, padding: "3px 8px", borderBottom: "1px solid var(--k-line)" }}>
        <strong style={{ fontSize: 13, marginRight: "auto" }}>{title}</strong>
        {help && <HelpButton />}
      </header>
      {children}
    </section>
  );
}

/** Thẻ chỉ từng bước, đặt cạnh nút nó nói tới, mũi tên chỉ sang trái. */
function StepCard() {
  return (
    <div role="dialog" aria-label="Hướng dẫn, bước 1 trên 3" className={k.panel}
      style={{ position: "relative", padding: "6px 10px", display: "grid", gap: 4, width: 196, boxShadow: "0 4px 12px rgb(16 24 40 / .14)" }}>
      <span aria-hidden="true" style={{ position: "absolute", left: -6, top: "50%", width: 10, height: 10, marginTop: -5, background: "var(--k-bg)", borderLeft: "1px solid var(--k-line)", borderBottom: "1px solid var(--k-line)", transform: "rotate(45deg)" }} />
      <span style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontSize: 12, color: "var(--k-muted)" }}>Bước 1/3</span>
        <button type="button" aria-label="Bỏ qua hướng dẫn" title="Bỏ qua hướng dẫn"
          style={{ all: "unset", cursor: "pointer", display: "grid", placeItems: "center", width: 24, height: 24, margin: "-4px -6px -4px 0", borderRadius: 6, fontSize: 13, color: "var(--k-muted)" }}>
          <span aria-hidden="true">✕</span>
        </button>
      </span>
      <span style={{ fontSize: 12 }}>Bấm “Đăng ký học” để chọn lớp.</span>
      <span style={{ display: "flex", gap: 6 }}>
        <button type="button" className={k.btnGhost} style={small}><span aria-hidden="true">▶ </span>Xem video</button>
        <button type="button" className={k.btn} style={small}>Tiếp</button>
      </span>
    </div>
  );
}

function Scene({ right }: { right: boolean }) {
  return (
    <div style={{ position: "absolute", inset: 0, padding: 10, display: "flex", flexDirection: "column", gap: 8 }}>
      <Screen title="Bee Center" help={right} grow={1.25}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "0 10px" }}>
          <button type="button" className={k.btn} style={{ padding: "7px 12px", fontSize: 13 }}>Đăng ký học</button>
          {right && <StepCard />}
        </div>
      </Screen>
      <Screen title="Quản trị · Lớp học" help={right} grow={1}>
        <ul className={k.list} style={{ padding: "6px 10px", gap: 4 }}>
          {CLASSES.map((c) => <li key={c} style={{ fontSize: 13, padding: "4px 0", borderBottom: "1px solid var(--k-line)" }}>{c}</li>)}
        </ul>
        {!right && (
          <>
            <div className={k.backdrop} />
            <div role="dialog" aria-modal="true" aria-label="Hướng dẫn, bước 1 trên 5" className={k.panel}
              style={{ position: "absolute", inset: 0, margin: "auto", width: 270, height: "fit-content", padding: "6px 10px", display: "grid", gap: 2, zIndex: 2 }}>
              <span style={{ fontSize: 12, color: "var(--k-muted)" }}>Bước 1/5</span>
              <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 12, flex: 1 }}>Chào mừng! Đây là danh sách lớp.</span>
                <button type="button" className={k.btn} style={small}>Tiếp</button>
              </span>
            </div>
          </>
        )}
      </Screen>
    </div>
  );
}

/** Sai: màn phụ huynh không có hướng dẫn; màn quản trị bị lớp phủ hướng dẫn tự bật che kín. */
export function Wrong() {
  return <Scene right={false} />;
}

/** Đúng: màn phụ huynh có thẻ bước 1/3 cạnh nút "Đăng ký học" và nút "Hướng dẫn"; màn quản trị chỉ có nút "Hướng dẫn". */
export function Right() {
  return <Scene right />;
}
