<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# disabled-explains-why — Nút bị khoá phải nói vì sao
Điều khiển & nhận biết · Hướng dẫn sử dụng (usage guideline) · nên

> Điều khiển khoá tạm thời nói vì sao và cách mở khoá bằng bong bóng khi rê chuột hoặc focus, Esc tắt được; dùng aria-disabled. Quyền không bao giờ có thì ẩn hẳn. Trong danh sách, mục khoá nằm dưới mục mở được.

- **Liên quan:** `submit-after-required`, `delete-on-item`, `keyboard-reachable`, `visible-focus`, `contrast-aa`, `busy-submit`, `tooltip-delay`, `button-state-morph`


## Quy tắc
- Áp cho điều khiển **tạm thời** chưa dùng được: chờ duyệt, chưa chọn mục nào, hết hạn mức, đang có người khác sửa, form còn thiếu trường bắt buộc.
- Nút gửi chính của form cũng thuộc quy tắc này: nó bị khoá chứ không ẩn, bong bóng nêu các trường còn thiếu (chi tiết ở `submit-after-required`).
- Lời giải thích nói hai điều: **vì sao** bị khoá và **làm gì** để mở ("Bài cần được duyệt trước khi đăng. Nhờ quản lý duyệt.").
- Lời giải thích là **bong bóng** (tooltip) gắn trên chính điều khiển đó:
  - mở khi rê chuột vào và khi focus bằng bàn phím;
  - Esc tắt được; rê chuột từ điều khiển sang bong bóng thì nó không biến mất; không tự tắt khi con trỏ hay focus còn ở đó (WCAG 1.4.13);
  - có `role="tooltip"`, nối với điều khiển bằng `aria-describedby`.
- Không thêm dòng chữ riêng trên màn hình để giải thích: dòng đó chiếm chỗ và người dùng không rõ nó dành cho nút nào.
- Khoá bằng `aria-disabled="true"`, không dùng thuộc tính `disabled`, để điều khiển vẫn nhận focus và trình đọc màn hình đọc được nó.
- `aria-disabled` không tự chặn gì: hàm xử lý phải bỏ qua cả bấm chuột lẫn Enter, Space.
- Trông khác hẳn trạng thái dùng được (nền xám, chữ trung tính, con trỏ "cấm"), nhưng chữ vẫn đạt tương phản của `contrast-aa`. Không dùng đỏ hay cam cho trạng thái khoá.
- Hết lý do khoá thì mở ngay, bong bóng biến mất.
- **Danh sách trộn mục mở được với mục bị khoá** (tài liệu, bài học, gói, tính năng):
  - mọi mục mở được đứng trên, mọi mục bị khoá xếp dưới;
  - mục bị khoá nhạt hơn mục mở (icon ổ khoá, chữ trung tính, không tô màu nhấn), nhưng tên vẫn đạt tương phản của `contrast-aa`;
  - lý do khoá theo đúng cách ở trên (bong bóng), hoặc một dòng chung đầu nhóm khoá nếu cả nhóm cùng một lý do ("Mở khi lên gói Đồng hành").

## Vì sao
Nút xám không nói gì khiến người dùng tưởng app hỏng hoặc mình làm sai, rồi bấm mãi hay bỏ đi. NN/g nêu đúng vấn đề này: nút trông bấm được mà không phản hồi gì. Nút có thuộc tính `disabled` còn bị bỏ khỏi thứ tự Tab, nên người dùng bàn phím và trình đọc màn hình không biết nó tồn tại. APG khuyên giữ focus được cho điều khiển bị khoá khi người dùng cần biết nó có ở đó. Bong bóng đặt lời giải thích đúng trên nút được hỏi, nên không ai phải đoán nó nói về nút nào.

