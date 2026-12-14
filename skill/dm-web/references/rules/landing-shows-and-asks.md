<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# landing-shows-and-asks — Trang giới thiệu: nói bằng hình, có nút ngay đó
Phong cách, chống na ná · Mẫu giải pháp UX (pattern) · nên

> Trên trang giới thiệu (marketing, landing), mỗi ý là một hình kèm vài chữ; chữ đầy đủ để ở trang con. Phần nào thuyết phục xong thì kết bằng lời mời và nút hành động chính ngay tại đó, cùng nhãn và cùng kiểu trên cả trang.

Người dùng: “Giảm chữ tăng giải thích bằng hình ảnh cho landing page”

- **Liên quan:** `illustration-beside-text`, `one-primary-action`, `no-dead-ends`, `consistent-placement`, `landing-entrance-once`


## Quy tắc
- Trên trang giới thiệu, **mỗi ý là một hình** (tranh vẽ hoặc ảnh chụp thật của sản phẩm) **kèm tên vài chữ**, thêm tối đa một câu ngắn.
- Chữ giải thích đầy đủ để ở **trang con** (trang tính năng, trang hỏi đáp), có link từ ý tương ứng.
- Phần nào **thuyết phục xong** (cách học, kết quả, bảng giá, lời khách hàng) thì kết bằng **một lời mời ngắn và nút hành động chính ngay bên dưới**, không bắt người đọc cuộn lên đầu trang tìm nút.
- Nút hành động chính **cùng nhãn, cùng kiểu** ở mọi phần của trang (vd. luôn "Học thử", nút đặc màu nhấn), theo `consistent-placement`; mỗi phần chỉ một nút chính (`one-primary-action`).
- Hình mang ý thì có `alt` nói ý đó; tên ý đã nằm ngay cạnh hình thì hình để `alt=""` hoặc `aria-hidden`.

## Vì sao
Người đọc trang giới thiệu lướt chứ không đọc, nên một hình kèm vài chữ truyền ý nhanh hơn cả đoạn văn. Đúng lúc vừa bị thuyết phục là lúc họ sẵn sàng bấm nhất; nếu phần đó không có nút, họ phải đi tìm và nhiều người bỏ đi luôn. Nút giống nhau trên cả trang thì người đọc nhận ra ngay đó là cùng một bước tiếp theo.

## Sai và đúng
**Sai:** Phần "Mỗi ngày học thế nào" gồm tiêu đề và ba đoạn văn dài, mỗi đoạn mở bằng "Nghe bài", "Nói lại", "Được chữa" rồi tới nhiều dòng chữ. Hết phần không có nút nào.
**Đúng:** Cùng phần đó. Ba ý thành ba ô, mỗi ô một hình nhỏ và tên "Nghe bài", "Nói lại", "Được chữa". Ngay dưới là lời mời "Thử một buổi xem sao" và nút "Học thử".
**Tại sao khác:** Lướt qua là hiểu cả ba ý, và đọc xong thì nút bắt đầu nằm ngay dưới mắt.

## Ngoại lệ
- Không mâu thuẫn với `illustration-beside-text`: quy tắc đó nói về minh hoạ trang trí trong app, phải phụ so với dữ liệu; ở đây hình chính là lời giải thích, nên hình đứng đầu ô và chữ chỉ là tên.
- Chỉ cho trang giới thiệu, landing, trang chủ công khai. Trong app làm việc người dùng đã biết sản phẩm, chữ rõ ràng và dữ liệu quan trọng hơn hình.
- Trang con, trang hỏi đáp, điều khoản là nơi để chữ đầy đủ: không ép thành hình.
- Phần chỉ để định hướng (menu, chân trang) không cần nút hành động chính.

## Cách kiểm
- Rà từng phần của trang giới thiệu: ý nào đang là đoạn văn trên hai câu thì đổi thành hình kèm tên vài chữ, chuyển phần chữ dài sang trang con.
- Đọc hết mỗi phần thuyết phục: ngay cuối phần có lời mời và nút hành động chính.
- So mọi nút hành động chính trên trang: cùng nhãn, cùng kiểu, cùng màu.
- Mỗi phần có tối đa một nút đặc.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useId, type ReactNode } from "react";
import { k } from "../demo-kit";

const stroke = { fill: "none", stroke: "var(--k-fg)", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;

/** Hình vẽ đơn giản cho từng ý; tên ý nằm ngay dưới nên hình là aria-hidden. */
const STEPS: { name: string; picture: ReactNode }[] = [
  {
    name: "Nghe bài",
    picture: (
      <>
        <path d="M14 30 V26 a10 10 0 0 1 20 0 V30" {...stroke} />
        <rect x={11} y={28} width={6} height={10} rx={2} fill="var(--k-accent)" />
        <rect x={31} y={28} width={6} height={10} rx={2} fill="var(--k-accent)" />
      </>
    ),
  },
  {
    name: "Nói lại",
    picture: (
      <>
        <path d="M10 14 h28 a4 4 0 0 1 4 4 v12 a4 4 0 0 1 -4 4 h-16 l-7 6 v-6 h-5 a4 4 0 0 1 -4 -4 v-12 a4 4 0 0 1 4 -4 z" {...stroke} />
        <rect x={15} y={21} width={18} height={3} rx={1.5} fill="var(--k-accent)" />
      </>
    ),
  },
  {
    name: "Được chữa",
    picture: (
      <>
        <rect x={12} y={8} width={24} height={32} rx={4} {...stroke} />
        <path d="M18 24 l5 5 l8 -10" {...stroke} stroke="var(--k-ok)" />
      </>
    ),
  },
];

/** Dòng chữ trừu tượng: đoạn văn dài, không cần đọc nội dung. */
function TextLines() {
  return (
    <span aria-hidden="true" style={{ display: "grid", gap: 4 }}>
      {[100, 92, 70].map((w) => <span key={w} style={{ display: "block", width: `${w}%`, height: 6, borderRadius: 3, background: "var(--k-line)" }} />)}
    </span>
  );
}

function Section({ id, children }: { id: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} style={{ padding: 14, display: "grid", gap: 10, alignContent: "start", height: "100%", boxSizing: "border-box" }}>
      <h2 id={id} style={{ margin: 0, fontSize: 16 }}>Mỗi ngày học thế nào</h2>
      {children}
    </section>
  );
}

/** Sai: ba ý viết thành ba đoạn văn dài; hết phần không có nút. */
export function Wrong() {
  const id = useId();
  return (
    <Section id={id}>
      {STEPS.map((s) => (
        <p key={s.name} style={{ margin: 0, display: "grid", gap: 4 }}>
          <strong style={{ fontSize: 13 }}>{s.name}</strong>
          <TextLines />
        </p>
      ))}
    </Section>
  );
}

/** Đúng: mỗi ý một hình + tên vài chữ; ngay dưới là lời mời và nút "Học thử". */
export function Right() {
  const id = useId();
  return (
    <Section id={id}>
      <ul className={k.list} style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
        {STEPS.map((s) => (
          <li key={s.name} className={k.card} style={{ display: "grid", justifyItems: "center", gap: 6, padding: "10px 6px" }}>
            <svg viewBox="0 0 48 48" width={48} height={48} aria-hidden="true">{s.picture}</svg>
            <strong style={{ fontSize: 13 }}>{s.name}</strong>
          </li>
        ))}
      </ul>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
        <span style={{ fontSize: 13 }}>Thử một buổi xem sao</span>
        <button type="button" className={k.btn}>Học thử</button>
      </div>
    </Section>
  );
}
```
