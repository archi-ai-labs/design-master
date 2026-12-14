<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# url-keeps-state — Bộ lọc, tab, trang nằm trong URL
Thứ bậc & định hướng · Mẫu giải pháp UX (pattern) · nên

> Bộ lọc, sắp xếp, tab, số trang và dialog mở bằng deep link được ghi vào URL. Mỗi thay đổi người dùng coi là 'sang màn khác' tạo một mục lịch sử, để Back trả về đúng trạng thái trước.

- **Liên quan:** `link-vs-button`, `compact-filter-bar`, `entry-form-in-dialog`, `no-dead-ends`, `page-crossfade`


## Quy tắc
- Ghi vào URL (query hoặc đường dẫn): bộ lọc, sắp xếp, tab đang mở, số trang, từ khoá tìm.
- Đổi bộ lọc, tab, trang: thêm mục lịch sử (`router.push`). Back trả về trạng thái ngay trước.
- Gõ từng chữ trong ô tìm: thay mục hiện tại (`router.replace`), không tạo một mục mỗi phím.
- Trang đọc trạng thái **từ URL** khi tải. Dán URL sang tab khác hay gửi cho đồng nghiệp: thấy đúng màn đó.
- Dialog, drawer mở bằng deep link (xem `entry-form-in-dialog`): Back đóng nó, không rời trang.
- Từ trang chi tiết bấm Back: về đúng chỗ đã cuộn trong danh sách.
- Tên tham số đọc được, không dấu: `?status=pending-review`, không phải `?f=2`.

## Vì sao
Người dùng coi mỗi lần đổi bộ lọc hay tab là sang một màn mới, nên họ bấm Back để quay lại màn trước. Nếu trạng thái không nằm trong URL, Back đưa họ ra khỏi trang và mất hết lựa chọn. URL giữ trạng thái còn cho phép tải lại, đánh dấu và chia sẻ đúng màn đang xem.

## Sai và đúng
**Sai:** Trong "Lịch đăng", bấm tab trạng thái "Chờ duyệt": danh sách đổi theo nhưng địa chỉ vẫn là `/schedule`. Bấm Back thì ra hẳn trang "Tổng quan", tab vừa chọn mất.
**Đúng:** Bấm tab "Chờ duyệt": địa chỉ thành `/schedule?status=pending-review`. Bấm Back thì vẫn ở Lịch đăng, trở lại tab "Tất cả".
**Tại sao khác:** Back làm đúng điều người dùng chờ đợi: lùi một bước, không lùi cả trang. Cùng URL đó dán sang tab trình duyệt khác vẫn mở ra đúng danh sách đó.

## Ngoại lệ
- Trạng thái tạm thời không ai muốn quay lại (rê chuột, mở/đóng tooltip, dropdown đang mở) không ghi vào URL.
- Dữ liệu nhạy cảm (email, số điện thoại người dùng gõ vào) không đưa lên URL.
- Bước trong form nhiều bước: Back về bước trước, nhưng phải giữ dữ liệu đã nhập.

## Cách kiểm
- Chọn một bộ lọc, đổi tab, sang trang 2: thanh địa chỉ đổi theo mỗi lần.
- Bấm Back từng lần: lùi đúng từng bước, không ra khỏi trang ngay.
- Sao chép URL, mở tab ẩn danh: thấy đúng bộ lọc, tab, trang đó.
- Gõ một từ trong ô tìm rồi bấm Back một lần: không phải lùi qua từng chữ.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useState, type ReactNode } from "react";
import { k } from "../demo-kit";

const FILTERS = [
  { key: "", label: "Tất cả" },
  { key: "pending-review", label: "Chờ duyệt" },
  { key: "published", label: "Đã đăng" },
];
const POSTS = [
  { title: "Bài ra mắt khoá học", state: "pending-review" },
  { title: "Video hậu trường", state: "published" },
  { title: "Livestream tư vấn", state: "pending-review" },
];
const urlOf = (f: string) => (f ? `/schedule?status=${f}` : "/schedule");

/**
 * Mô phỏng lịch sử trình duyệt bên trong khung (không đụng history thật của gallery).
 * Code thật: router.push(url) khi đổi tab trạng thái, đọc trạng thái từ URLSearchParams.
 */
