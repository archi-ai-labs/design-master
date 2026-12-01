<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# no-vertical-text-labels — Nhãn điều hướng nằm ngang, không xoay chữ dọc
Bố cục, chữ & khoảng cách · Hướng dẫn sử dụng (usage guideline) · nên

> Nhãn tab, mục điều hướng và tiêu đề cột luôn nằm ngang. Không xoay chữ 90° để nhét vừa cột hẹp; thiếu chỗ thì rút gọn nhãn, dùng icon có nhãn ngắn bên dưới, hoặc đổi sang danh sách dọc chữ ngang.

- **Liên quan:** `recognizable-icons`, `truncate-with-full-text`, `current-location-visible`

## Quy tắc
- Chữ trong điều hướng (tab, chương, mục menu, nhãn cột) đọc theo chiều ngang. Không dùng `writing-mode: vertical-*` hay xoay 90° cho chữ cần đọc.
- Cột điều hướng hẹp: dùng icon kèm nhãn ngắn nằm ngang bên dưới (kiểu navigation rail), hoặc danh sách dọc mà mỗi dòng là chữ ngang.
- Nhiều mục hơn chỗ có: cho cột cuộn, gập theo nhóm, hoặc dời vào mục lục mở bằng nút. Không thu nhỏ chữ dưới 12px để nhét vừa.

## Vì sao
Mắt đọc tiếng Việt theo dòng ngang. Chữ xoay dọc phải nghiêng đầu hoặc đọc từng chữ cái, chậm hơn hẳn. Cột chữ dọc còn gãy chữ khi màn thấp ("Điều" một dòng, "khiển" một dòng) và cắt mất nhãn dài, nên người dùng đoán thay vì đọc.

## Sai và đúng
**Sai:** Cột tab hẹp mép trái, chữ xoay dọc: "Tổng quan", "Chiến dịch" gãy thành hai cột chữ; "Lịch đăng bài", "Bình luận khách hàng", "Báo cáo hiệu quả" mất nửa sau, phải mở ra mới biết là trang gì.
**Đúng:** Cùng cột hẹp kiểu navigation rail: mỗi mục là icon kèm nhãn ngắn nằm ngang bên dưới ("Lịch đăng", "Bình luận", "Báo cáo"); mục đang mở có nền xám sau icon và chữ đậm.
**Tại sao khác:** Đọc lướt được cả cột trong một lần nhìn. Nhãn không gãy, không bị cắt, biết ngay mình đang ở trang nào.

## Ngoại lệ
- Nhãn trục biểu đồ dọc được xoay khi trục hẹp và nhãn ngắn (đơn vị, tên trục).
- Chữ trang trí trong minh hoạ hay banner, không dùng để điều hướng.

## Cách kiểm
- Tìm `writing-mode`, `rotate(` trong CSS của phần điều hướng: có là sai.
- Thu chiều cao cửa sổ còn 700px: mọi nhãn điều hướng vẫn đọc đủ, không gãy, không cắt.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useState, type CSSProperties } from "react";
import { k } from "../demo-kit";

const ICON: Record<string, string> = {
  "tong-quan": "M4 11l8-6 8 6v8a1 1 0 0 1-1 1h-4v-5h-6v5H5a1 1 0 0 1-1-1z",
  "lich-dang": "M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM4 10h16M8 3v4M16 3v4",
  "chien-dich": "M5 21V4M5 4h11l-2 4 2 4H5",
  "binh-luan": "M4 5h16v11H9l-5 4z",
  "bao-cao": "M5 20V10M12 20V4M19 20v-7",
};
/** label: tên đầy đủ (tiêu đề trang); short: nhãn ngắn cho cột hẹp */
const NAV = [
  { id: "tong-quan", label: "Tổng quan", short: "Tổng quan", note: "4 bài lên lịch tuần này" },
  { id: "lich-dang", label: "Lịch đăng bài", short: "Lịch đăng", note: "Thứ Hai: 2 bài, thứ Tư: 1 bài" },
  { id: "chien-dich", label: "Chiến dịch", short: "Chiến dịch", note: "Khoá IELTS, Black Friday" },
  { id: "binh-luan", label: "Bình luận khách hàng", short: "Bình luận", note: "3 bình luận chưa trả lời" },
  { id: "bao-cao", label: "Báo cáo hiệu quả", short: "Báo cáo", note: "Báo cáo tháng 11 đã sẵn sàng" },
];

