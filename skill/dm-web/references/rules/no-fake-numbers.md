<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# no-fake-numbers — Minh hoạ không hiện số trông như thật
Banner & minh hoạ · Nội dung & chữ (content design) · bắt buộc

> Minh hoạ và demo không hiện số trông như dữ liệu thật (lượt xem, %, tiền). Dùng thanh trừu tượng, skeleton hoặc mũi tên.

- **Liên quan:** `illustration-beside-text`, `page-banner-always`, `hide-empty-sections`, `skeleton-shimmer`

## Quy tắc
- Minh hoạ, ảnh chụp sản phẩm trong trạng thái rỗng, hình onboarding, demo trong trang **không chứa số trông như thật**: lượt xem, phần trăm tăng giảm, số tiền, số đơn, ngày giờ cụ thể.
- Chỗ cần gợi ý "ở đây có số" thì dùng:
  - **thanh trừu tượng** (khối bo tròn thay cho chữ, số);
  - **skeleton** (vệt xám đúng hình dạng nội dung);
  - **mũi tên** (↗ ↘) cho xu hướng.
- Biểu đồ trong minh hoạ chỉ có hình dạng cột, đường; không có nhãn giá trị, không có trục đánh số.

## Vì sao
Người dùng có thể tưởng con số trong minh hoạ là dữ liệu thật của họ. Một màn hình "Chưa kết nối kênh nào" mà lại hiện "12.480 lượt xem, ▲ 23%" làm người dùng bối rối: số đó ở đâu ra, của ai, có đúng không. Tệ hơn, họ có thể chụp lại hoặc báo cáo con số đó. Thanh trừu tượng và mũi tên vẫn kể được câu chuyện "ở đây bạn sẽ thấy số liệu đang tăng" mà không ai nhầm là số thật.

## Sai và đúng
**Sai:** Trạng thái rỗng "Chưa kết nối kênh nào" có minh hoạ bảng điều khiển nhỏ ghi "Lượt xem 12.480 ▲ 23%" và "Doanh thu 48 tr ₫".
**Đúng:** Cùng minh hoạ, cùng biểu đồ cột. Chỗ nhãn và số là các thanh xám, số chính là một thanh đậm, cạnh đó là mũi tên ↗.
**Tại sao khác:** Hình vẫn nói "ở đây sẽ có số liệu đang tăng", nhưng không có con số nào để người dùng đọc nhầm thành dữ liệu của mình.

## Ngoại lệ
- Số không thể bị hiểu nhầm là dữ liệu: số bước trong hướng dẫn ("Bước 2/3"), phím tắt.

## Cách kiểm
- Mở mọi trạng thái rỗng, onboarding, banner có minh hoạ: đọc từng chữ trong hình. Không được có số đo lường, phần trăm hay số tiền.
- Tìm trong file SVG, ảnh minh hoạ và component minh hoạ: các chuỗi số có `%`, `₫`, `K`, dấu chấm hàng nghìn.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useId, type ReactNode } from "react";
import { k } from "../demo-kit";

const BARS = [30, 46, 38, 62, 54, 78];

/** Thanh trừu tượng thay cho chữ/số */
function Line({ w, h = 6, tone = "#d3d8e2" }: { w: string; h?: number; tone?: string }) {
  return <span style={{ display: "block", width: w, height: h, borderRadius: h / 2, background: tone }} />;
}

/** Bảng điều khiển thu nhỏ làm minh hoạ. Hai bản cùng khung, cùng biểu đồ; chỉ khác phần chữ số. */
function MiniDashboard({ head, foot }: { head: ReactNode; foot: ReactNode }) {
  return (
    <div aria-hidden="true" style={{ width: 140, flex: "none", background: "var(--k-soft)", border: "1px solid var(--k-line)", borderRadius: 10, padding: 10, display: "grid", gap: 8, boxSizing: "border-box" }}>
      {head}
      <div style={{ display: "flex", alignItems: "flex-end", gap: 5, height: 44 }}>
        {BARS.map((h, i) => <span key={i} style={{ flex: 1, height: `${h}%`, borderRadius: 3, background: i === BARS.length - 1 ? "var(--k-accent)" : "#c9d3f5" }} />)}
      </div>
      {foot}
    </div>
  );
}

function EmptyState({ art }: { art: ReactNode }) {
  const id = useId();
  return (
    <div style={{ padding: 14, height: "100%", boxSizing: "border-box", display: "grid", alignContent: "center" }}>
      <section className={k.card} aria-labelledby={id} style={{ display: "flex", gap: 14, alignItems: "center" }}>
        {art}
        <div style={{ display: "grid", gap: 6, justifyItems: "start" }}>
          <h3 id={id} style={{ margin: 0, fontSize: 15 }}>Chưa kết nối kênh nào</h3>
          <p className={k.muted} style={{ margin: 0 }}>Kết nối Facebook hoặc TikTok để xem lượt xem và tương tác của từng bài.</p>
          <button className={k.btn} style={{ marginTop: 4 }}>Kết nối kênh</button>
        </div>
      </section>
    </div>
  );
}

/** Sai: minh hoạ có số trông như thật (lượt xem, % tăng, doanh thu) ngay trên màn hình chưa có dữ liệu. */
export function Wrong() {
  return (
    <EmptyState
      art={
        <MiniDashboard
          head={
            <div style={{ display: "grid", gap: 2 }}>
              <span style={{ fontSize: 12, color: "var(--k-muted)" }}>Lượt xem</span>
              <span style={{ display: "flex", alignItems: "baseline", gap: 6, whiteSpace: "nowrap" }}>
                <strong style={{ fontSize: 16 }}>12.480</strong>
                <span style={{ fontSize: 12, color: "var(--k-ok)", fontWeight: 600 }}>▲ 23%</span>
              </span>
            </div>
          }
          foot={<span style={{ fontSize: 12, whiteSpace: "nowrap" }}>Doanh thu 48 tr ₫</span>}
        />
      }
    />
  );
}

/** Đúng: cùng minh hoạ, phần số thay bằng thanh trừu tượng và mũi tên. Không ai tưởng là dữ liệu thật. */
export function Right() {
  return (
    <EmptyState
      art={
        <MiniDashboard
          head={
            <div style={{ display: "grid", gap: 5 }}>
              <Line w="45%" />
              <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <Line w="55%" h={12} tone="var(--k-fg)" />
                <span style={{ color: "var(--k-ok)", fontSize: 14, fontWeight: 700, lineHeight: 1 }}>↗</span>
              </span>
            </div>
          }
          foot={<Line w="70%" />}
        />
      }
    />
  );
}
```
