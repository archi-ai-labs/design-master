<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# home-says-what-next — Trang đầu của app nói giờ làm gì
Trang & tab · Mẫu giải pháp UX (pattern) · bắt buộc

> Màn hình đầu tiên của app đã đăng nhập trả lời “giờ nên làm gì” trước: việc nên làm tiếp, kèm lý do và một nút làm ngay; sau đó mới tới số liệu chính, rồi danh sách. Không mở đầu bằng lời chào hay các ô số liệu.

Người dùng: “Sao tôi nhìn giao diện thành viên chả có gì nữa vậy / cần nhiều gợi ý cái nhìn tổng quan hơn”

- **Liên quan:** `analytics-order`, `no-dead-ends`, `one-primary-action`, `attention-is-warm`, `content-earns-space`


## Quy tắc
- Màn hình đầu tiên sau khi đăng nhập (trang chủ, tổng quan của thành viên hay quản trị) xếp từ trên xuống: **việc nên làm tiếp → số liệu chính → danh sách**.
- Việc nên làm tiếp là **một thẻ ở trên cùng**: tên việc, **lý do** nên làm bây giờ (vd. "Chiều nay tới giờ đăng"), và **một nút** làm ngay việc đó (`one-primary-action`).
- Chọn việc theo thứ tự: việc đang chờ chính người dùng xử lý, việc sắp tới hạn, rồi bước tiếp theo của việc đang dở. Không còn việc gì thì thẻ nói vậy và chỉ lối đi tiếp (`no-dead-ends`).
- Số liệu chính đứng sau thẻ việc, gọn một hàng; danh sách (gần đây, sắp tới) ở dưới cùng.
- Không mở đầu bằng lời chào to hay một hàng ô số liệu: người dùng phải tự đoán từ số liệu xem nên làm gì.
- Thẻ việc dùng nền trung tính và nút chính; nếu tô màu trạng thái chờ thì dùng cam theo `attention-is-warm`.

## Vì sao
Người dùng mở app là để làm việc, nên câu đầu tiên họ cần trả lời là "giờ làm gì". Một trang đầu chỉ có lời chào và vài ô số liệu bắt họ tự dò từng mục để tìm việc, và khi số liệu còn ít thì trang trông trống, như chưa có gì. Đưa việc nên làm lên đầu kèm lý do và nút bấm thì ngay cả trang chưa nhiều dữ liệu vẫn có một hướng đi rõ.

## Sai và đúng
**Sai:** Trang đầu mở bằng lời chào "Chào buổi sáng, Lan", tiếp theo là ba ô cao "Chờ duyệt", "Đã lên lịch", "Đã đăng" chỉ có nhãn và thanh xám, dưới cùng là danh sách bài gần đây, trong đó bài "Chờ duyệt" chỉ là một dòng như bài khác.
**Đúng:** Cùng trang. Trên cùng là thẻ "Duyệt bài đang chờ" với lý do "Chiều nay tới giờ đăng" và nút "Duyệt". Ba ô số liệu thu thành một hàng thấp ngay dưới, danh sách bài gần đây ở cuối.
**Tại sao khác:** Nhìn vào là biết việc cần làm và vì sao, bấm một lần là làm; số liệu và danh sách vẫn còn, chỉ xếp sau.

## Ngoại lệ
- App một việc duy nhất (trình soạn thảo, máy tính, trình phát): màn đầu chính là chỗ làm việc đó, không cần thẻ việc nên làm.
- Trang phân tích có thứ tự riêng theo `analytics-order` (insight → số chính → biểu đồ); quy tắc này cho màn hình đầu tiên của app, không phải trang báo cáo.

## Cách kiểm
- Mở màn hình đầu tiên sau đăng nhập: thứ đầu tiên thấy là một việc nên làm, có lý do và có nút làm ngay.
- Bấm nút đó: đi thẳng tới đúng việc, không qua trang trung gian.
- Thử với tài khoản không còn việc chờ: thẻ nói rõ không còn việc và có một lối đi tiếp.
- Thứ tự từ trên xuống là việc nên làm, số liệu chính, danh sách; không có lời chào hay hàng ô số liệu đứng trên thẻ việc.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useId } from "react";
import { k } from "../demo-kit";

const FIGURES = ["Chờ duyệt", "Đã lên lịch", "Đã đăng"];
const POSTS = [
  { title: "Khai giảng lớp hè", status: "Chờ duyệt", waiting: true },
  { title: "Mẹo học từ vựng", status: "Đã đăng", waiting: false },
];

const wrap = { padding: 12, display: "grid", gap: 10, alignContent: "start", height: "100%", boxSizing: "border-box", overflow: "hidden" } as const;
/** Thanh xám đứng thay cho con số: demo không hiện số trông như dữ liệu thật. */
const bar = { display: "block", width: 36, height: 10, borderRadius: 4, background: "var(--k-line)" } as const;

function Figures({ tall }: { tall: boolean }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
      {FIGURES.map((label) => (
        <div key={label} className={k.card} style={{ display: "grid", gap: 6, alignContent: "start", padding: "8px 10px", minHeight: tall ? 72 : 0, boxSizing: "border-box" }}>
          <span className={k.muted} style={{ fontSize: 12 }}>{label}</span>
          <span aria-hidden="true" style={bar} />
        </div>
      ))}
    </div>
  );
}

function Posts() {
  return (
    <ul className={k.list}>
      {POSTS.map((p) => (
        <li key={p.title} className={k.card} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 12px" }}>
          <span style={{ fontSize: 13 }}>{p.title}</span>
          <span className={k.badge} style={{ fontSize: 12, height: 22, padding: "0 8px", ...(p.waiting ? { background: "var(--k-warn-soft)", color: "var(--k-fg)" } : { background: "var(--k-soft)", color: "var(--k-muted)" }) }}>{p.status}</span>
        </li>
      ))}
    </ul>
  );
}

/** Sai: lời chào, ba ô số liệu cao chỉ có nhãn, danh sách; bài chờ duyệt lẫn trong danh sách. */
export function Wrong() {
  const id = useId();
  return (
    <section aria-labelledby={id} style={wrap}>
      <h2 id={id} style={{ margin: 0, fontSize: 18 }}>Chào buổi sáng, Lan</h2>
      <Figures tall />
      <Posts />
    </section>
  );
}

/** Đúng: thẻ việc nên làm (lý do + nút "Duyệt") trên cùng, rồi hàng số liệu thấp, rồi danh sách. */
export function Right() {
  const id = useId();
  return (
    <section aria-labelledby={id} style={wrap}>
      <div className={k.card} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, padding: "10px 12px" }}>
        <div style={{ display: "grid", gap: 2 }}>
          <h2 id={id} style={{ margin: 0, fontSize: 15 }}>Duyệt bài đang chờ</h2>
          <span className={k.muted} style={{ fontSize: 12 }}>Chiều nay tới giờ đăng</span>
        </div>
        <button type="button" className={k.btn}>Duyệt</button>
      </div>
      <Figures tall={false} />
      <Posts />
    </section>
  );
}
```