## Sai và đúng
**Sai:** Thẻ bài "Ra mắt khoá IELTS" (Chờ duyệt) có nút "Đăng ngay" xám nhạt, dùng `disabled`. Rê chuột vào không có gì hiện ra. Tab nhảy qua nút, bấm vào không có gì xảy ra.
**Đúng:** Cùng thẻ. Nút "Đăng ngay" xám nhưng vẫn đọc rõ, dùng `aria-disabled`. Rê chuột vào nút, hoặc Tab tới nút (có vòng focus), thì ngay dưới nút hiện bong bóng "Bài cần được duyệt trước khi đăng. Nhờ chị Lan (quản lý) duyệt.", nối bằng `aria-describedby`. Esc tắt bong bóng.
**Tại sao khác:** Người dùng biết vì sao chưa đăng được và phải làm gì tiếp, ngay tại nút họ đang nhìn. Người dùng bàn phím và trình đọc màn hình cũng tới được nút và nghe được lý do.

## Ngoại lệ
- Màn cảm ứng không có rê chuột: chạm vào điều khiển đang khoá thì mở bong bóng giải thích.
- Người dùng không bao giờ có quyền làm việc đó (vai trò chỉ xem, gói không có tính năng): ẩn hẳn điều khiển, không khoá.
- Nút đang gửi: theo `busy-submit`, chữ "Đang …" trên nút đã là lời giải thích.
- Danh sách phải học theo thứ tự (bài 1, bài 2, bài 3…): giữ nguyên thứ tự, mục khoá vẫn nằm đúng chỗ của nó, chỉ nhạt hơn.
- Nút mà lý do khoá đã hiển nhiên từ điều khiển bên cạnh (nút "Trang sau" ở trang cuối): được dùng `disabled`, không cần chữ (APG).

## Cách kiểm
- Rê chuột lần lượt vào từng nút đang khoá trên màn hình: nút nào cũng mở bong bóng nói vì sao và cách mở khoá.
- Tìm dòng chữ giải thích nằm riêng cạnh nút khoá: phải không có.
- Dùng Tab đi qua màn hình: focus dừng được ở nút bị khoá, có vòng focus thấy rõ, bong bóng mở theo.
- Khi bong bóng đang mở: nhấn Esc thì tắt; rê chuột từ nút sang bong bóng thì nó vẫn còn.
- Bật trình đọc màn hình, focus vào nút: nghe "không khả dụng" (dimmed/unavailable) và câu giải thích.
- Bấm, Enter, Space trên nút bị khoá: không có gì được gửi đi.
- Trên điện thoại, chạm vào nút bị khoá: bong bóng giải thích mở ra.
- Đăng nhập bằng tài khoản không có quyền: không thấy nút, chứ không phải thấy nút bị khoá.
- Mở một danh sách có cả mục khoá lẫn mục mở (không phải danh sách theo thứ tự học): không mục khoá nào nằm trên mục mở; tên mục khoá vẫn đạt 4.5:1.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useEffect, useId, useState, type KeyboardEvent, type MouseEvent, type ReactNode } from "react";
import { k } from "../demo-kit";

const small = { padding: "7px 12px", fontSize: 13 } as const;

