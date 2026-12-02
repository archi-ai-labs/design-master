<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# error-state-retry — Tải lỗi thì có nút Thử lại, giữ phần đã tải
Phản hồi & trạng thái · Mẫu giải pháp UX (pattern) · nên

> Một phần trang tải lỗi thì chỉ phần đó báo lỗi, ngay tại chỗ: nói bằng lời thường cái gì chưa tải được, kèm nút "Thử lại" tải lại đúng phần đó. Các phần đã tải giữ nguyên, không thay cả trang bằng trang lỗi.

- **Liên quan:** `skeleton-matches-layout`, `hide-empty-sections`, `plain-words`, `helpful-error-messages`, `red-means-danger`, `success-fades-error-stays`, `content-fade-in`

## Quy tắc
- Lỗi khoanh đúng **phần** bị lỗi (thẻ, khối, bảng). Phần khác đã tải xong giữ nguyên và dùng được.
- Chỗ lỗi gồm: icon ⚠ đỏ, câu lời thường nói cái gì chưa tải được và nên làm gì ("Chưa tải được bình luận mới. Kiểm tra mạng rồi thử lại."), nút **"Thử lại"**.
- "Thử lại" chỉ tải lại phần lỗi, hiện skeleton của phần đó trong lúc tải (`skeleton-matches-layout`).
- Phần đã có dữ liệu cũ mà lần cập nhật sau lỗi: giữ dữ liệu cũ, thêm một dòng "Chưa cập nhật được, đang hiện dữ liệu lúc 09:05" kèm "Thử lại".
- Không hiện mã lỗi, "Error 500", "Request failed" (`plain-words`); mã hỗ trợ nếu cần thì để nhỏ, phụ.
- Thử lại nhiều lần vẫn lỗi: thêm đường khác (liên hệ hỗ trợ, quay lại sau).
- Một phần tải lỗi **không phải** phần rỗng: không được ẩn nó đi theo `hide-empty-sections`, vì người dùng sẽ tưởng không có dữ liệu.

## Vì sao
Người dùng cần biết phần nào hỏng và có một bước để thoát ra, thay vì mất luôn cả trang đang dùng được. Heuristic số 9 của NN/g yêu cầu thông báo lỗi nói rõ vấn đề và gợi ý cách khắc phục; NN/g cũng ghi chỉ nêu vấn đề là chưa đủ, phải đưa cách sửa. Với lỗi tải, cách sửa người dùng tự làm được thường là thử lại, nên nút Thử lại là bước khắc phục đó; GOV.UK cũng bảo nói rõ người dùng làm gì tiếp ("thử lại sau").

## Sai và đúng
**Sai:** Khối "Bình luận mới" tải lỗi làm cả khung thành dòng "Đã xảy ra lỗi." Lịch đăng tuần này vừa tải xong cũng biến mất, và không có nút nào để thử lại.
**Đúng:** "Lịch đăng tuần này" vẫn hiện đủ. Chỉ khối "Bình luận mới" hiện ⚠ "Chưa tải được bình luận mới. Kiểm tra mạng rồi thử lại." cùng nút "Thử lại". Bấm vào: khối hiện skeleton rồi ra hai bình luận.
**Tại sao khác:** Một chỗ hỏng chỉ ảnh hưởng đúng chỗ đó. Người dùng biết cái gì thiếu và sửa được bằng một cú bấm, không phải tải lại cả trang.

## Ngoại lệ
- Cả trang không tải được gì (mất mạng ngay từ đầu, máy chủ sập): dùng trang lỗi toàn trang, vẫn bằng lời thường và vẫn có "Thử lại".
- Lỗi không thể tự hết khi thử lại (không có quyền xem, kênh đã bị gỡ): không hiện "Thử lại"; nói rõ lý do và việc cần làm ("Kết nối lại Facebook").

## Cách kiểm
- Chặn một API bằng DevTools (Network → Block request URL), tải trang: chỉ khối dùng API đó báo lỗi; các khối khác vẫn hiện.
- Đọc câu lỗi: không có mã lỗi, nói rõ cái gì chưa tải được.
- Bỏ chặn, bấm "Thử lại": chỉ khối đó tải lại, có skeleton, rồi hiện dữ liệu.
- Chặn lại và bấm "Thử lại" vài lần: khối vẫn báo lỗi, trang không vỡ.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useEffect, useId, useState } from "react";
import { k } from "../demo-kit";

