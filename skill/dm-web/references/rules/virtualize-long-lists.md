<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# virtualize-long-lists — Danh sách hơn 50 dòng chỉ dựng phần đang thấy, hoặc chia trang
Hiệu năng & tải trang · Mẫu giải pháp UX (pattern) · nên

> Danh sách hay bảng có thể vượt khoảng 50 dòng trên một màn hình thì chia trang, hoặc chỉ dựng các dòng đang thấy (ảo hoá). Dòng ảo hoá báo vị trí bằng aria-setsize và aria-posinset.

- **Liên quan:** `long-list-keeps-place`, `url-keeps-state`, `sticky-table-header`, `lazy-below-fold`, `keyboard-reachable`


- **Nằm trong quy tắc gộp:** `long-lists`

## Quy tắc
- Danh sách, bảng có thể dài hơn khoảng **50 dòng** trên cùng một màn hình (lịch sử giao dịch, nhật ký, danh sách học viên): chọn một trong ba cách dưới đây, không dựng hết mọi dòng.
- **Chia trang hoặc "Xem thêm"** theo `long-list-keeps-place`: cách đơn giản nhất, dùng trước tiên. Đã bấm "Xem thêm" nhiều lần tới hàng trăm dòng thì ảo hoá phần đã tải.
- **Ảo hoá (windowing):** chỉ dựng các dòng trong khung nhìn cộng vài dòng dư trên dưới (overscan). Khung cuộn giữ tổng chiều cao thật để thanh cuộn đúng tỉ lệ.
- **`content-visibility: auto`** kèm `contain-intrinsic-size` cho từng khối: dòng vẫn nằm trong DOM nên Ctrl+F và trình đọc màn hình vẫn thấy, trình duyệt chỉ bỏ việc vẽ phần ngoài màn hình.
- Dòng ảo hoá có `aria-setsize` (tổng số dòng) và `aria-posinset` (số thứ tự) để trình đọc màn hình đọc "dòng 6 trên 500".
- Nên có ô tìm kiếm hoặc bộ lọc cho danh sách ảo hoá: dòng chưa dựng không nằm trong DOM nên Ctrl+F của trình duyệt không tìm tới được.
- Dòng đang có focus bàn phím không bị gỡ khỏi DOM khi cuộn.
- Không chuyển sang cuộn vô hạn; Back vẫn về đúng số dòng và chỗ đã cuộn theo `long-list-keeps-place`.

## Vì sao
Dựng hàng trăm dòng một lúc làm trang mở chậm và cuộn giật, trong khi người dùng chỉ thấy vài chục dòng mỗi lúc. Lighthouse cảnh báo khi phần thân trang vượt khoảng 800 nút DOM và báo lỗi khi vượt khoảng 1.400 nút, và khuyên dùng thư viện ảo hoá cho danh sách lớn. web.dev mô tả ảo hoá là chỉ dựng thứ người dùng đang thấy, đồng thời dặn đừng để dư quá nhiều dòng ngoài khung. MDN ghi rằng khi chỉ một phần dòng có trong DOM, trình duyệt đếm sai tổng số, nên cần `aria-setsize`.

## Sai và đúng
**Sai:** "Lịch sử thanh toán" có 500 dòng và dựng đủ cả 500 ngay khi mở. Bộ đếm đo từ DOM ghi "Dòng trong DOM: 500/500", dù khung chỉ thấy khoảng 6 dòng.
**Đúng:** Cùng 500 dòng, cuộn từ đầu tới cuối vẫn mượt. Bộ đếm chỉ quanh mức 12/500: các dòng đang thấy và vài dòng dư. Mỗi dòng có `aria-posinset` và `aria-setsize="500"`.
**Tại sao khác:** Số nút trình duyệt phải dựng và vẽ không tăng theo độ dài danh sách. Người dùng vẫn cuộn được tới mọi dòng, và trình đọc màn hình vẫn biết tổng số.

## Ngoại lệ
- Danh sách chắc chắn ngắn (dưới khoảng 50 dòng, như danh sách kênh, cài đặt): dựng hết, không cần ảo hoá.
- Trang để in hoặc xuất PDF: dựng đủ mọi dòng.
- Bài viết dài nhiều khối chữ: dùng `content-visibility: auto` thay cho ảo hoá, để tìm kiếm trong trang vẫn chạy.

## Cách kiểm
- Mở danh sách với dữ liệu thật lớn nhất có thể (vài trăm tới vài nghìn dòng).
- DevTools → Elements: đếm dòng trong DOM; với ảo hoá, số dòng chỉ khoảng một màn hình cộng vài dòng dư, cuộn tới đâu cũng vậy.
- Chạy Lighthouse: không có cảnh báo DOM quá lớn do danh sách.
- Bật trình đọc màn hình, đọc một dòng giữa danh sách: nghe được vị trí trên tổng số.
- Tab vào một dòng rồi cuộn bằng phím: focus không bị mất.
- Mở một dòng rồi Back: về đúng chỗ đã cuộn.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from "react";

const N = 500;
const ROW = 36; // chiều cao cố định mỗi dòng (px)
const OVERSCAN = 3;