function PostCard({ children }: { children: ReactNode }) {
  return (
    <div style={{ padding: 16 }}>
      <section className={k.card} aria-label="Bài Ra mắt khoá IELTS" style={{ display: "grid", gap: 8 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
          <strong style={{ fontSize: 14 }}>Ra mắt khoá IELTS</strong>
          <span style={{ fontSize: 12, fontWeight: 600, padding: "2px 8px", borderRadius: 999, background: "var(--k-warn-soft)", color: "var(--k-warn)" }}>Chờ duyệt</span>
        </div>
        <span className={k.muted} style={{ margin: 0 }}>Đăng 05/12/2026 19:30 · Lan phụ trách</span>
        {children}
      </section>
    </div>
  );
}

const editBtn = <button type="button" className={k.btnGhost} style={small}>✎ Sửa</button>;

/** Sai: nút xám dùng disabled, không nói vì sao; rê chuột không có gì, Tab bỏ qua nó. */
export function Wrong() {
  return (
    <PostCard>
      <div style={{ display: "flex", gap: 8 }}>
        {editBtn}
        <button type="button" data-publish disabled className={k.btn} style={{ ...small, background: "var(--k-line)", color: "#b4b8c2", cursor: "not-allowed" }}>Đăng ngay</button>
      </div>
    </PostCard>
  );
}

/**
 * Đúng: aria-disabled (vẫn nhận focus). Rê chuột hoặc focus thì bong bóng giải thích hiện ngay dưới nút,
 * nối bằng aria-describedby; Esc tắt; rê sang bong bóng không làm nó biến mất. Màn cảm ứng: bấm nút để mở bong bóng.
 * Hàm xử lý tự chặn bấm, Enter, Space.
 */
export function Right() {
  const id = useId();
  const [hover, setHover] = useState(false);
  const [focused, setFocused] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const locked = true; // bài chưa được duyệt
  const open = locked && (hover || focused || pinned) && !dismissed;

  // WCAG 1.4.13: Esc tắt bong bóng mà không cần dời chuột hay focus.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: globalThis.KeyboardEvent) => { if (e.key === "Escape") { setDismissed(true); setPinned(false); } };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const block = (e: MouseEvent | KeyboardEvent) => {
    if (!locked) return;
    const key = (e as KeyboardEvent).key;
    if (e.type === "click" || key === "Enter" || key === " ") {
      e.preventDefault();
      if (e.type === "click") { setPinned((p) => !p); setDismissed(false); } // chạm trên màn cảm ứng mở lời giải thích
    }
  };

  return (
    <PostCard>
      <div style={{ display: "flex", gap: 8 }}>
        {editBtn}
        <span style={{ position: "relative", display: "inline-flex" }}
          onMouseEnter={() => { setHover(true); setDismissed(false); }} onMouseLeave={() => setHover(false)}>
          <button type="button" data-publish className={k.btn} aria-disabled={locked} aria-describedby={`${id}-why`}
            onClick={block} onKeyDown={block}
            onFocus={() => { setFocused(true); setDismissed(false); }} onBlur={() => { setFocused(false); setPinned(false); }}
            style={{ ...small, background: "#c9ccd3", color: "#4a4f5a", cursor: "not-allowed",
              outline: focused ? "2px solid var(--k-accent)" : "none", outlineOffset: 2 }}>
            Đăng ngay
          </button>
          <span role="tooltip" id={`${id}-why`} style={{ position: "absolute", left: 0, top: "100%", paddingTop: 8, zIndex: 2, visibility: open ? "visible" : "hidden" }}>
            <span aria-hidden="true" style={{ position: "absolute", left: 22, top: 4, width: 8, height: 8, background: "var(--k-fg)", transform: "rotate(45deg)" }} />
            <span style={{ display: "block", width: 220, background: "var(--k-fg)", color: "#fff", fontSize: 12, lineHeight: 1.4, padding: "7px 10px", borderRadius: 6, boxShadow: "0 4px 12px rgb(16 24 40 / .18)" }}>
              Bài cần được duyệt trước khi đăng. Nhờ chị Lan (quản lý) duyệt.
            </span>
          </span>
        </span>
      </div>
    </PostCard>
  );
}
```

Nguồn: [WAI-ARIA APG — Keyboard interface: focusability of disabled controls](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/#focusabilityofdisabledcontrols) · [MDN — aria-disabled](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-disabled) · [WCAG 2.2 Understanding 1.4.13 — Content on Hover or Focus](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html) · [NN/g — Why Disabled Buttons Hurt UX (and How to Fix Them)](https://www.nngroup.com/videos/why-disabled-buttons-hurt-ux-and-how-to-fix-them/) · [GOV.UK Design System — Button: disabled buttons](https://design-system.service.gov.uk/components/button/)
