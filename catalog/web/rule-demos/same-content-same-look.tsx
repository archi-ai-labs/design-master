import type { CSSProperties, ReactNode } from "react";
import { k } from "../demos/_kit";

const PAGES = [
  { title: "Trang chủ", steps: ["Nhận bài", "Làm bài", "Góp ý"], colors: ["#fdf3dc", "#dff0f7", "#e6f3dd"] },
  { title: "Bảng giá", steps: ["Đăng ký", "Trao đổi", "Bắt đầu"], colors: ["#f9e2d6", "#e9e2f6", "#fdf3dc"] },
];
const SHAPES = ["M14 12h20v24H14zM18 19h12M18 25h9", "M12 34l4-9 14-14 5 5-14 14zM27 14l5 5", "M10 12h28v18H24l-8 7v-7h-6z"];

const page: CSSProperties = { display: "grid", gap: 10, padding: 12 };
const steps: CSSProperties = { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, margin: 0, padding: 0, listStyle: "none", fontSize: 12 };

/** Các bước có tranh: tranh trên, tên bước dưới. */
function PictureSteps({ items, colors }: { items: string[]; colors: string[] }) {
  return (
    <ol style={steps}>
      {items.map((name, i) => (
        <li key={name} style={{ display: "grid", gap: 4, justifyItems: "center" }}>
          <svg viewBox="0 0 48 48" aria-hidden="true" style={{ width: "100%", height: 44, borderRadius: 8, background: colors[i] }}>
            <path d={SHAPES[i]} fill="#fff" stroke="var(--k-fg)" strokeWidth={2} strokeLinejoin="round" />
          </svg>
          {name}
        </li>
      ))}
    </ol>
  );
}

/** Các bước chỉ có số và đường kẻ. */
function NumberSteps({ items }: { items: string[] }) {
  return (
    <ol style={steps}>
      {items.map((name, i) => (
        <li key={name} style={{ display: "grid", gap: 4, justifyItems: "center", borderTop: "2px solid var(--k-line)", paddingTop: 6 }}>
          <span className={k.badge}>{i + 1}</span>
          {name}
        </li>
      ))}
    </ol>
  );
}

function Page({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className={k.card} style={page} aria-label={title}>
      <h3 style={{ margin: 0, fontSize: 13 }}>{title}</h3>
      {children}
    </section>
  );
}

/** Sai: trang chủ có tranh, bảng giá cùng loại nội dung mà chỉ có số và đường kẻ. */
export function Wrong() {
  return (
    <div style={{ display: "grid", gap: 8, padding: 10 }}>
      <Page title={PAGES[0].title}>
        <PictureSteps items={PAGES[0].steps} colors={PAGES[0].colors} />
      </Page>
      <Page title={PAGES[1].title}>
        <NumberSteps items={PAGES[1].steps} />
      </Page>
    </div>
  );
}

/** Đúng: hai trang dùng cùng một component, tranh đổi theo nội dung. */
export function Right() {
  return (
    <div style={{ display: "grid", gap: 8, padding: 10 }}>
      {PAGES.map((p) => (
        <Page key={p.title} title={p.title}>
          <PictureSteps items={p.steps} colors={p.colors} />
        </Page>
      ))}
    </div>
  );
}
