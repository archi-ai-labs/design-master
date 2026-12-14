<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# mostly-neutral-color — Khoảng 90% màu trung tính
Ý nghĩa màu · Hướng dẫn sử dụng (usage guideline) · nên

> Giao diện chuyên nghiệp, tiết chế: khoảng 90% là màu trung tính. Sự khác biệt đến từ cấu trúc và cách mã hoá trạng thái, không từ tô màu trang trí.

- **Liên quan:** `red-means-danger`, `attention-is-warm`, `selected-is-neutral`, `like-burst`, `row-highlight-flash`


- **Nằm trong quy tắc gộp:** `color-budget`

## Quy tắc
- Khoảng **90% bề mặt** (nền, card, chữ, viền, icon) là màu trung tính: trắng, xám, màu mực.
- Muốn phân biệt các phần thì dùng **cấu trúc**: cỡ và độ đậm chữ, khoảng cách, nhóm, đường kẻ, vị trí.
- Màu chỉ xuất hiện khi nó **mã hoá trạng thái** với nghĩa cố định: cam là chờ xử lý, xanh lá là đang chạy hoặc thành công, đỏ là lỗi hoặc xoá. Logo thương hiệu giữ màu thật.
- Không tô mỗi card, mỗi mục một màu chỉ để "cho vui mắt".

## Vì sao
Khi mọi thứ đều có màu, màu không còn mang nghĩa gì: mắt không biết dừng ở đâu, và màu trạng thái thật bị chìm giữa màu trang trí. Giao diện nhiều màu cũng trông kém chuyên nghiệp, giống bản nháp hơn là công cụ làm việc. Giữ nền trung tính thì vài điểm màu còn lại tự nổi lên và mỗi điểm đều có nghĩa.

## Sai và đúng
**Sai:** Ba card dự án, mỗi card một màu nền (xanh dương, tím, xanh lá), tên dự án tô cùng màu, huy hiệu trạng thái cũng mỗi cái một màu. Không màu nào có nghĩa.
**Đúng:** Cùng ba card, nền trắng, tên màu mực, số bài màu xám. Chỉ còn hai điểm màu: chấm xanh lá "Đang chạy" và huy hiệu cam "Chờ duyệt". "Nháp" xám.
**Tại sao khác:** Màu còn lại đều là trạng thái, nên nhìn là hiểu dự án nào cần mình. Các card phân biệt bằng tên và cấu trúc, không bằng màu nền.

## Ngoại lệ
- Hero, banner và thẻ nổi bật được có gradient màu thương hiệu (`gradient-for-depth`).
- Banner đầu trang và minh hoạ được có màu, vì đó là phần hình ảnh của sản phẩm, không phải dữ liệu.
- Biểu đồ nhiều chuỗi cần màu phân loại. Dùng bảng màu dịu, nhất quán, không lấy đỏ, cam làm màu chuỗi.
- Logo nền tảng, logo workspace giữ màu thương hiệu thật.

## Cách kiểm
- Chụp màn hình rồi chuyển sang ảnh xám: bố cục vẫn đọc được, các phần vẫn phân biệt được.
- Đếm diện tích có màu (không tính logo, minh hoạ): ước lượng không quá khoảng 10% màn hình.
- Mỗi chỗ có màu trả lời được câu "màu này báo trạng thái gì?". Không trả lời được thì bỏ màu.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import type { CSSProperties } from "react";
import { k } from "../demo-kit";

const PROJECTS = [
  { name: "Chiến dịch Tết", posts: "12 bài · 3 kênh", state: "Đang chạy" },
  { name: "Khai giảng khoá IELTS", posts: "8 bài · 2 kênh", state: "Chờ duyệt" },
  { name: "Tuyển sinh hè", posts: "4 bài · 1 kênh", state: "Nháp" },
];

type Look = { card: CSSProperties; name: CSSProperties; badge: CSSProperties; dot?: string };

function Cards({ look }: { look: (state: string, i: number) => Look }) {
  return (
    <div style={{ padding: 16, display: "grid", gap: 8 }}>
      <strong style={{ fontSize: 15 }}>Dự án</strong>
      <ul className={k.list}>
        {PROJECTS.map((p, i) => {
          const l = look(p.state, i);
          return (
            <li key={p.name} className={k.card} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 12px", ...l.card }}>
              <span style={{ display: "grid" }}>
                <span style={{ fontWeight: 600, ...l.name }}>{p.name}</span>
                <span className={k.muted} style={{ margin: 0 }}>{p.posts}</span>
              </span>
              <span className={k.badge} style={{ fontSize: 12, fontWeight: 600, height: 22, padding: "0 8px", gap: 6, ...l.badge }}>
                {l.dot && <span aria-hidden="true" style={{ width: 7, height: 7, borderRadius: 999, background: l.dot }} />}
                {p.state}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

const RAINBOW = [
  { bg: "#e6eeff", fg: "#2f5bea" },
  { bg: "#f1e8ff", fg: "#7a3fd1" },
  { bg: "#e3f6ea", fg: "#1f9d57" },
];

/** Sai: mỗi card một màu nền, tên và huy hiệu cũng tô màu — màu trang trí, không mang nghĩa. */
export function Wrong() {
  return (
    <Cards look={(_, i) => ({
      card: { background: RAINBOW[i].bg, borderColor: RAINBOW[i].bg },
      name: { color: RAINBOW[i].fg },
      badge: { background: RAINBOW[i].fg, color: "#fff" },
    })} />
  );
}

/** Đúng: nền, chữ, viền trung tính. Màu chỉ còn ở trạng thái: xanh lá = đang chạy, cam = chờ duyệt. */
export function Right() {
  return (
    <Cards look={(state) => ({
      card: {},
      name: { color: "var(--k-fg)" },
      badge: state === "Chờ duyệt"
        ? { background: "var(--k-warn-soft)", color: "var(--k-warn)" }
        : { background: "var(--k-soft)", color: state === "Nháp" ? "var(--k-muted)" : "var(--k-fg)" },
      dot: state === "Đang chạy" ? "var(--k-ok)" : undefined,
    })} />
  );
}
```