const FAMILY = ["Nguyễn", "Trần", "Lê", "Phạm", "Hoàng", "Vũ", "Đặng", "Bùi"];
const GIVEN = ["Thị Lan", "Minh Châu", "Văn An", "Thu Hà", "Quốc Bảo", "Ngọc Mai", "Đức Huy", "Phương Thảo", "Gia Hân"];
const money = new Intl.NumberFormat("vi-VN");
const ROWS = Array.from({ length: N }, (_, i) => ({
  code: `#${10001 + i}`,
  name: `${FAMILY[i % FAMILY.length]} ${GIVEN[(i * 7) % GIVEN.length]}`,
  amount: `${money.format(((i * 37) % 40 + 5) * 100000)} ₫`,
}));

const rowStyle = { height: ROW, boxSizing: "border-box", display: "flex", alignItems: "center", gap: 8, padding: "0 12px", borderBottom: "1px solid var(--k-line)", fontSize: 13 } as const;

function Cells({ r }: { r: (typeof ROWS)[number] }) {
  return (
    <>
      <span style={{ color: "var(--k-muted)", fontVariantNumeric: "tabular-nums", width: 52 }}>{r.code}</span>
      <span style={{ flex: 1, minWidth: 0 }}>{r.name}</span>
      <span style={{ fontVariantNumeric: "tabular-nums" }}>{r.amount}</span>
    </>
  );
}

/** Đếm số dòng đang thật sự có trong DOM (đo, không đoán), cập nhật khi cuộn. */
function useDomRowCount(scroller: RefObject<HTMLDivElement | null>) {
  const [count, setCount] = useState(0);
  useLayoutEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const measure = () => setCount(el.querySelectorAll("[data-row]").length);
    measure();
    const mo = new MutationObserver(measure);
    mo.observe(el, { childList: true, subtree: true });
    return () => mo.disconnect();
  }, [scroller]);
  return count;
}

function Frame({ scroller, onScroll, children }: { scroller: RefObject<HTMLDivElement | null>; onScroll?: () => void; children: ReactNode }) {
  const count = useDomRowCount(scroller);
  return (
    <div style={{ display: "grid", gridTemplateRows: "auto 1fr", height: "100%", background: "var(--k-bg)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 12px", borderBottom: "1px solid var(--k-line)" }}>
        <h2 style={{ margin: 0, fontSize: 14 }}>Lịch sử thanh toán</h2>
        <span aria-hidden="true" style={{ fontSize: 12, fontVariantNumeric: "tabular-nums", padding: "2px 8px", borderRadius: 999, background: count > 50 ? "var(--k-warn-soft)" : "var(--k-soft)", color: count > 50 ? "var(--k-warn)" : "var(--k-fg)", fontWeight: 600 }}>
          Dòng trong DOM: {count}/{N}
        </span>
      </div>
      <div ref={scroller} className="list-scroller" onScroll={onScroll} style={{ overflowY: "auto", minHeight: 0, position: "relative" }}>
        {children}
      </div>
    </div>
  );
}

/** Sai: dựng đủ 500 dòng ngay khi mở. */
export function Wrong() {
  const scroller = useRef<HTMLDivElement>(null);
  return (
    <Frame scroller={scroller}>
      <ul aria-label="Lịch sử thanh toán" style={{ listStyle: "none", margin: 0, padding: 0 }}>
        {ROWS.map((r) => <li key={r.code} data-row="" style={rowStyle}><Cells r={r} /></li>)}
      </ul>
    </Frame>
  );
}

/** Đúng: chỉ dựng dòng trong khung nhìn + OVERSCAN dòng dư; khối chứa giữ tổng chiều cao thật; aria-setsize/posinset báo vị trí. */
export function Right() {
  const scroller = useRef<HTMLDivElement>(null);
  const [top, setTop] = useState(0);
  const [height, setHeight] = useState(240);
  useLayoutEffect(() => { if (scroller.current) setHeight(scroller.current.clientHeight); }, []);

  const first = Math.max(0, Math.floor(top / ROW) - OVERSCAN);
  const last = Math.min(N, Math.ceil((top + height) / ROW) + OVERSCAN);

  return (
    <Frame scroller={scroller} onScroll={() => setTop(scroller.current?.scrollTop ?? 0)}>
      <div role="list" aria-label="Lịch sử thanh toán" style={{ height: N * ROW, position: "relative" }}>
        {ROWS.slice(first, last).map((r, j) => {
          const i = first + j;
          return (
            <div key={r.code} role="listitem" aria-setsize={N} aria-posinset={i + 1} data-row=""
              style={{ ...rowStyle, position: "absolute", left: 0, right: 0, top: 0, transform: `translateY(${i * ROW}px)` }}>
              <Cells r={r} />
            </div>
          );
        })}
      </div>
    </Frame>
  );
}
```

Nguồn: [Vercel Web Interface Guidelines (commit 434b7f9)](https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/AGENTS.md) · [web.dev — Virtualize large lists with react-window](https://web.dev/articles/virtualize-long-lists-react-window) · [Chrome Lighthouse — Avoid an excessive DOM size](https://developer.chrome.com/docs/lighthouse/performance/dom-size) · [web.dev — content-visibility](https://web.dev/articles/content-visibility) · [MDN — aria-setsize](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-setsize)
