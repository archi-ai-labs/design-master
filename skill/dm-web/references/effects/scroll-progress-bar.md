<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# scroll-progress-bar — Thanh tiến độ đọc (Scroll progress bar)
Theo cuộn (scroll-driven) · subtle · cost low · a11y low

| Hệ thống | Fit | Lý do |
|---|---|---|
| saas | ◐ restrained | Chỉ cho trang tài liệu, changelog, điều khoản dài. Không đặt trên dashboard hay bảng (thanh cuộn native đã đủ). |
| marketing | ● recommended | Blog, case study, bài dài: cho biết còn bao nhiêu để đọc. Mảnh 2–3px, màu accent, không trang trí thêm. |
| ecommerce | ○ avoid | Trang danh mục và chi tiết sản phẩm không phải nội dung đọc tuyến tính; thanh tiến độ không trả lời câu hỏi nào của người mua. |
| fintech | ◐ restrained | Hợp cho điều khoản, hợp đồng cần đọc hết trước khi đồng ý. Không thay cho việc ghi nhận đã đọc ở phía server. |

- **Thông số:** Không có duration: gắn scrollYProgress; spring.snappy (~200ms) chỉ để làm mượt nấc lăn chuột; easing spring.snappy qua useSpring (bounce 0). Reduced motion: giá trị thô; scaleX 0→1, transformOrigin trái, cao 2–3px, nằm ngoài vùng cuộn
- **Reduced motion:** Giữ thanh (là chỉ báo trạng thái, không gây khó chịu tiền đình) nhưng bỏ spring, dùng giá trị cuộn thô.
- **Liên quan:** `progress-indicator`, `header-shrink`, `sticky-scrollytelling`

## Là gì
Một vạch mảnh ở mép trên dài dần theo vị trí cuộn: 0% ở đầu bài, 100% khi đọc hết.

## So với bản thuần
**Bản thuần:** Chỉ có thanh cuộn native. Trên macOS và mobile nó tự ẩn khi không cuộn; trong container lồng nhau nó nhỏ và lệch về mép. Người đọc khó biết bài còn dài bao nhiêu.

**Có hiệu ứng:** Vạch accent luôn hiện ở mép trên, dài theo tiến độ đọc. Nhìn lướt là biết "đã đọc khoảng 60%".

**Tại sao khác:**
- *Hiển thị trạng thái hệ thống:* người dùng dễ kiên nhẫn hơn khi thấy điểm kết thúc. Bài dài mà không biết còn bao xa tạo cảm giác "đọc mãi không hết".
- *Phản hồi tức thì, nhân quả 1:1:* vạch dịch đúng lúc tay cuộn, không có độ trễ cảm nhận, nên não coi đó là chỉ báo tin cậy chứ không phải trang trí.
- *Spring mượt nấc lăn:* con lăn chuột cuộn theo bậc 50–100px; không làm mượt thì vạch nhảy cóc. Spring snappy (không nảy) che bậc mà không gây trễ thấy được.

**Khi bản thuần tốt hơn:** Trang ngắn (dưới ~2 màn hình), trang không đọc tuyến tính (danh mục, dashboard, kết quả tìm kiếm), hoặc trang có infinite scroll: tổng chiều dài đổi liên tục nên vạch nhảy lùi, nói sai sự thật.

## Khi dùng / khi tránh
- **Dùng:** bài viết dài, tài liệu, điều khoản, hướng dẫn nhiều phần.
- **Tránh:** infinite scroll; trang ngắn; đặt vạch dày (≥6px) hoặc nhiều màu như progress bar của tác vụ tải (gây hiểu nhầm là đang tải).

## Thông số
- Cao 2–3px, `scaleX` + `transformOrigin: 0% 50%`. Không animate `width`.
- `useSpring(scrollYProgress, spring.snappy)`; không dùng spring có bounce (vạch vượt quá 100% rồi lùi lại).
- Đặt vạch ngoài phần tử cuộn (sibling, `position: absolute/fixed`), nếu không nó cuộn mất cùng nội dung.
- `aria-hidden`: đây là chỉ báo thị giác bổ sung; screen reader đã có vị trí đọc riêng.