function useFakeHistory() {
  const [stack, setStack] = useState(["/overview", "/schedule"]);
  return { url: stack[stack.length - 1], push: (u: string) => setStack((s) => [...s, u]), back: () => setStack((s) => (s.length > 1 ? s.slice(0, -1) : s)) };
}

function Browser({ url, onBack, children }: { url: string; onBack: () => void; children: ReactNode }) {
  return (
    <div style={{ display: "grid", gridTemplateRows: "auto 1fr", height: "100%" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "6px 8px", background: "var(--k-line)" }}>
        <button type="button" onClick={onBack} aria-label="Quay lại (nút Back của trình duyệt)" title="Quay lại"
          style={{ width: 28, height: 28, border: 0, borderRadius: 999, background: "var(--k-bg)", fontSize: 16, cursor: "pointer" }}>‹</button>
        <span style={{ flex: 1, padding: "4px 10px", borderRadius: 999, background: "var(--k-bg)", fontSize: 12, fontFamily: "ui-monospace, Menlo, monospace", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{url}</span>
      </div>
      <div style={{ padding: 14, display: "grid", gap: 8, alignContent: "start", background: "var(--k-bg)" }}>{children}</div>
    </div>
  );
}

function Schedule({ filter, item }: { filter: string; item: (f: (typeof FILTERS)[number]) => ReactNode }) {
  return (
    <>
      <h1 style={{ margin: 0, fontSize: 15 }}>Lịch đăng</h1>
      <div role="group" aria-label="Trạng thái bài" style={{ display: "flex", gap: 2, padding: 2, borderRadius: 8, background: "var(--k-soft)", justifySelf: "start" }}>{FILTERS.map(item)}</div>
      <ul className={k.list} style={{ gap: 4 }}>
        {POSTS.filter((p) => !filter || p.state === filter).map((p) => (
          <li key={p.title} style={{ padding: "6px 0", borderBottom: "1px solid var(--k-line)", fontSize: 13 }}>{p.title}</li>
        ))}
      </ul>
    </>
  );
}

const seg = (on: boolean) => ({ padding: "5px 10px", borderRadius: 6, border: 0, fontSize: 12, fontWeight: on ? 600 : 400, textDecoration: "none", color: "var(--k-fg)", background: on ? "var(--k-bg)" : "transparent", cursor: "pointer", boxShadow: on ? "0 1px 2px rgb(16 24 40 / .12)" : "none" });

function Overview() {
  return (
    <>
      <h1 style={{ margin: 0, fontSize: 15 }}>Tổng quan</h1>
      <p className={k.muted} style={{ margin: 0 }}>Back đưa ra khỏi Lịch đăng. Tab trạng thái vừa chọn đã mất.</p>
    </>
  );
}

/** Sai: tab trạng thái chỉ nằm trong state. URL không đổi, nên Back thoát luôn khỏi trang thay vì về tab trước. */
export function Wrong() {
  const h = useFakeHistory();
  const [filter, setFilter] = useState("");
  return (
    <Browser url={h.url} onBack={h.back}>
      {h.url === "/overview" ? <Overview /> : (
        <Schedule filter={filter} item={(f) => (
          <button key={f.key} type="button" onClick={() => setFilter(f.key)} style={seg(filter === f.key)}>{f.label}</button>
        )} />
      )}
    </Browser>
  );
}

/** Đúng: tab trạng thái là một phần của URL (?status=…). Mỗi lần đổi tạo một mục lịch sử; Back trả về tab trước. */
export function Right() {
  const h = useFakeHistory();
  const filter = new URLSearchParams(h.url.split("?")[1] ?? "").get("status") ?? "";
  return (
    <Browser url={h.url} onBack={h.back}>
      {h.url === "/overview" ? <Overview /> : (
        <Schedule filter={filter} item={(f) => (
          <a key={f.key} href={urlOf(f.key)} aria-current={filter === f.key ? "page" : undefined}
            onClick={(e) => { e.preventDefault(); if (filter !== f.key) h.push(urlOf(f.key)); }} style={seg(filter === f.key)}>{f.label}</a>
        )} />
      )}
    </Browser>
  );
}
```

Nguồn: [Baymard — 4 Design Patterns That Violate 'Back' Button UX Expectations](https://baymard.com/blog/back-button-expectations) · [NN/g — User Control and Freedom (Usability Heuristic #3)](https://www.nngroup.com/articles/user-control-and-freedom/)
