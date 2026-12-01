<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# horizontal-scroll-section — Section cuộn dọc thành trượt ngang (Horizontal scroll section)
Theo cuộn (scroll-driven) · expressive · cost medium · a11y high

| Hệ thống | Fit | Lý do |
|---|---|---|
| saas | ○ avoid | Chiếm quyền hướng cuộn trong app làm việc là cản trở thuần. Danh sách ngang trong app nên là cuộn ngang native hoặc lưới. |
| marketing | ◐ restrained | Tối đa một section trên trang, 3–5 thẻ, tỉ lệ cuộn 1:1. Bắt buộc rơi về cuộn ngang native khi reduced motion. |
| ecommerce | ○ avoid | Người mua muốn lướt và so sánh nhanh; bị kẹt trong section trượt ngang khi chỉ muốn cuộn xuống là ma sát. |
| fintech | ○ avoid | Mất kiểm soát hướng cuộn làm giảm cảm giác tin cậy; nội dung quy trình nên là danh sách bước dọc đọc được ngay. |

- **Thông số:** Không có duration: x gắn trực tiếp scrollY trong quãng section (scroll-linked); easing Tuyến tính theo vị trí cuộn, tỉ lệ 1px dọc = 1px ngang; Section cao = khung + quãng trượt; bên trong sticky top 0, overflow hidden; dải thẻ dịch x 0 → -(bề rộng dải - khung)
- **Reduced motion:** BẮT BUỘC: không chiếm quyền cuộn; render dải thẻ cuộn ngang native (overflow-x: auto), section cao tự nhiên.
- **Liên quan:** `carousel-snap-drag`, `sticky-scrollytelling`, `parallax-layers`

## Là gì
Khi cuộn tới một section, section dính lại và thao tác cuộn dọc được chuyển thành dịch ngang một dải thẻ. Hết dải thì trang cuộn dọc tiếp như bình thường.

## So với bản thuần
**Bản thuần:** Dải thẻ là một hàng cuộn ngang native. Trên desktop phải shift + lăn chuột, kéo thanh cuộn ngang, hoặc vuốt touchpad hai ngón; nhiều người không biết có thẻ ẩn bên phải. Trang dọc vẫn cuộn bình thường.

**Có hiệu ứng:** Chỉ cần lăn chuột như thường, dải thẻ chạy ngang qua khung. Mọi thẻ đều được xem, theo thứ tự, không cần biết thao tác cuộn ngang.

**Tại sao khác:**
- *Lộ nội dung ẩn:* hàng cuộn ngang native có tỉ lệ khám phá thấp. Chuyển cuộn dọc thành ngang buộc mọi thẻ đi qua tầm mắt, nên được dùng cho câu chuyện tuần tự.
- *Tính mới thu hút chú ý:* hướng chuyển động bất ngờ tạo khoảnh khắc đáng nhớ, giá trị thương hiệu chứ không phải tác vụ.
- *Cái giá — scrolljacking:* NN/g xếp loại này vào scrolljacking: kết quả của cú lăn chuột không còn như người dùng dự đoán, họ mất cảm giác kiểm soát, không biết section còn kéo dài bao lâu, và thanh cuộn của trang nói sai vị trí thực (một đoạn dài thanh cuộn chỉ dành cho vài thẻ).
- *Tiền đình:* nội dung đi ngang khi tay đi dọc là xung đột hướng, gây khó chịu cho người nhạy cảm chuyển động.

**Khi bản thuần tốt hơn:** Hầu hết trường hợp. Người dùng muốn bỏ qua section (cuộn xuống tìm bảng giá) bị kẹt qua toàn bộ quãng trượt. Danh sách ngang có tính duyệt (sản phẩm, bài viết) nên là cuộn ngang native có snap hoặc carousel-snap-drag có nút, hoặc đơn giản là lưới dọc.

## Khi dùng / khi tránh
- **Dùng:** một section trưng bày trên landing/portfolio, timeline sản phẩm 3–5 mốc, khi trải nghiệm là một phần thông điệp.
- **Tránh:** nhiều section ngang trên một trang; hơn ~6 thẻ (quãng kẹt quá dài); nội dung người dùng cần tra cứu lại; mobile (vuốt dọc mà nội dung chạy ngang rất khó chịu, và vuốt ngang native đã tự nhiên).

## Thông số
- Tỉ lệ cuộn 1:1 (TRAVEL px dọc = TRAVEL px ngang). Tỉ lệ khác làm tốc độ bất ngờ, càng tăng cảm giác bị chiếm quyền.
- Section cao = chiều cao khung + quãng trượt; khung bên trong `position: sticky; top: 0; overflow: hidden`.
- Chỉ animate `x` của dải. Đo bề rộng dải thật (ResizeObserver) ở trang thật, không hardcode như demo.
- Có tín hiệu tiến độ (số thẻ, chấm) để người dùng biết còn bao xa.