## Lỗi thường gặp
- Tính tiến độ theo cả footer/bình luận: tới cuối bài vạch mới 70%. Dùng `target` là phần thân bài với `offset`.
- Spring quá mềm: vạch trễ rõ sau tay cuộn, cảm giác lỏng lẻo.
- Đặt vạch dưới header sticky nhưng z-index thấp hơn: vạch bị che khi header đổ bóng.

## Ghi chú nền tảng
- **Web:** CSS `animation-timeline: scroll()` làm được hoàn toàn bằng CSS, chạy trên compositor; dùng Motion khi cần container riêng hoặc làm mượt.
- **Web mobile:** thanh địa chỉ co giãn làm thay đổi chiều cao viewport; với cuộn window, đo lại khi resize.
- **Native app:** hiếm dùng; reader app thường hiện "còn 4 phút" bằng chữ, rõ hơn vạch.

## Code (React + Motion — `Animated` là bản dùng; `Plain` để so sánh)
```tsx
import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { spring } from "../tokens";
import { k, useReduced } from "../demo-kit";

const paragraphs = [
  "Điều 1. Phạm vi: điều khoản áp dụng cho mọi giao dịch qua tài khoản doanh nghiệp.",
  "Điều 2. Phí: phí chuyển khoản nội địa 0 ₫; quốc tế 0,2% tối thiểu 50.000 ₫.",
  "Điều 3. Hạn mức: 2 tỷ ₫/ngày, điều chỉnh trong phần Cài đặt bảo mật.",
  "Điều 4. Tranh chấp: khiếu nại trong 30 ngày kể từ ngày giao dịch.",
  "Điều 5. Hiệu lực: từ 01/12/2026, thay thế bản ngày 01/06/2025.",
];

function Article() {
  return (
    <>
      <h3 style={{ margin: "0 0 8px" }}>Điều khoản dịch vụ</h3>
      {paragraphs.map((p) => (
        <p key={p} style={{ margin: "0 0 56px", fontSize: 13 }}>{p}</p>
      ))}
    </>
  );
}

const barStyle = { position: "absolute" as const, top: 0, left: 0, right: 0, height: 3, background: "var(--k-accent)", transformOrigin: "0% 50%", zIndex: 2 };

export function Plain() {
  // Bản thuần: chỉ có thanh cuộn native của container
  return (
    <div className={k.scroller}>
      <Article />
    </div>
  );
}

export function Animated() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReduced();
  // scrollYProgress: 0 ở đầu container, 1 khi cuộn hết
  const { scrollYProgress } = useScroll({ container: ref });
  // Làm mượt bằng spring snappy (không nảy): cuộn bằng con lăn chuột đi từng nấc, thanh vẫn trượt liền.
  const smooth = useSpring(scrollYProgress, spring.snappy);
  return (
    <>
      <div ref={ref} className={k.scroller}>
        <Article />
      </div>
      {/* Thanh nằm NGOÀI vùng cuộn (anh em với scroller) để luôn dính mép trên.
          scaleX thay cho width: chỉ transform, không reflow.
          Reduced motion: dùng giá trị thô, không có đà spring (thanh vẫn là chỉ báo trạng thái, giữ lại). */}
      <motion.div aria-hidden style={{ ...barStyle, scaleX: reduce ? scrollYProgress : smooth }} />
    </>
  );
}
```

Nguồn: [Motion — useScroll](https://motion.dev/docs/react-use-scroll) · [Motion — Scroll animations](https://motion.dev/docs/react-scroll-animations) · [NN/g — The Role of Animation and Motion in UX](https://www.nngroup.com/articles/animation-purpose-ux/)
