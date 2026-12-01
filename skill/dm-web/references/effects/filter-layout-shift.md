<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# filter-layout-shift — Lọc mà lưới dời mượt (Filter layout shift)
Danh sách & bố cục · subtle · cost medium · a11y low

| Hệ thống | Fit | Lý do |
|---|---|---|
| saas | ◐ restrained | Hợp với lưới thẻ ít mục (≤ ~30). Bảng dữ liệu lớn thì đổi tức thì; chi phí đo layout và nhiễu thị giác lớn hơn lợi ích. |
| marketing | ● recommended | Portfolio, lưới tích hợp, lưới case study lọc theo ngành: chuyển động giúp người xem thấy cái gì ở lại, cái gì đi. |
| ecommerce | ◐ restrained | Chip lọc nhanh trên lưới nhỏ thì được. Kết quả tìm kiếm phân trang/tải từ server thì không: lưới mới không phải cùng các vật cũ. |
| fintech | ◐ restrained | Lọc thẻ tài khoản/ví ít mục. Danh sách giao dịch lọc theo trạng thái thì đổi tức thì, đọc số quan trọng hơn chuyển động. |

- **Thông số:** Vào dur.md (240ms); ra dur.sm (150ms); ô còn lại dời chỗ spring.snappy (~200ms); easing Vào ease.enter; ra ease.exit; layout spring.snappy; Ô vào/ra: opacity + scale 0.96. AnimatePresence mode='popLayout' + layout; cha position relative; key theo id bản ghi
- **Reduced motion:** Bỏ scale, giữ opacity; dời chỗ có thể tắt (MotionConfig reducedMotion='user').
- **Liên quan:** `list-add-remove`, `card-expand-shared`, `accordion-expand`, `compact-filter-bar`

## Là gì
Khi bấm một chip lọc, các ô không khớp mờ đi và co lại tại chỗ, các ô còn lại trượt vào lấp khoảng trống, các ô mới khớp mờ dần vào. Tất cả trong một nhịp ~250ms.

Biến thể của `list-add-remove` cho bộ lọc. Khác ở chỗ: nhiều ô ẩn hiện cùng lúc trong một nhịp và dữ liệu không đổi, chỉ đổi phần đang hiện.

## So với bản thuần
**Bản thuần:** Lưới đổi trong 1 frame. Ô #1044 trước ở hàng 1 cột 3, giờ ở hàng 1 cột 2: người dùng không biết đó là cùng một ô, phải quét lại toàn bộ lưới.

**Có hiệu ứng:** Thấy rõ ô nào biến mất, ô nào ở lại và nó đi đâu. Lưới mới được "lắp ráp" từ lưới cũ.

**Tại sao khác:**
- *Object constancy:* mỗi ô giữ danh tính qua lần lọc (key = id). Mắt bám theo một ô cụ thể, không phải tìm lại từ đầu.
- *Hiểu tác động của bộ lọc:* số ô bị loại được *nhìn thấy* chứ không phải suy ra. Người dùng ước lượng bộ lọc mạnh hay yếu mà không cần đọc số đếm.
- *Change blindness:* bản thuần thay toàn bộ lưới trong 1 frame, mắt chỉ ghi nhận "có gì đó khác".
- *Giới hạn:* lợi ích chỉ có khi các ô *là cùng vật* trước và sau. Kết quả tìm kiếm mới từ server là vật mới, trượt chúng là giả liên tục.

**Khi bản thuần tốt hơn:** Bảng dữ liệu dày, lưới trăm mục, kết quả thay toàn bộ, hoặc người dùng đang lọc liên tục để so sánh nhanh. Đổi tức thì + cập nhật số đếm kết quả.

## Khi dùng / khi tránh
- **Dùng:** lưới thẻ nhỏ lọc phía client: portfolio, tích hợp, sản phẩm trong một danh mục ngắn, thẻ tài khoản.
- **Tránh:** > ~50 phần tử layout cùng lúc (tốn đo layout), dữ liệu phân trang từ server, bảng có cột số cần đối chiếu.

## Thông số
- `AnimatePresence mode="popLayout" initial={false}` bọc lưới; mỗi ô `layout` + `key` = id bản ghi (không dùng index).
- Cha `position: relative` để popLayout đặt ô đang ra.
- Ô vào: opacity + scale 0.96 → 1, dur.md, ease.enter. Ô ra: dur.sm, ease.exit. Dời chỗ: `spring.snappy`.
- Ô có góc bo: đặt `borderRadius` trong `style` để Motion bù méo khi scale.