## Lỗi thường gặp
- Quên nhánh reduced motion, hoặc chỉ đặt `x` về 0: nội dung bên phải bị cắt và không còn cách nào xem. Phải rơi về cuộn ngang native.
- Hardcode quãng trượt: đổi cỡ màn hình làm dải dừng sớm (mất thẻ cuối) hoặc trượt quá (khoảng trống).
- Thẻ có link/nút: tab bằng bàn phím tới thẻ khuất bên phải nhưng dải không dịch theo, focus nằm ngoài khung nhìn.
- Dùng trên trang có anchor link: nhảy tới anchor sau section tính sai vị trí.

## Ghi chú nền tảng
- **Web desktop:** nơi duy nhất nên cân nhắc. Kiểm tra cả touchpad (cuộn quán tính) và bàn phím (Space, PageDown).
- **Web mobile:** nên tắt, render cuộn ngang native với `scroll-snap-type: x mandatory`.
- **Native app:** không dùng; pager ngang native là lựa chọn đúng.

## Code (React + Motion — `Animated` là bản dùng; `Plain` để so sánh)
```tsx
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { k, useReduced } from "../demo-kit";

const cards = ["Kết nối ngân hàng", "Nhập hoá đơn", "Đối soát tự động", "Báo cáo thuế"];
const CARD_W = 220;
const GAP = 12;
const PAD = 16;
const STAGE_W = 360;
const STAGE_H = 220;
const INTRO_H = 100;
// Quãng trượt ngang = bề rộng dải thẻ trừ bề rộng khung nhìn
const TRACK_W = PAD * 2 + cards.length * CARD_W + (cards.length - 1) * GAP;
const TRAVEL = TRACK_W - STAGE_W;

const trackStyle = { display: "flex", gap: GAP, padding: `0 ${PAD}px`, width: "max-content", alignItems: "center", height: STAGE_H };
const cardStyle = { width: CARD_W, height: 140, flexShrink: 0, boxSizing: "border-box" as const };

function Cards() {
  return cards.map((c, i) => (
    <div key={c} className={k.card} style={cardStyle}>
      <p className={k.muted}>Bước {i + 1}</p>
      <strong>{c}</strong>
    </div>
  ));
}

function Intro() {
  return (
    <div style={{ height: INTRO_H, padding: PAD, boxSizing: "border-box" }}>
      <strong>Quy trình 4 bước</strong>
      <p className={k.muted}>↓ Cuộn tiếp</p>
    </div>
  );
}

const outro = <p className={k.muted} style={{ padding: PAD, height: 160, margin: 0 }}>Hết phần quy trình.</p>;

/** Bản thuần: dải thẻ cuộn ngang native (vuốt / shift+lăn chuột), trang cuộn dọc bình thường */
function NativeRow() {
  return (
    <>
      <Intro />
      <div style={{ overflowX: "auto" }}>
        <div style={{ ...trackStyle, height: 172 }}><Cards /></div>
      </div>
      {outro}
    </>
  );
}

export function Plain() {
  return (
    <div className={k.scroller} style={{ padding: 0 }}>
      <NativeRow />
    </div>
  );
}

export function Animated() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReduced();
  const { scrollY } = useScroll({ container: ref });
  // Section bắt đầu ở INTRO_H. Trong TRAVEL px cuộn dọc tiếp theo, dải thẻ trượt ngang đúng TRAVEL px (tỉ lệ 1:1:
  // một nấc lăn chuột = một khoảng ngang bằng nhau, người dùng đoán được tốc độ).
  const x = useTransform(scrollY, [INTRO_H, INTRO_H + TRAVEL], [0, -TRAVEL]);

  return (
    <div ref={ref} className={k.scroller} style={{ padding: 0 }}>
      {reduce ? (
        // Reduced motion: KHÔNG chiếm quyền cuộn. Trả về dải cuộn ngang native, người dùng tự quyết.
        <NativeRow />
      ) : (
        <>
          <Intro />
          {/* Section cao = khung + quãng trượt. Bên trong sticky dính trên cùng trong lúc cuộn qua section. */}
          <section style={{ height: STAGE_H + TRAVEL }} aria-label="Quy trình 4 bước">
            <div style={{ position: "sticky", top: 0, height: STAGE_H, overflow: "hidden" }}>
              <motion.div style={{ ...trackStyle, x }}>
                <Cards />
              </motion.div>
            </div>
          </section>
          {outro}
        </>
      )}
    </div>
  );
}
```

Nguồn: [NN/g — Scrolljacking 101](https://www.nngroup.com/articles/scrolljacking-101/) · [Motion — useScroll](https://motion.dev/docs/react-use-scroll) · [WCAG 2.3.3 — Animation from Interactions](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html)