function Icon({ id }: { id: string }) {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none" }}>
      <path d={ICON[id]} />
    </svg>
  );
}

const link: CSSProperties = { textDecoration: "none", color: "var(--k-fg)", cursor: "pointer" };

function Page({ cur }: { cur: (typeof NAV)[number] }) {
  return (
    <div style={{ flex: 1, minWidth: 0, padding: 14, display: "grid", gap: 8, alignContent: "start" }}>
      <h1 style={{ margin: 0, fontSize: 16 }}>{cur.label}</h1>
      <div className={k.card} style={{ padding: "10px 12px", fontSize: 13 }}>{cur.note}</div>
      <div className={k.card} style={{ padding: "10px 12px", display: "grid", gap: 6 }} aria-hidden="true">
        <span style={{ height: 8, width: "70%", borderRadius: 4, background: "var(--k-line)" }} />
        <span style={{ height: 8, width: "45%", borderRadius: 4, background: "var(--k-line)" }} />
      </div>
    </div>
  );
}

/** Sai: cột tab hẹp, chữ xoay dọc (writing-mode). "Tổng quan" gãy làm hai cột chữ, "Bình luận khách hàng" bị cắt mất. */
export function Wrong() {
  const [sel, setSel] = useState(0);
  return (
    <div style={{ display: "flex", height: "100%" }}>
      <nav aria-label="Điều hướng chính" style={{ width: 40, flex: "none", overflow: "hidden", background: "var(--k-bg)", borderRight: "1px solid var(--k-line)" }}>
        <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gridTemplateRows: `repeat(${NAV.length}, 52px)` }}>
          {NAV.map((n, i) => (
            <li key={n.id} style={{ minHeight: 0 }}>
              <a href={`#${n.id}`} data-nav={n.id} aria-current={i === sel ? "page" : undefined} onClick={(e) => { e.preventDefault(); setSel(i); }}
                style={{ ...link, display: "block", boxSizing: "border-box", width: "100%", height: "100%", overflow: "hidden", padding: "6px 0",
                  writingMode: "vertical-rl", fontSize: 13, lineHeight: "17px", textAlign: "center",
                  borderBottom: "1px solid var(--k-line)", ...(i === sel ? { background: "var(--k-line)", fontWeight: 600 } : { color: "var(--k-muted)" }) }}>
                {n.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <Page cur={NAV[sel]} />
    </div>
  );
}

/** Đúng: cùng cột hẹp kiểu navigation rail — icon + nhãn ngắn nằm ngang bên dưới; mục đang mở có nền trung tính sau icon, chữ đậm, aria-current. */
export function Right() {
  const [sel, setSel] = useState(0);
  return (
    <div style={{ display: "flex", height: "100%" }}>
      <nav aria-label="Điều hướng chính" style={{ width: 76, flex: "none", background: "var(--k-bg)", borderRight: "1px solid var(--k-line)", padding: "6px 0", boxSizing: "border-box" }}>
        <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 0 }}>
          {NAV.map((n, i) => {
            const on = i === sel;
            return (
              <li key={n.id}>
                <a href={`#${n.id}`} data-nav={n.id} aria-current={on ? "page" : undefined} title={n.short === n.label ? undefined : n.label}
                  onClick={(e) => { e.preventDefault(); setSel(i); }}
                  style={{ ...link, display: "grid", justifyItems: "center", gap: 2, padding: "3px 2px", borderRadius: 8, fontSize: 12, lineHeight: "16px",
                    fontWeight: on ? 600 : 500, color: on ? "var(--k-fg)" : "var(--k-muted)" }}>
                  <span style={{ display: "inline-grid", placeItems: "center", width: 40, height: 22, borderRadius: 11, background: on ? "var(--k-line)" : "transparent" }}>
                    <Icon id={n.id} />
                  </span>
                  <span style={{ whiteSpace: "nowrap" }}>{n.short}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
      <Page cur={NAV[sel]} />
    </div>
  );
}
```

Nguồn: [Material Design 3: Navigation rail](https://m3.material.io/components/navigation-rail/overview) · [Apple HIG: Sidebars](https://developer.apple.com/design/human-interface-guidelines/sidebars)