const RED = "var(--k-danger)";
const RETRY_MS = 1200;
const POSTS = [
  { title: "Ra mắt khoá IELTS", when: "Thứ 2 · 19:30" },
  { title: "Video hậu trường lớp học", when: "Thứ 4 · 20:00" },
];
const COMMENTS = [
  { who: "Minh Anh", text: "Lớp tối có còn chỗ không ạ?" },
  { who: "Hoàng Nam", text: "Cho mình xin lịch học thử." },
];
const box = { display: "grid", gap: 6, padding: "10px 12px" } as const;
const head = { margin: 0, fontSize: 13, fontWeight: 700 } as const;
const line = { display: "flex", justifyContent: "space-between", gap: 8, fontSize: 13 } as const;

function Schedule() {
  const id = useId();
  return (
    <section className={k.card} aria-labelledby={id} style={box}>
      <h2 id={id} style={head}>Lịch đăng tuần này</h2>
      {POSTS.map((p) => <div key={p.title} style={line}><span>{p.title}</span><span style={{ color: "var(--k-muted)", fontSize: 12 }}>{p.when}</span></div>)}
    </section>
  );
}

/** Sai: một khối lỗi làm cả khung thành "Đã xảy ra lỗi.", mất cả phần đã tải, không có cách thử lại. */
export function Wrong() {
  return (
    <div style={{ height: "100%", display: "grid", placeItems: "center", padding: 16, boxSizing: "border-box" }}>
      <p role="alert" style={{ margin: 0, color: "var(--k-muted)" }}>Đã xảy ra lỗi.</p>
    </div>
  );
}

/** Đúng: phần đã tải giữ nguyên; chỉ khối lỗi báo tại chỗ bằng lời thường + nút Thử lại tải lại đúng khối đó. */
export function Right() {
  const id = useId();
  const [state, setState] = useState<"error" | "loading" | "ok">("error");
  useEffect(() => {
    if (state !== "loading") return;
    const t = setTimeout(() => setState("ok"), RETRY_MS);
    return () => clearTimeout(t);
  }, [state]);
  const bar = (w: number) => <span style={{ display: "block", width: w, height: 10, borderRadius: 4, background: "#dcdfe5" }} />;

  return (
    <div style={{ padding: 14, display: "grid", gap: 10, alignContent: "start" }}>
      <Schedule />
      <section className={k.card} aria-labelledby={id} aria-busy={state === "loading"} style={{ ...box, minHeight: 92, boxSizing: "border-box" }}>
        <h2 id={id} style={head}>Bình luận mới</h2>
        {state === "error" && (
          <div role="alert" style={{ display: "grid", gap: 8 }}>
            <p style={{ margin: 0, fontSize: 13, display: "flex", gap: 6 }}>
              <span aria-hidden="true" style={{ color: RED }}>⚠</span>
              <span>Chưa tải được bình luận mới. Kiểm tra mạng rồi thử lại.</span>
            </p>
            <div><button type="button" className={k.btnGhost} style={{ padding: "6px 12px", fontSize: 13 }} onClick={() => setState("loading")}><span aria-hidden="true">↻</span> Thử lại</button></div>
          </div>
        )}
        {state === "loading" && (
          <div aria-hidden="true" style={{ display: "grid", gap: 10, paddingTop: 4 }}>
            <span style={{ display: "flex", gap: 8 }}>{bar(70)}{bar(170)}</span>
            <span style={{ display: "flex", gap: 8 }}>{bar(70)}{bar(140)}</span>
          </div>
        )}
        {state === "ok" && COMMENTS.map((c) => (
          <div key={c.who} style={line}><span><b>{c.who}:</b> {c.text}</span></div>
        ))}
      </section>
    </div>
  );
}
```

Nguồn: [NN/g — 10 Usability Heuristics (#9 Help users recognize, diagnose, and recover from errors)](https://www.nngroup.com/articles/ten-usability-heuristics/) · [NN/g — Error-Message Guidelines: offer constructive advice](https://www.nngroup.com/articles/error-message-guidelines/) · [GOV.UK Design System — Problem with the service pages](https://design-system.service.gov.uk/patterns/problem-with-the-service-pages/)
