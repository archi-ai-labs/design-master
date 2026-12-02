<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# no-glow-affordance — Không dùng quầng sáng để gây chú ý trong app làm việc
Phong cách, chống na ná · Hướng dẫn sử dụng (usage guideline) · nên

> Trong app làm việc (SaaS, fintech, trang quản trị, dashboard, form), không dùng quầng sáng (glow, bóng màu nhoè, viền neon) để báo thứ bấm được hay quan trọng; dùng hình nút, tương phản, một nút chính. Landing page được dùng glow ở hero, CTA.

- **Liên quan:** `one-primary-action`, `attention-is-warm`, `attention-budget`, `visible-focus`, `gradient-for-depth`, `key-control-prominent`, `motion-has-purpose-and-respects-reduced`

## Quy tắc
- Phạm vi: app làm việc, nơi người dùng thao tác hằng ngày (SaaS, fintech, trang quản trị, dashboard, form).
- Ở đó không đặt quầng sáng màu quanh nút, thẻ, huy hiệu hay ô nhập: `box-shadow` màu nhấn lan rộng, `drop-shadow` màu, viền neon, chấm phát sáng.
- Thứ bấm được nhận ra nhờ **tín hiệu quen thuộc**: hình nút có nền đặc hoặc viền, chữ tương phản rõ, đặt ở chỗ người dùng quen tìm.
- Thứ quan trọng nổi lên nhờ **một nút chính** trong vùng (`one-primary-action`), màu trạng thái có nghĩa (`attention-is-warm`) và vị trí đầu vùng.
- Bóng đổ chỉ để báo **lớp** (thẻ, popover, dialog nằm trên nền): màu xám trung tính, cùng một thang cho cả sản phẩm.
- Landing, trang marketing (trang có nhiệm vụ thuyết phục): xem "Ngoại lệ".

## Vì sao
Trong app dùng cả ngày, quầng sáng làm mọi thứ trông như đang "gào" lên, nên mắt không còn biết đâu mới thật sự cần mình. Bộ quy tắc baseline-ui ghi rõ không dùng glow làm tín hiệu chính cho thứ bấm được. Nghiên cứu của NN/g cho thấy thứ giúp người dùng nhận ra nút là hình dạng, độ tương phản và vị trí quen thuộc; trang thiếu tín hiệu rõ làm người dùng mất thêm 22% thời gian tìm. NN/g cũng chỉ ra hiệu ứng thuần thẩm mỹ (bóng dài, icon "như đang phát sáng") không thêm thông tin, thậm chí gây khó hiểu. Landing page thì khác: người xem lướt qua một lần, ít thao tác, và glow ở hero, CTA là một phần của cảm xúc thương hiệu.

## Sai và đúng
**Sai:** Thẻ "Bài chờ duyệt" có quầng tím quanh cả thẻ, nút "Duyệt cả 2 bài" toả sáng xanh, huy hiệu "2 bài" phát sáng cam.
**Đúng:** Cùng thẻ, cùng nút. Thẻ chỉ có viền xám; "Duyệt cả 2 bài" là nút nền đặc, "Mở danh sách" là nút viền; huy hiệu cam nhạt, không quầng.
**Tại sao khác:** Nút chính vẫn nổi nhất vì nó là khối đặc duy nhất, không cần phát sáng. Ba quầng sáng ở bản sai tranh nhau, nên không cái nào thật sự nổi.

## Ngoại lệ
- Landing, trang marketing (DESIGN.md ghi hệ thống `marketing`, hoặc trang có nhiệm vụ thuyết phục): được dùng glow ở hero và nút CTA, miễn là tắt glow đi CTA vẫn nhận ra được là nút nhờ hình nút, tương phản và vị trí.
- Glow có chuyển động trên landing (nhấp nháy, toả ra) phải đứng yên khi bật giảm chuyển động (`motion-has-purpose-and-respects-reduced`).
- Vòng focus bàn phím (`visible-focus`) không phải glow trang trí: giữ vòng liền, rõ nét.
- Bóng đổ xám trung tính báo độ cao của popover, dialog, thẻ kéo được.
- Thương hiệu hoặc sản phẩm có phong cách neon có chủ đích (game, sự kiện): ghi trong DESIGN.md; vẫn không dùng glow thay cho hình nút.

