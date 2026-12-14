<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# thumb-zone-actions — Hành động chính trong tầm ngón cái trên mobile
Bố cục, chữ & khoảng cách · Hướng dẫn sử dụng (usage guideline) · nên

> Trên mobile, hành động chính của màn hình nằm ở nửa dưới, trong tầm ngón cái (ví dụ thanh dưới cố định). Hành động nguy hiểm cấp trang (xoá cả bài, huỷ chiến dịch) không đặt ở chỗ ngón cái chạm nhiều nhất, không sát nút chính, không mang kiểu nút chính.

- **Liên quan:** `touch-target-size`, `one-primary-action`, `consistent-placement`, `delete-on-item`, `confirm-delete-and-edit`, `red-means-danger`


## Quy tắc
- Màn hình mobile có một hành động chính (Đăng bài, Lưu, Thanh toán): đặt ở **nửa dưới** màn hình, thường là thanh dưới cố định, nút đủ rộng để chạm bằng ngón cái.
- Thanh dưới cố định không che nội dung cuối trang: chừa `padding-bottom` bằng chiều cao thanh, cộng `env(safe-area-inset-bottom)`.
- Hành động nguy hiểm **cấp trang** (Xoá bài nháp, Huỷ chiến dịch, Đăng xuất) không nằm ở thanh dưới, không đứng sát nút chính, không dùng kiểu nút chính. Đặt nó ở thanh trên, vẫn hiện rõ, không giấu vào menu.
- Nút xoá trên **từng mục** trong danh sách vẫn theo `delete-on-item`: ngay trên mục, cạnh nút sửa. Quy tắc này chỉ nói về thanh cố định và hành động cấp trang.
- Bấm hành động nguy hiểm vẫn mở dialog xác nhận (`confirm-delete-and-edit`).
- Cỡ vùng bấm theo `touch-target-size`; quy tắc này chỉ nói về vị trí.

## Vì sao
Trên điện thoại, nút chính ở góc trên bắt người dùng đổi cách cầm máy, còn chỗ dễ chạm nhất lại dễ bị chạm nhầm nhất. Apple HIG ghi rằng điều khiển ở vùng giữa hoặc dưới màn hình dễ với và thoải mái hơn. Apple cũng dặn không gán vai trò nút chính cho hành động phá huỷ, vì người ta hay bấm nút nổi bật mà không đọc. NN/g cho thấy hành động hậu quả lớn đặt đúng chỗ tay quen bấm thì dễ bị chạm nhầm; với thanh cố định cấp trang trên điện thoại, chỗ đó là thanh dưới.

## Sai và đúng
**Sai:** Màn "Bài nháp" trên điện thoại: nút "Đăng" nhỏ ở góc trên bên phải, xa ngón cái. Thanh dưới cố định, chỗ ngón cái nghỉ, lại là nút "Xoá bản nháp" rộng cả màn.
**Đúng:** Cùng màn đó: thanh dưới cố định có "Lưu nháp" (viền) và "Đăng bài" (nút chính), trong tầm ngón cái. Nút xoá (icon thùng rác đỏ) vẫn hiện rõ ở thanh trên, có nhãn "Xoá bản nháp".
**Tại sao khác:** Việc làm nhiều nhất nằm đúng chỗ ngón cái tới dễ nhất. Việc không lấy lại được phải với tay lên mới bấm được, nên khó chạm nhầm.

## Ngoại lệ
- Màn hình máy tính, máy tính bảng dùng bàn phím và chuột: hành động chính đặt theo bố cục chung (`consistent-placement`), không cần dồn xuống dưới.
- Màn có bàn phím ảo đang mở (đang gõ bình luận): nút gửi nằm ngay trên bàn phím, cạnh ô nhập.
- Màn mà xoá là việc chính (thùng rác, dọn bản nháp hàng loạt): nút xoá được ở thanh dưới, vẫn qua dialog xác nhận.

## Cách kiểm
- Mở màn hình ở giả lập điện thoại: hành động chính nằm ở nửa dưới.
- Cầm điện thoại thật một tay: chạm được nút chính mà không đổi cách cầm.
- Xem thanh dưới cố định: không có nút xoá, huỷ hay đăng xuất.
- Cuộn tới cuối trang: thanh dưới không che dòng nội dung cuối.
- Nút xoá cấp trang vẫn thấy ngay, không nằm trong menu ⋯.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import type { ReactNode } from "react";
import { k } from "../demo-kit";

const PHONE_W = 172, PHONE_H = 236, BAR_H = 56, TOP_H = 46;

