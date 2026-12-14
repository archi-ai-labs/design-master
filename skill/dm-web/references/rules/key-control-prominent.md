<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# key-control-prominent — Điều khiển quan trọng nhất trang phải trông quan trọng
Thứ bậc & định hướng · Mẫu giải pháp UX (pattern) · bắt buộc

> Điều khiển quan trọng nhất trang (vd. trạng thái trong luồng duyệt) phải nổi bật, có nhãn, nhóm với hành động liên quan (duyệt, bước tiếp). Không phải dropdown trơn đứng một mình.

- **Liên quan:** `attention-is-warm`, `control-beside-target`, `no-extra-control-row`, `attention-budget`


## Quy tắc
Mỗi trang có một điều khiển quyết định công việc tiếp theo (ví dụ trang chi tiết bài: trạng thái trong luồng duyệt). Điều khiển đó phải:
- **nổi bật**: là một khối riêng ở đầu nội dung, trạng thái hiện to và có màu theo nghĩa (chờ duyệt là cam);
- **có nhãn**: "Trạng thái duyệt", không để người dùng tự đoán ô đó là gì;
- **nhóm với hành động liên quan**: "Duyệt bài", "Yêu cầu sửa", và sau khi duyệt là bước tiếp ("Lên lịch đăng →"), nằm cùng khối với trạng thái.

Không dùng một dropdown trơn, không nhãn, đứng một mình ở góc trang cho điều khiển này. Khối được nhóm bằng `role="group"` có `aria-labelledby` trỏ tới nhãn; trạng thái đổi được báo qua `aria-live`.

## Vì sao
Người dùng mở trang chi tiết bài phần lớn là để làm đúng một việc: duyệt hoặc trả về. Nếu việc đó nằm trong một dropdown nhỏ ở góc, trông y như mọi ô chọn khác, người dùng phải tìm nó, phải biết rằng "duyệt" nghĩa là đổi giá trị dropdown, và sau khi đổi thì không biết bước tiếp là gì. Khi trạng thái và các hành động nằm chung một khối nổi bật, trang tự nói: đây là việc cần làm, và đây là bước sau đó.

## Sai và đúng
**Sai:** Cạnh tiêu đề "Bài ra mắt khoá học" là một dropdown nhỏ "Chờ duyệt ▾", không nhãn. Muốn duyệt phải mở dropdown và chọn "Đã duyệt". Duyệt xong không có gợi ý bước tiếp.
**Đúng:** Dưới tiêu đề là khối viền cam: nhãn "Trạng thái duyệt", huy hiệu lớn "Chờ duyệt", ngay dưới là "Yêu cầu sửa" và "✓ Duyệt bài". Bấm duyệt thì trạng thái thành "Đã duyệt" và nút bước tiếp "Lên lịch đăng →" hiện ngay tại chỗ.
**Tại sao khác:** Việc quan trọng nhất trang là thứ nổi nhất trang. Hành động là động từ rõ ràng ("Duyệt bài") chứ không phải chọn giá trị, và bước tiếp theo xuất hiện ngay chỗ người dùng đang nhìn.

## Ngoại lệ
- Trang không có luồng công việc (trang chỉ xem, trang cài đặt) thì không cần khối nổi bật như vậy.
- Trạng thái có nhiều giá trị ngang hàng, không có thứ tự (ví dụ chọn kênh) thì dùng dropdown bình thường, xem `custom-dropdown`.
- Chuyển sang trạng thái khó quay lại (ví dụ "Đã huỷ") vẫn phải hỏi xác nhận, xem `confirm-delete-and-edit`.

## Cách kiểm
- Mỗi trang: chỉ ra điều khiển quan trọng nhất. Nó có phải thứ nổi bật nhất trong nội dung không? Có nhãn không?
- Hành động liên quan (duyệt, trả về, bước tiếp) nằm cùng khối với nó, không rải ở chỗ khác.
- Sau khi bấm hành động chính, bước tiếp theo hiện ra ngay trong khối đó.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useId, useState, type ReactNode } from "react";
import { k } from "../demo-kit";

type Status = "Chờ duyệt" | "Đã duyệt" | "Cần sửa";
const STATUSES: Status[] = ["Chờ duyệt", "Đã duyệt", "Cần sửa"];
const TONE: Record<Status, { background: string; color: string }> = {
  "Chờ duyệt": { background: "var(--k-warn-soft)", color: "var(--k-warn)" },
  "Đã duyệt": { background: "var(--k-soft)", color: "var(--k-fg)" },
  "Cần sửa": { background: "var(--k-soft)", color: "var(--k-fg)" },
};

