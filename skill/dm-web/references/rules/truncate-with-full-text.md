<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# truncate-with-full-text — Chữ bị cắt thì xem được đầy đủ, ưu tiên xuống dòng
Ngôn ngữ & chữ · Mẫu giải pháp UX (pattern) · nên

> Có chỗ thì cho chữ dài xuống tối đa 2 dòng thay vì cắt. Chữ vẫn bị cắt bằng … thì xem được đầy đủ khi rê chuột và khi focus bằng bàn phím. Không cắt mất phần chữ dùng để phân biệt các mục với nhau.

- **Liên quan:** `readable-line-length`, `reflow-320`, `keyboard-reachable`, `visible-focus`, `link-vs-button`, `tooltip-delay`


- **Nằm trong quy tắc gộp:** `text-fits`

## Quy tắc
- Tên dài trong danh sách, bảng, thẻ: cho xuống dòng, tối đa **2 dòng** (`display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden`, vì `line-clamp` chuẩn chưa chạy ở mọi trình duyệt). Chỉ cắt một dòng khi chỗ thật sự không đủ (ô bảng dày đặc, chip).
- Cắt thì đặt dấu **…** đúng chỗ bị cắt, không để chữ bị xén ngang.
- Chữ bị cắt phải xem được đầy đủ bằng **cả** rê chuột **và** focus bàn phím. Thứ chứa nó (link, nút, ô bảng) phải nhận focus được.
- Ô hiện chữ đầy đủ theo WCAG 1.4.13: rê chuột vào ô đó không làm nó biến mất, Esc đóng được, ở yên tới khi rời chuột hoặc focus.
- Không dựa vào `title` để hiện chữ đầy đủ: nó không hiện khi focus bằng bàn phím và không hiện trên màn cảm ứng.
- Chỉ hiện ô chữ đầy đủ khi chữ thực sự bị cắt.
- Các mục trùng phần đầu (cùng tên chiến dịch, khác nhóm hay khác đợt): phần khác nhau phải còn thấy. Cho xuống dòng, cắt ở giữa ("Black Friday… – Hà Nội"), hoặc tách phần khác nhau thành dòng phụ.
- Cắt bằng CSS (`line-clamp`, `text-overflow`): chữ đầy đủ vẫn nằm trong DOM. Tự cắt chuỗi bằng JS: đặt chữ đầy đủ vào `aria-label` hoặc phần ẩn cho trình đọc màn hình.

## Vì sao
Tên bị cắt mà không mở ra được thì người dùng phải đoán, và chọn nhầm khi hai mục chỉ khác nhau ở đoạn bị cắt. WCAG 1.4.13 đặt yêu cầu cho nội dung hiện khi rê chuột hoặc focus: đóng được, rê vào được, không tự biến mất. `title` của trình duyệt nằm ngoài tiêu chí đó và không mở được bằng bàn phím. Xuống 2 dòng thường đủ cho tên dài mà vẫn giữ hàng gọn.

## Sai và đúng
**Sai:** Cột "Chiến dịch" chỉ một dòng, cắt bằng …: hai dòng đầu cùng hiện "Black Friday 2026 – ưu đãi họ…", không biết đâu là Hà Nội, đâu là TP.HCM. Tên đầy đủ chỉ nằm trong `title`, rê chuột trong demo không hiện gì, Tab tới cũng không.
**Đúng:** Cùng ba chiến dịch, tên xuống 2 dòng nên thấy đủ "…nhóm Hà Nội" và "…nhóm TP.HCM". Tên thứ ba dài hơn 2 dòng thì cắt bằng …, rê chuột hoặc Tab tới đều hiện ô chữ đầy đủ.
**Tại sao khác:** Phần phân biệt các mục luôn thấy được mà không cần thao tác. Tên nào vẫn bị cắt thì mở ra được bằng cả chuột lẫn bàn phím.

## Ngoại lệ
- Đoạn văn dài có trang chi tiết riêng (mô tả, ghi chú): cắt kèm link "Xem thêm" hoặc mở trang chi tiết, không cần ô chữ đầy đủ.
- Đường dẫn, tên tệp dài: cắt ở giữa, giữ đầu và đuôi (phần mở rộng tệp).
- Màn cảm ứng không có rê chuột: chạm mở trang chi tiết, hoặc cho xuống dòng đầy đủ.

## Cách kiểm
- Thu hẹp cửa sổ: tên dài xuống tối đa 2 dòng trước khi bị cắt.
- Tìm hai mục có tên giống nhau phần đầu: phần khác nhau vẫn thấy.
- Rê chuột vào tên bị cắt: hiện chữ đầy đủ. Rê chuột vào ô đó: ô không biến mất.
- Nhấn Tab tới tên bị cắt: cũng hiện chữ đầy đủ. Nhấn Esc: ô đóng, focus vẫn ở chỗ cũ.
- Tên không bị cắt: rê chuột không hiện ô thừa.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactElement } from "react";

