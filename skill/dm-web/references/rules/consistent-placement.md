<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# consistent-placement — Cùng hành động, cùng vị trí trên mọi trang
Bố cục, chữ & khoảng cách · Hướng dẫn sử dụng (usage guideline) · nên

> Thành phần lặp lại giữa các trang (menu, hành động tạo chính, tìm kiếm, trợ giúp) nằm cùng vị trí và cùng thứ tự trên mọi trang, gọi cùng một tên. Người dùng không phải tìm lại nút quen ở trang mới.

- **Liên quan:** `control-beside-target`, `delete-on-item`, `icon-first`, `current-location-visible`, `one-primary-action`


## Quy tắc
- **Menu điều hướng** lặp lại trên nhiều trang giữ cùng thứ tự các mục (WCAG 3.2.3, mức AA). Thêm hay bớt mục ở một trang được, miễn các mục còn lại giữ thứ tự.
- **Hành động tạo chính** của trang (Tạo bài, Thêm kênh) nằm cùng một chỗ trên mọi trang, vd. luôn ở góc phải hàng tiêu đề.
- Tìm kiếm, trợ giúp, tài khoản: cùng vị trí trong khung trang ở mọi trang.
- Cùng một chức năng thì cùng tên và cùng icon ở mọi nơi; không chỗ ghi "Xoá", chỗ ghi "Gỡ bỏ".
- Hành động trên từng mục (sửa, xoá) nằm cùng vị trí trên mọi mục và mọi danh sách, ngay trên mục đó (xem `delete-on-item`).
- Quy tắc này nói về vị trí **giữa các trang**; điều khiển vẫn đặt cạnh thứ nó điều khiển (xem `control-beside-target`).

## Vì sao
Người dùng tìm nút theo trí nhớ vị trí, nên nút quen đổi chỗ ở trang mới thì họ phải dò lại cả màn hình, hoặc tưởng trang đó không có chức năng ấy. NN/g xếp tính nhất quán là heuristic số 4: không bắt người dùng tự hỏi các chữ, tình huống, hành động khác nhau có cùng nghĩa không, vì mỗi điểm không nhất quán là một thứ phải học lại. WCAG 3.2.3 (AA) yêu cầu riêng phần menu lặp lại giữ cùng thứ tự.

## Sai và đúng
**Sai:** Trang "Lịch đăng" có nút "+ Tạo bài" ở góc phải tiêu đề. Sang trang "Kênh", nút "+ Thêm kênh" lại nằm dưới danh sách, bên trái.
**Đúng:** Cùng hai trang. Nút tạo chính của cả hai đều ở góc phải hàng tiêu đề; chuyển trang, nút đứng yên chỗ cũ, chỉ đổi chữ.
**Tại sao khác:** Học một lần, dùng mọi trang: mắt về đúng góc quen là thấy hành động chính, không phải dò.

## Ngoại lệ
- Trang có mục đích khác hẳn (trang đăng nhập, trình hướng dẫn từng bước) được bố cục riêng, nhưng vẫn giữ các thành phần chung nếu có.
- Người dùng tự sắp xếp lại menu hay thanh công cụ: theo thứ tự họ chọn.

## Cách kiểm
- Mở lần lượt các trang cùng cấp, chụp màn hình, xếp cạnh nhau: menu cùng thứ tự, nút tạo chính cùng góc.
- Liệt kê tên các hành động giống nhau trên mọi trang: cùng một chữ, cùng một icon.
- Thêm một trang mới: dùng chung khung trang (layout) với trang cũ, không tự đặt lại vị trí nút.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useState } from "react";
import { k } from "../demo-kit";

const PAGES = [
  { id: "lich", nav: "Lịch đăng", title: "Lịch đăng", action: "+ Tạo bài", items: ["Ra mắt khoá IELTS", "Video hậu trường", "Mẹo luyện nghe"] },
  { id: "channel", nav: "Kênh", title: "Kênh đã kết nối", action: "+ Thêm kênh", items: ["Facebook", "TikTok", "YouTube"] },
];

function App({ actionAt }: { actionAt: (pageIndex: number) => "header" | "bottom" }) {
  const [cur, setCur] = useState(0);
  const p = PAGES[cur];
  const where = actionAt(cur);
  const action = <button type="button" className={k.btn} style={{ padding: "7px 12px", fontSize: 13, background: "var(--k-fg)" }}>{p.action}</button>;
  return (
    <div style={{ position: "absolute", inset: 0, display: "grid", gridTemplateRows: "auto 1fr" }}>
      <nav aria-label="Chính" style={{ display: "flex", gap: 4, padding: "8px 12px", borderBottom: "1px solid var(--k-line)", background: "var(--k-bg)" }}>
        {PAGES.map((x, i) => (
          <button key={x.id} type="button" aria-current={i === cur ? "page" : undefined} onClick={() => setCur(i)}
            style={{ border: 0, borderRadius: 6, padding: "5px 10px", font: "inherit", fontSize: 13, cursor: "pointer", background: i === cur ? "var(--k-soft)" : "transparent", color: "var(--k-fg)", fontWeight: i === cur ? 700 : 400 }}>
            {x.nav}
          </button>
        ))}
      </nav>
      <main style={{ padding: "12px 14px", display: "grid", gap: 8, alignContent: "start" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", minHeight: 32 }}>
          <h3 style={{ margin: 0, fontSize: 16 }}>{p.title}</h3>
          {where === "header" && action}
        </div>
        <ul className={k.list}>
          {p.items.map((t) => <li key={t} className={k.card} style={{ padding: "8px 12px", fontSize: 13 }}>{t}</li>)}
        </ul>
        {where === "bottom" && <div>{action}</div>}
      </main>
    </div>
  );
}

/** Sai: trang Lịch đăng để nút tạo ở góc phải tiêu đề, trang Kênh lại để dưới danh sách bên trái. */
export function Wrong() {
  return <App actionAt={(i) => (i === 0 ? "header" : "bottom")} />;
}

/** Đúng: trang nào cũng để hành động tạo chính ở cùng chỗ: góc phải hàng tiêu đề. */
export function Right() {
  return <App actionAt={() => "header"} />;
}
```

Nguồn: [NN/g — 10 Usability Heuristics (#4 Consistency and Standards)](https://www.nngroup.com/articles/ten-usability-heuristics/) · [WCAG 2.2 — Understanding SC 3.2.3 Consistent Navigation (AA)](https://www.w3.org/WAI/WCAG22/Understanding/consistent-navigation.html)