const phone = { position: "absolute", left: 16, top: 12, width: PHONE_W, height: PHONE_H, borderRadius: 22, border: "5px solid var(--k-fg)", background: "var(--k-bg)", overflow: "hidden", boxSizing: "border-box" } as const;
const topBar = { position: "absolute", top: 0, left: 0, right: 0, height: TOP_H, display: "flex", alignItems: "center", gap: 0, padding: "0 2px", borderBottom: "1px solid var(--k-line)", background: "var(--k-bg)", zIndex: 2 } as const;
const iconBtn = { appearance: "none", border: 0, background: "transparent", color: "var(--k-fg)", width: 44, height: 44, borderRadius: 8, fontSize: 16, lineHeight: 1, cursor: "pointer", display: "grid", placeItems: "center", flex: "none" } as const;
const bottomBar = { position: "absolute", left: 0, right: 0, bottom: 0, height: BAR_H, display: "flex", alignItems: "center", gap: 6, padding: "0 8px", borderTop: "1px solid var(--k-line)", background: "var(--k-bg)", zIndex: 2 } as const;
const note = { position: "absolute", left: PHONE_W + 30, right: 12, fontSize: 12, lineHeight: 1.35, margin: 0 } as const;

function Trash() {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2.5 4h11M6 4V2.5h4V4M4 4l.7 9.5h6.6L12 4M6.8 6.5v4.5M9.2 6.5v4.5" />
    </svg>
  );
}

/** Khung điện thoại thu nhỏ (không scale chữ): nội dung bài nháp + vùng ngón cái tô nhạt ở nửa dưới. */
function Phone({ top, bottom }: { top: ReactNode; bottom: ReactNode }) {
  return (
    <div style={phone}>
      <div style={topBar}>
        <button type="button" aria-label="Quay lại" title="Quay lại" style={iconBtn}>‹</button>
        <strong style={{ flex: 1, fontSize: 13 }}>Bài nháp</strong>
        {top}
      </div>
      <div style={{ position: "absolute", top: TOP_H + 8, left: 10, right: 10, fontSize: 12, lineHeight: 1.45 }}>
        <p style={{ margin: "0 0 4px", fontWeight: 600 }}>Ưu đãi Black Friday</p>
        <p className={k.muted} style={{ margin: 0 }}>Giảm 30% học phí khoá Canva cơ bản đến hết 30/11.</p>
      </div>
      {/* Vùng ngón cái: nửa dưới màn hình (chỉ để minh hoạ) */}
      <div aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: "50%", background: "rgb(47 91 234 / .08)", borderTop: "1px dashed rgb(47 91 234 / .45)" }} />
      <div style={bottomBar}>{bottom}</div>
    </div>
  );
}

/** Sai: nút chính "Đăng" nhỏ ở góc trên; chỗ ngón cái chạm nhiều nhất lại là nút xoá rộng cả màn. */
export function Wrong() {
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <Phone
        top={<button type="button" className={k.btn} style={{ padding: "6px 9px", fontSize: 12 }}>Đăng</button>}
        bottom={<button type="button" className={k.btnGhost} style={{ flex: 1, height: 44, fontSize: 12, color: "var(--k-danger)" }}>Xoá bản nháp</button>}
      />
      <p style={{ ...note, top: 22 }}>Nút chính ở góc trên: phải đổi tay cầm mới bấm được</p>
      <p style={{ ...note, top: 168 }}>Chỗ ngón cái nghỉ là nút xoá: dễ chạm nhầm</p>
    </div>
  );
}

/** Đúng: thanh dưới có Lưu nháp + Đăng bài trong tầm ngón cái; xoá vẫn hiện rõ ở thanh trên, xa nút chính. */
export function Right() {
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <Phone
        top={<button type="button" aria-label="Xoá bản nháp" title="Xoá bản nháp" style={{ ...iconBtn, color: "var(--k-danger)" }}><Trash /></button>}
        bottom={<>
          <button type="button" className={k.btnGhost} style={{ flex: 1, height: 44, padding: 0, fontSize: 12 }}>Lưu nháp</button>
          <button type="button" className={k.btn} style={{ flex: 1, height: 44, padding: 0, fontSize: 12 }}>Đăng bài</button>
        </>}
      />
      <p style={{ ...note, top: 22 }}>Xoá vẫn hiện rõ, phải với lên mới chạm</p>
      <p style={{ ...note, top: 168 }}>Đăng bài nằm trong tầm ngón cái</p>
    </div>
  );
}
```

Nguồn: [Apple HIG — Designing for iOS (Best practices)](https://developer.apple.com/design/human-interface-guidelines/designing-for-ios) · [Apple HIG — Buttons (Role)](https://developer.apple.com/design/human-interface-guidelines/buttons) · [NN/g — Dangerous UX: Consequential Options Close to Benign Options](https://www.nngroup.com/articles/proximity-consequential-options/)