function Page({ head, children }: { head?: ReactNode; children?: ReactNode }) {
  return (
    <div style={{ padding: 16, display: "grid", gap: 10, alignContent: "start" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <strong style={{ fontSize: 17, flex: 1 }}>Bài ra mắt khoá học</strong>
        {head}
      </div>
      {children}
      <div className={k.card} style={{ display: "grid", gap: 4 }}>
        <span style={{ fontSize: 13 }}>Khai giảng khoá IELTS 6.5+ ngày 15/12. Đăng ký sớm nhận giáo trình miễn phí!</span>
        <span className={k.muted}>Facebook · Thứ 2, 09:00</span>
      </div>
    </div>
  );
}

/** Sai: trạng thái duyệt — điều khiển quan trọng nhất trang — là một dropdown trơn, không nhãn, đứng một mình ở góc. */
export function Wrong() {
  const id = useId();
  const [status, setStatus] = useState<Status>("Chờ duyệt");
  const [open, setOpen] = useState(false);
  return (
    <Page head={
      <span style={{ position: "relative" }}>
        <button type="button" aria-haspopup="listbox" aria-expanded={open} aria-controls={`${id}-l`} onClick={() => setOpen((o) => !o)}
          onKeyDown={(e) => { if (e.key === "Escape") setOpen(false); }}
          style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "4px 8px", border: "1px solid var(--k-line)", borderRadius: 6, background: "var(--k-bg)", color: "var(--k-fg)", font: "inherit", fontSize: 12, cursor: "pointer" }}>
          {status} <span aria-hidden="true">▾</span>
        </button>
        {open && (
          <ul id={`${id}-l`} role="listbox" className={k.panel} style={{ position: "absolute", right: 0, top: "calc(100% + 4px)", margin: 0, padding: 4, listStyle: "none", width: 120, zIndex: 3 }}>
            {STATUSES.map((s) => (
              <li key={s} role="option" aria-selected={s === status} onClick={() => { setStatus(s); setOpen(false); }}
                style={{ padding: "6px 8px", borderRadius: 6, fontSize: 13, cursor: "pointer" }}>{s}</li>
            ))}
          </ul>
        )}
      </span>
    } />
  );
}

/** Đúng: trạng thái là khối nổi bật, có nhãn, nhóm với hành động duyệt và bước tiếp theo. */
export function Right() {
  const id = useId();
  const [status, setStatus] = useState<Status>("Chờ duyệt");
  const pending = status === "Chờ duyệt";
  return (
    <Page>
      <section role="group" aria-labelledby={`${id}-l`} className={k.card}
        style={{ display: "grid", gap: 8, borderColor: pending ? "var(--k-warn)" : "var(--k-line)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span id={`${id}-l`} style={{ fontSize: 13, fontWeight: 600 }}>Trạng thái duyệt</span>
          <span aria-live="polite" style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "3px 10px", borderRadius: 999, fontSize: 14, fontWeight: 700, ...TONE[status] }}>
            {status === "Đã duyệt" && <span aria-hidden="true" style={{ width: 8, height: 8, borderRadius: 999, background: "var(--k-ok)" }} />}
            {status}
          </span>
        </div>
        <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
          {pending ? (
            <>
              <button type="button" className={k.btnGhost} style={{ padding: "8px 12px", fontSize: 13 }} onClick={() => setStatus("Cần sửa")}>Yêu cầu sửa</button>
              <button type="button" className={k.btn} style={{ padding: "8px 12px", fontSize: 13, background: "var(--k-fg)" }} onClick={() => setStatus("Đã duyệt")}><span aria-hidden="true">✓</span> Duyệt bài</button>
            </>
          ) : (
            <>
              <button type="button" className={k.btnGhost} style={{ padding: "8px 12px", fontSize: 13 }} onClick={() => setStatus("Chờ duyệt")}>Hoàn tác</button>
              {status === "Đã duyệt" && <button type="button" className={k.btn} style={{ padding: "8px 12px", fontSize: 13, background: "var(--k-fg)" }}>Lên lịch đăng <span aria-hidden="true">→</span></button>}
            </>
          )}
        </div>
      </section>
    </Page>
  );
}
```