## Cách kiểm
- Xác định loại trang: app làm việc hay landing / marketing. Landing thì chỉ kiểm hai bước cuối.
- App làm việc: tìm `box-shadow`, `drop-shadow`, `shadow-[` có màu không phải xám/đen; mỗi chỗ phải là vòng focus hoặc ngoại lệ đã ghi.
- App làm việc: tìm `blur` hay `shadow` dùng màu nhấn (tím, xanh, hồng) quanh nút, thẻ, huy hiệu; bỏ.
- Tắt hết bóng màu trên màn hình: vẫn chỉ ra được nút chính và thứ cần chú ý của mỗi vùng.
- Glow có chuyển động: bật giảm chuyển động rồi tải lại, glow đứng yên; `npm run lint:motion` không báo lỗi.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useId, type CSSProperties } from "react";
import { k } from "../demo-kit";

const POSTS = [
  { title: "Ra mắt khoá IELTS", meta: "Facebook · 09:00, 02/12" },
  { title: "Ưu đãi cuối năm", meta: "TikTok · 19:30, 02/12" },
];

type Look = { card: CSSProperties; primary: CSSProperties; badge: CSSProperties };

function Pending({ look }: { look: Look }) {
  const id = useId();
  return (
    <div style={{ padding: 20 }}>
      <section className={k.card} aria-labelledby={id} style={{ display: "grid", gap: 10, padding: 14, ...look.card }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <h2 id={id} style={{ margin: 0, fontSize: 15 }}>Bài chờ duyệt</h2>
          <span style={{ padding: "3px 8px", borderRadius: 999, background: "var(--k-warn-soft)", color: "var(--k-warn)", fontSize: 12, fontWeight: 600, ...look.badge }}>2 bài</span>
        </div>
        <ul className={k.list} style={{ gap: 6 }}>
          {POSTS.map((p) => (
            <li key={p.title} style={{ display: "flex", justifyContent: "space-between", gap: 8, fontSize: 13 }}>
              <span style={{ fontWeight: 500 }}>{p.title}</span>
              <span className={k.muted} style={{ margin: 0 }}>{p.meta}</span>
            </li>
          ))}
        </ul>
        <div role="group" aria-label="Thao tác duyệt" style={{ display: "flex", gap: 8 }}>
          <button type="button" className={k.btn} style={{ padding: "9px 12px", fontSize: 13, ...look.primary }}>Duyệt cả 2 bài</button>
          <button type="button" className={k.btnGhost} style={{ padding: "9px 12px", fontSize: 13 }}>Mở danh sách</button>
        </div>
      </section>
    </div>
  );
}

/** Sai: quầng sáng màu quanh thẻ, nút chính và huy hiệu để "gây chú ý". Ba quầng tranh nhau. */
export function Wrong() {
  return (
    <Pending look={{
      card: { borderColor: "rgb(124 58 237 / .45)", boxShadow: "0 0 24px 2px rgb(124 58 237 / .35)" },
      primary: { boxShadow: "0 0 16px 3px rgb(47 91 234 / .6)" },
      badge: { boxShadow: "0 0 10px 2px rgb(245 158 11 / .7)" },
    }} />
  );
}

/** Đúng: không quầng nào. Nút chính nổi vì là khối đặc duy nhất; huy hiệu cam nhạt báo chờ. */
export function Right() {
  return <Pending look={{ card: {}, primary: {}, badge: {} }} />;
}
```

Nguồn: [ibelick/skills — baseline-ui (Design: glow effects)](https://github.com/ibelick/skills/blob/d6b14c379c5b5450d2a2584e27ee722a799d30fb/skills/baseline-ui/SKILL.md) · [NN/g — Flat UI Elements Attract Less Attention and Cause Uncertainty](https://www.nngroup.com/articles/flat-ui-less-attention-cause-uncertainty/) · [NN/g — Flat Design: Its Origins, Its Problems, and Why Flat 2.0 Is Better](https://www.nngroup.com/articles/flat-design/)
