<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# page-crossfade — Chuyển trang mờ dần (Page crossfade (fade through))
Điều hướng & chuyển trang · subtle · cost low · a11y low

| Hệ thống | Fit | Lý do |
|---|---|---|
| saas | ● recommended | Đổi mục điều hướng cùng cấp (Tổng quan → Hoá đơn). Ra 100ms, vào 240ms; tổng dưới 350ms để không cản người bấm qua lại liên tục. |
| marketing | ● recommended | Hợp cho chuyển route giữa các trang ngang hàng. Có thể kéo vào tới dur.lg, nhưng đừng thêm trượt/zoom cho mọi route. |
| ecommerce | ● recommended | Đổi tab danh mục, đổi bộ lọc lớn. Với vào trang chi tiết sản phẩm, dùng stack-push-slide hoặc card-expand-shared thay vì fade. |
| fintech | ● recommended | Fade ngắn, không dịch chuyển, là mức chuyển động an toàn nhất cho app ngân hàng. Không để số dư cũ và mới chồng lên nhau. |

- **Thông số:** Ra dur.xs (100ms); vào dur.md (240ms). Tổng ~340ms với mode wait; easing Ra ease.exit; vào ease.enter; Chỉ opacity. AnimatePresence mode='wait' (fade-through, không chồng hai trang)
- **Reduced motion:** Giữ nguyên: chỉ đổi opacity, không dịch chuyển, không gây khó chịu tiền đình. Có thể rút vào còn dur.sm.
- **Liên quan:** `stack-push-slide`, `tab-indicator-shared`, `content-fade-in`, `tab-own-content`, `url-keeps-state`

## Là gì
Khi đổi sang một trang/màn ngang hàng, trang cũ mờ đi rất nhanh rồi trang mới mờ dần vào. Không trượt, không zoom. Hệ motion của Material gọi biến thể tuần tự này là *fade through*.

## So với bản thuần
**Bản thuần:** Bấm mục điều hướng, nội dung đổi trong 1 frame. Với hai trang có bố cục giống nhau (cùng card, cùng vị trí số lớn), mắt dễ không nhận ra trang đã đổi: số "48,2 tr ₫" thành "8 chờ duyệt" ở đúng chỗ đó.

**Có hiệu ứng:** Nội dung cũ tắt trong 100ms, khoảng trống ngắn, rồi nội dung mới hiện trong 240ms. Mắt thấy rõ một "nhịp ngắt": đây là trang khác.

**Tại sao khác:**
- *Change blindness:* thay đổi trong 1 frame mà không có chuyển động đi kèm dễ bị bỏ sót, nhất là khi bố cục giống nhau. Nhịp mờ–hiện đánh dấu "nội dung đã thay toàn bộ".
- *Không gán sai quan hệ không gian:* các trang cùng cấp không có trước/sau hay trên/dưới. Trượt ngang sẽ ngầm nói "trang này nằm bên phải trang kia", sai mô hình. Fade là chuyển động trung tính.
- *Tránh phơi sáng kép:* crossfade đồng thời chồng hai nội dung khác nhau lên nhau trong ~200ms, chữ chồng chữ khó đọc. Fade-through (mode wait) chỉ có một trang hiện diện mỗi lúc.
- *Ra nhanh hơn vào:* người dùng đã quyết định rời trang cũ, không cần nhìn nó biến mất.

**Khi bản thuần tốt hơn:** Power user bấm phím tắt nhảy giữa các view hàng chục lần một phút (Gmail, Linear): 340ms mỗi lần cộng dồn thành chậm. Cũng không cần khi nội dung hai trang khác nhau rõ (bố cục khác hẳn), vì change blindness không xảy ra.

## Khi dùng / khi tránh
- **Dùng:** đổi mục bottom nav/tab bar, đổi route ngang hàng, đổi view trong cùng một khung (Danh sách ↔ Lịch).
- **Tránh:** đi sâu vào chi tiết (dùng stack-push-slide, có hướng), các bước có thứ tự (dùng step-wizard-direction), đổi tab nhỏ trong một card (tab-indicator-shared đủ).

## Thông số
- Thời lượng so với `tokens.ts`: thang chung để `dur.lg` cho chuyển trang có dịch chuyển (xem stack-push-slide). Crossfade chỉ đổi opacity, không có quãng đường, nên vào `dur.md`; tổng ~340ms gần mức `page` của personality precise (0.3s). Personality tactile: vào `dur.lg`; expressive: vào `dur.xl`.
- Ra dur.xs (100ms, ease.exit), vào dur.md (240ms, ease.enter). Fade through của Material (MaterialFadeThrough) dùng tỉ lệ tương tự, ra ngắn hơn vào nhiều.
- Chỉ opacity. Muốn thêm chiều sâu (như fade through của Material) có thể scale vào 0.98 → 1, không thấp hơn.
- Khung chứa trang cần kích thước cố định hoặc `position: absolute` cho trang, để lúc giao nhau layout không nhảy.