## Lỗi thường gặp
- Key theo index → ô "đổi nội dung" thay vì dời chỗ, animation sai hoàn toàn.
- Mode mặc định: ô còn lại chờ ô ra xong mới dời → hai nhịp, chậm gấp đôi.
- Stagger các ô khi lọc: người dùng bấm filter liên tục phải chờ làn sóng mỗi lần.
- Ô có chữ bị kéo méo vì kích thước ô thay đổi theo cột: dùng `layout="position"` cho chữ bên trong.

## Ghi chú nền tảng
- **iOS:** UICollectionView diffable snapshot `apply(animatingDifferences: true)` làm đúng việc này.
- **Android:** Compose `LazyVerticalGrid` + `Modifier.animateItem()`.
- **Web:** lưới CSS grid/flex đều được; Motion đo bằng transform nên không cần tính vị trí tay.

## Code (React + Motion — `Animated` là bản dùng; `Plain` để so sánh)
```tsx
import { useState, type CSSProperties } from "react";
import { AnimatePresence, motion } from "motion/react";
import { dur, ease, spring } from "../tokens";
import { k } from "../demo-kit";

type Status = "paid" | "due";
const invoices: { id: number; status: Status }[] = [
  { id: 1042, status: "paid" }, { id: 1043, status: "due" }, { id: 1044, status: "paid" },
  { id: 1045, status: "due" }, { id: 1046, status: "paid" }, { id: 1047, status: "paid" }, { id: 1048, status: "due" },
];
const filters: { id: "all" | Status; label: string }[] = [
  { id: "all", label: "Tất cả" }, { id: "paid", label: "Đã trả" }, { id: "due", label: "Chờ trả" },
];

const wrap: CSSProperties = { position: "absolute", inset: 0, padding: 16, display: "flex", flexDirection: "column", gap: 10 };
// position: relative → yêu cầu của mode="popLayout"
const grid: CSSProperties = { position: "relative", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 6 };
const tile: CSSProperties = { padding: "8px 10px", fontSize: 13, display: "flex", alignItems: "center", gap: 6 };
const chipOn: CSSProperties = { background: "var(--k-accent)", color: "var(--k-accent-fg)", borderColor: "var(--k-accent)" };
const dot = (s: Status): CSSProperties => ({ width: 7, height: 7, borderRadius: 4, background: s === "paid" ? "var(--k-ok)" : "var(--k-danger)" });

function useFilter() {
  const [f, setF] = useState<"all" | Status>("all");
  const shown = invoices.filter((x) => f === "all" || x.status === f);
  const chips = (
    <div style={{ display: "flex", gap: 6 }}>
      {filters.map((c) => (
        <button key={c.id} className={k.chip} style={f === c.id ? chipOn : undefined} aria-pressed={f === c.id} onClick={() => setF(c.id)}>
          {c.label}
        </button>
      ))}
    </div>
  );
  return { shown, chips };
}

export function Plain() {
  const { shown, chips } = useFilter();
  return (
    <div style={wrap}>
      {chips}
      <div style={grid}>
        {shown.map((x) => (
          <div key={x.id} className={k.card} style={tile}><span style={dot(x.status)} />#{x.id}</div>
        ))}
      </div>
    </div>
  );
}

export function Animated() {
  const { shown, chips } = useFilter();
  return (
    <div style={wrap}>
      {chips}
      <div style={grid}>
        {/* popLayout: ô bị lọc bỏ rời lưới ngay, ô còn lại trượt vào chỗ trống cùng lúc → 1 nhịp duy nhất */}
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((x) => (
            <motion.div
              key={x.id} // key = id hoá đơn: cùng một ô được theo dõi qua mọi lần lọc
              layout
              className={k.card}
              style={tile}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1, transition: { duration: dur.md, ease: ease.enter } }}
              exit={{ opacity: 0, scale: 0.96, transition: { duration: dur.sm, ease: ease.exit } }}
              // Ô còn lại dời chỗ: spring gọn không nảy — người dùng cần đọc kết quả, không cần xem nhảy múa
              transition={{ layout: spring.snappy }}
            >
              <span style={dot(x.status)} />#{x.id}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
```

Nguồn: [Motion — Layout animations](https://motion.dev/docs/react-layout-animations) · [NN/g — User Intent Affects Filter Design](https://www.nngroup.com/articles/applying-filters/) · [NN/g — Animation for Attention and Comprehension](https://www.nngroup.com/articles/animation-usability/)
