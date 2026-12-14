<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# ellipsis-char — Dấu "…" một ký tự, đặt cuối lệnh còn hỏi thêm
Ngôn ngữ & chữ · Nội dung & chữ (content design) · nên

> Dùng ký tự "…" (U+2026), không gõ ba dấu chấm. Mục trong menu mà bấm vào còn phải nhập hay chọn thêm mới xong việc thì kết thúc bằng "…" ("Đổi tên…"); lệnh chạy ngay, chỉ mở chỗ xem, hay nút trên trang thì không.

- **Liên quan:** `action-button-labels`, `busy-submit`, `truncate-with-full-text`, `confirm-delete-and-edit`, `icon-first`, `sentence-case`


## Quy tắc
- Mọi chỗ cần dấu lửng dùng **một ký tự** `…` (U+2026), không dùng `...` ba dấu chấm.
- Mục trong menu (menu ⋯, menu chuột phải, menu thả xuống của nút) mà bấm vào mở bước hỏi thêm thông tin trước khi làm (gõ tên mới, chọn nơi chuyển tới, chọn định dạng xuất): kết thúc bằng `…`. VD: "Đổi tên…", "Chuyển sang chiến dịch…", "Xuất báo cáo…".
- Nút đứng trên trang không thêm `…`, kể cả nút mở form nhập hay form tạo mới ("Cập nhật số liệu" của `entry-form-in-dialog`, "＋ Tạo bài", "Thêm kênh"): chữ trên nút giữ đúng như các quy tắc nút.
- Lệnh làm ngay (Sao chép liên kết, Nhân bản) hoặc chỉ mở chỗ để xem (Xem lịch sử, Cài đặt, Chi tiết): **không** có `…`, kể cả khi nó mở cửa sổ mới (theo Microsoft).
- Mục mở menu con: không có `…`; mũi tên › đã nói còn bước chọn.
- Nút Xoá, Lưu chỉ mở dialog xác nhận theo `confirm-delete-and-edit`: không thêm `…`, để chữ trên nút gọn và giống nhau ở mọi nơi.
- Nút chỉ có icon (`icon-first`): không áp dụng; `aria-label` cũng không cần `…`.
- Trạng thái đang làm viết "Đang lưu…", "Đang tải…" (cùng ký tự), theo `busy-submit`.
- Không áp cho placeholder: placeholder theo `example-placeholder`.

## Vì sao
Dấu "…" cuối lệnh báo trước rằng bấm vào chưa làm ngay, người dùng còn được chọn tiếp hoặc huỷ, nên họ dám bấm thử. Microsoft ghi lệnh cần thêm thông tin mới có dấu lửng, còn lệnh chỉ mở cửa sổ để xem thì không. Dùng một ký tự "…" thay cho ba dấu chấm là yêu cầu của Vercel, để mọi chữ trong sản phẩm viết dấu lửng cùng một kiểu.

## Sai và đúng
**Sai:** Menu ⋯ của bài "Ra mắt khoá IELTS": "Đổi tên" không có dấu lửng dù mở ô gõ tên mới; "Chuyển sang chiến dịch..." gõ ba dấu chấm; "Sao chép liên kết..." và "Xem lịch sử..." có dấu lửng dù làm ngay hoặc chỉ để xem.
**Đúng:** Cùng menu: "Đổi tên…" và "Chuyển sang chiến dịch…" kết thúc bằng một ký tự "…"; "Sao chép liên kết" và "Xem lịch sử" không có dấu lửng.
**Tại sao khác:** Nhìn menu là biết lệnh nào làm ngay, lệnh nào còn hỏi thêm. Dấu lửng chỉ xuất hiện ở đúng chỗ có bước tiếp, nên nó mang nghĩa.

## Ngoại lệ
- Chữ bị cắt do thiếu chỗ: để CSS `text-overflow: ellipsis` tự vẽ dấu, xem đủ chữ theo `truncate-with-full-text`.
- Nội dung do người dùng gõ (tiêu đề bài, bình luận) giữ nguyên như họ gõ.

## Cách kiểm
- Tìm `...` trong chuỗi giao diện và file dịch: thay hết bằng `…`.
- Mở từng menu: mục nào mở bước nhập hay chọn thêm thì có `…`; mục làm ngay, mục chỉ để xem, mục có menu con thì không.
- Xem nút trạng thái đang làm: chữ "Đang …" dùng đúng ký tự `…`.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { k } from "../demo-kit";

type Item = { icon: string; label: string };

/** Menu ⋯ của một bài, đang mở. Hai bản cùng 4 lệnh, chỉ khác dấu lửng. */
function PostMenu({ items }: { items: Item[] }) {
  return (
    <div style={{ padding: 16, display: "grid", gap: 8, alignContent: "start" }}>
      <div className={k.card} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 12px" }}>
        <span style={{ fontWeight: 600 }}>Ra mắt khoá IELTS</span>
        <button type="button" aria-label="Thao tác với bài Ra mắt khoá IELTS" aria-haspopup="menu" aria-expanded="true"
          style={{ border: 0, background: "var(--k-soft)", borderRadius: 6, width: 30, height: 26, cursor: "pointer", fontSize: 16 }}>⋯</button>
      </div>
      <ul role="menu" aria-label="Thao tác với bài" className={k.panel}
        style={{ listStyle: "none", margin: 0, padding: 4, justifySelf: "end", width: 230 }}>
        {items.map((it) => (
          <li key={it.label} role="none">
            <button type="button" role="menuitem"
              style={{ all: "unset", boxSizing: "border-box", width: "100%", display: "flex", gap: 10, padding: "8px 10px", borderRadius: 6, cursor: "pointer", fontSize: 14 }}>
              <span aria-hidden="true" style={{ width: 18, textAlign: "center" }}>{it.icon}</span>
              {it.label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Sai: thiếu "…" ở lệnh còn hỏi thêm, gõ "..." ba dấu chấm, và thêm dấu lửng cho lệnh làm ngay. */
export function Wrong() {
  return (
    <PostMenu items={[
      { icon: "✎", label: "Đổi tên" },
      { icon: "⇄", label: "Chuyển sang chiến dịch..." },
      { icon: "🔗", label: "Sao chép liên kết..." },
      { icon: "◷", label: "Xem lịch sử..." },
    ]} />
  );
}

/** Đúng: "…" một ký tự, chỉ ở lệnh mở bước nhập/chọn thêm. */
export function Right() {
  return (
    <PostMenu items={[
      { icon: "✎", label: "Đổi tên…" },
      { icon: "⇄", label: "Chuyển sang chiến dịch…" },
      { icon: "🔗", label: "Sao chép liên kết" },
      { icon: "◷", label: "Xem lịch sử" },
    ]} />
  );
}
```

Nguồn: [Vercel Web Interface Guidelines (commit 434b7f9)](https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/AGENTS.md) · [Microsoft — Windows UX Guidelines: Menus (Using ellipses)](https://learn.microsoft.com/en-us/windows/win32/uxguide/cmd-menus)