## Lỗi thường gặp
- Dùng `mode="sync"` mà không định vị tuyệt đối: hai trang xếp chồng theo chiều dọc trong lúc chuyển, layout giật xuống rồi lên.
- Fade cả thanh điều hướng cùng nội dung: điều hướng là phần không đổi, phải đứng yên để làm mốc.
- Thêm `initial` khi mount lần đầu: trang đầu tiên cũng fade, làm chậm lần tải đầu vô ích. Dùng `initial={false}`.
- Fade dài (500ms+) cho route trong app: cảm giác app chậm, không phải mượt.

## Ghi chú nền tảng
- **Android:** Material Components có sẵn `MaterialFadeThrough`, hướng dẫn Material dùng nó cho chuyển giữa các đích của bottom navigation.
- **iOS:** đổi tab trong UITabBarController không có animation theo mặc định; fade ngắn chấp nhận được, trượt ngang thì không.
- **Web:** có thể dùng View Transitions API (`document.startViewTransition`) cho route; mặc định của nó chính là crossfade, cần chỉnh thành fade-through nếu bố cục giống nhau.

## Code (React + Motion — `Animated` là bản dùng; `Plain` để so sánh)
```tsx
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { dur, ease } from "../tokens";
import { k } from "../demo-kit";

const pages = {
  "Tổng quan": { stat: "48,2 tr ₫", note: "Doanh thu tháng 11, tăng 12%." },
  "Hoá đơn": { stat: "8 chờ duyệt", note: "3 hoá đơn quá hạn trên 7 ngày." },
  "Khách hàng": { stat: "126", note: "14 khách hàng mới trong tháng." },
} as const;
type PageName = keyof typeof pages;
const names = Object.keys(pages) as PageName[];

function Nav({ page, onGo }: { page: PageName; onGo: (p: PageName) => void }) {
  return (
    <nav style={{ display: "flex", gap: 6 }}>
      {names.map((n) => (
        <button
          key={n}
          className={k.chip}
          aria-current={n === page ? "page" : undefined}
          style={n === page ? { background: "var(--k-accent)", color: "var(--k-accent-fg)", borderColor: "transparent" } : undefined}
          onClick={() => onGo(n)}
        >
          {n}
        </button>
      ))}
    </nav>
  );
}

function Page({ name }: { name: PageName }) {
  return (
    <>
      <p className={k.muted}>{name}</p>
      <strong style={{ fontSize: 26 }}>{pages[name].stat}</strong>
      <p className={k.muted}>{pages[name].note}</p>
    </>
  );
}

const frame = { position: "absolute" as const, inset: 16, display: "flex", flexDirection: "column" as const, gap: 12 };
const pageBox = { position: "relative" as const, flex: 1 };
const card = { position: "absolute" as const, inset: 0 };

export function Plain() {
  const [page, setPage] = useState<PageName>("Tổng quan");
  return (
    <div style={frame}>
      <Nav page={page} onGo={setPage} />
      <div style={pageBox}>
        <div className={k.card} style={card}><Page name={page} /></div>
      </div>
    </div>
  );
}

export function Animated() {
  const [page, setPage] = useState<PageName>("Tổng quan");
  return (
    <div style={frame}>
      <Nav page={page} onGo={setPage} />
      <div style={pageBox}>
        {/* mode="wait" (fade-through): trang cũ mờ hẳn rồi trang mới mới hiện.
            Crossfade chồng hai trang khác nội dung cùng lúc tạo "phơi sáng kép" khó đọc.
            Chỉ opacity, không dịch chuyển: các trang ngang hàng, không có quan hệ không gian trước/sau. */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={page}
            className={k.card}
            style={card}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: dur.md, ease: ease.enter } }}
            // Ra rất nhanh: người dùng đã quyết định rời trang, đừng bắt họ nhìn nó biến mất
            exit={{ opacity: 0, transition: { duration: dur.xs, ease: ease.exit } }}
          >
            <Page name={page} />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
```

Nguồn: [Material 3 — Transitions](https://m3.material.io/styles/motion/transitions/transition-patterns) · [Motion — AnimatePresence (mode wait)](https://motion.dev/docs/react-animate-presence) · [NN/g — The Role of Animation and Motion in UX](https://www.nngroup.com/articles/animation-purpose-ux/)