const ROWS = [
  { id: "1", name: "Black Friday 2026 – ưu đãi học phí nhóm Hà Nội", ch: { mark: "f", color: "#1877f2", label: "Facebook" } },
  { id: "2", name: "Black Friday 2026 – ưu đãi học phí nhóm TP.HCM", ch: { mark: "f", color: "#1877f2", label: "Facebook" } },
  { id: "3", name: "Ra mắt khoá Canva nâng cao cho giáo viên tiểu học, đợt 2 tháng 12/2026 tại ba cơ sở", ch: { mark: "Z", color: "#0068ff", label: "Zalo" } },
];

const table = { width: "100%", borderCollapse: "collapse", fontSize: 13, background: "var(--k-bg)" } as const;
const th = { textAlign: "left", fontSize: 12, color: "var(--k-muted)", fontWeight: 600, padding: "8px 10px", borderBottom: "1px solid var(--k-line)" } as const;
const td = { padding: "8px 10px", borderBottom: "1px solid var(--k-line)", verticalAlign: "top" } as const;
const link = { color: "var(--k-fg)", textDecoration: "none", fontWeight: 500 } as const;

function Channel({ ch }: { ch: (typeof ROWS)[number]["ch"] }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 6, whiteSpace: "nowrap" }}>
      <span aria-hidden="true" style={{ width: 18, height: 18, borderRadius: 5, background: ch.color, color: "#fff", display: "inline-grid", placeItems: "center", fontSize: 11, fontWeight: 700 }}>{ch.mark}</span>
      {ch.label}
    </span>
  );
}

function Table({ Name }: { Name: (p: { row: (typeof ROWS)[number] }) => ReactElement }) {
  return (
    <div style={{ padding: 12 }}>
      <table style={table}>
        <thead><tr><th style={{ ...th, width: "68%" }}>Chiến dịch</th><th style={th}>Kênh</th></tr></thead>
        <tbody>
          {ROWS.map((r) => (
            <tr key={r.id}><td style={td}><Name row={r} /></td><td style={td}><Channel ch={r.ch} /></td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Sai: một dòng, cắt bằng …, chữ đầy đủ chỉ nằm trong title: bàn phím và màn cảm ứng không xem được, hai dòng đầu trông như nhau. */
export function Wrong() {
  return (
    <Table Name={({ row }) => (
      <a href={`#campaigns-${row.id}`} data-name={row.id} title={row.name} onClick={(e) => e.preventDefault()}
        style={{ ...link, display: "block", maxWidth: 196, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
        {row.name}
      </a>
    )} />
  );
}

const clamp2: CSSProperties = { display: "-webkit-box", WebkitBoxOrient: "vertical", WebkitLineClamp: 2, overflow: "hidden" };

/** Tên xuống tối đa 2 dòng; nếu vẫn bị cắt thì rê chuột hoặc focus hiện chữ đầy đủ (rê vào được, Esc đóng). */
function ClampedName({ row }: { row: (typeof ROWS)[number] }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [cut, setCut] = useState(false);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useLayoutEffect(() => {
    const el = ref.current;
    if (el) setCut(el.scrollHeight > el.clientHeight + 1);
  }, []);

  const open = cut && (hover || focus) && !dismissed;
  // WCAG 1.4.13: Esc đóng được cả khi đang rê chuột (không chỉ khi link có focus)
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setDismissed(true); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div style={{ position: "relative" }}
      onMouseEnter={() => { setHover(true); setDismissed(false); }} onMouseLeave={() => setHover(false)}>
      <a ref={ref} href={`#campaigns-${row.id}`} data-name={row.id} onClick={(e) => e.preventDefault()}
        onFocus={() => { setFocus(true); setDismissed(false); }} onBlur={() => setFocus(false)}
        style={{ ...link, ...clamp2 }}>
        {row.name}
      </a>
      {open && (
        // Chữ đầy đủ đã nằm trong link (cắt bằng CSS), nên ô này chỉ để nhìn.
        // Lớp ngoài có padding-bottom làm cầu nối: rê chuột từ tên lên ô không đi qua khoảng trống nào.
        <div aria-hidden="true" style={{ position: "absolute", left: -4, right: -60, bottom: "100%", paddingBottom: 6, zIndex: 3 }}>
          <div style={{ background: "var(--k-fg)", color: "#fff", fontSize: 12, lineHeight: 1.4, padding: "7px 9px", borderRadius: 8, boxShadow: "0 6px 18px rgb(16 24 40 / .25)" }}>
            {row.name}
          </div>
        </div>
      )}
    </div>
  );
}

/** Đúng: xuống 2 dòng để phần khác nhau (Hà Nội / TP.HCM) luôn thấy; tên quá 2 dòng mở được bằng chuột và bàn phím. */
export function Right() {
  return <Table Name={ClampedName} />;
}
```

Nguồn: [WCAG 2.2 Understanding 1.4.13 Content on Hover or Focus](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html) · [MDN — line-clamp](https://developer.mozilla.org/en-US/docs/Web/CSS/line-clamp)
