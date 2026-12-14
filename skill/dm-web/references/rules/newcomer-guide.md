<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# newcomer-guide — Người mới có hướng dẫn, quản trị thì không tự bật
Trang & tab · Mẫu giải pháp UX (pattern) · nên

> App cho khách, nhất là người không rành công nghệ, có hướng dẫn người mới: video ngắn và chỉ từng bước ngay trên trang, mở lại được từ nút “Hướng dẫn”. Khu quản trị, nhân sự không tự bật hướng dẫn; chỉ có nút để mở khi cần.

Người dùng: “Có cả video và hướng dẫn trực tiếp với người mới / admin thì k cần bật hướng dẫn luôn”

- **Liên quan:** `focus-return`, `separate-staff-login`, `consistent-placement`


## Quy tắc
- Lần đầu khách vào app (hoặc vào một tính năng mới), hiện thẻ chỉ từng bước đặt ngay cạnh nút hay ô nó nói tới ("Bước 1/3: Bấm Đăng ký học…"), có nút "Tiếp" và "Bỏ qua".
- Kèm **video ngắn** quay đúng màn hình đó, mở từ thẻ hướng dẫn. Video có phụ đề, không tự phát tiếng.
- Nút **"Hướng dẫn"** (icon kèm chữ) luôn ở cùng một chỗ trên header, mở lại cả video và các bước bất cứ lúc nào (`consistent-placement`).
- Bỏ qua hay làm xong thì nhớ lại, không tự hiện lại mỗi lần vào.
- Thẻ hướng dẫn không che kín màn: phần còn lại của trang vẫn thấy và bấm được. Mở thẻ thì focus vào thẻ, đóng thì focus về chỗ cũ (`focus-return`).
- Thẻ hiện ra nhẹ, không bay từ xa; bật giảm chuyển động thì hiện ngay.
- Khu quản trị, nhân sự **không bao giờ tự bật** hướng dẫn hay lớp phủ chỉ dẫn; chỉ có nút "Hướng dẫn" ở header.

## Vì sao
Người không rành công nghệ mở app lần đầu thường không biết bắt đầu từ đâu, và chỉ tận tay trên chính màn hình giúp họ làm được việc đầu tiên mà không phải gọi hỏi. Video hợp với người muốn xem trước, thẻ từng bước hợp với người muốn làm luôn. Nhân sự dùng app hằng ngày và đã được hướng dẫn riêng, nên một lớp phủ tự bật chỉ chắn việc của họ; họ cần nút để tự mở khi gặp chỗ chưa quen.

## Sai và đúng
**Sai:** Hai màn chồng nhau. Màn phụ huynh chỉ có nút "Đăng ký học", không có hướng dẫn hay nút mở hướng dẫn. Màn quản trị bị lớp tối phủ kín, giữa màn là thẻ hướng dẫn tự bật "Bước 1/5".
**Đúng:** Cùng hai màn. Màn phụ huynh có thẻ "Bước 1/3" chỉ vào nút "Đăng ký học", kèm nút "Xem video", "Tiếp" và nút ✕ để bỏ qua; header có nút "Hướng dẫn". Màn quản trị không có lớp phủ, header chỉ có nút "Hướng dẫn".
**Tại sao khác:** Người mới được chỉ đúng việc đầu tiên ngay trên trang, còn nhân sự làm việc ngay mà vẫn mở được hướng dẫn khi cần.

## Ngoại lệ
- Công cụ chỉ dành cho nhân sự đã được đào tạo: chỉ cần nút "Hướng dẫn", không cần thẻ từng bước tự hiện.
- Tính năng mới đổi hẳn cách làm một việc quen ở khu quản trị: được hiện một dòng báo nhỏ, không che trang, kèm link mở hướng dẫn; vẫn không tự bật các bước.

## Cách kiểm
- Mở app khách bằng tài khoản mới: thẻ bước 1 hiện cạnh đúng nút đầu tiên cần bấm, có video và nút "Bỏ qua".
- Bỏ qua rồi tải lại trang: hướng dẫn không tự hiện lại; bấm "Hướng dẫn" trên header thì mở lại được.
- Đăng nhập khu quản trị bằng tài khoản mới: không có lớp phủ hay thẻ nào tự bật; header có nút "Hướng dẫn".
- Dùng phím Tab mở rồi đóng thẻ hướng dẫn: focus vào thẻ khi mở, về nút cũ khi đóng.
- Bật giảm chuyển động: thẻ hiện ngay, không trượt hay phóng to.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import type { CSSProperties, ReactNode } from "react";
import { k } from "../demo-kit";

const small: CSSProperties = { padding: "4px 10px", fontSize: 12 };
const CLASSES = ["Lớp vẽ sáng thứ Bảy", "Lớp vẽ chiều Chủ nhật"];

function HelpButton() {
  return (
    <button type="button" className={k.btnGhost} style={{ ...small, display: "inline-flex", alignItems: "center", gap: 4 }}>
      <span aria-hidden="true" style={{ display: "inline-grid", placeItems: "center", width: 14, height: 14, borderRadius: "50%", boxShadow: "inset 0 0 0 1.5px currentColor", fontSize: 10, fontWeight: 700 }}>?</span>
      Hướng dẫn
    </button>
  );
}

/** Một màn nhỏ: header (tên + chỗ cho nút Hướng dẫn) và thân. */
function Screen({ title, help, grow, children }: { title: string; help: boolean; grow: number; children: ReactNode }) {
  return (
    <section aria-label={title} style={{ position: "relative", flex: grow, minHeight: 0, display: "grid", gridTemplateRows: "auto 1fr", background: "var(--k-bg)", border: "1px solid var(--k-line)", borderRadius: 10, overflow: "hidden" }}>
      <header style={{ display: "flex", alignItems: "center", minHeight: 30, padding: "3px 8px", borderBottom: "1px solid var(--k-line)" }}>
        <strong style={{ fontSize: 13, marginRight: "auto" }}>{title}</strong>
        {help && <HelpButton />}
      </header>
      {children}
    </section>
  );
}

/** Thẻ chỉ từng bước, đặt cạnh nút nó nói tới, mũi tên chỉ sang trái. */
function StepCard() {
  return (
    <div role="dialog" aria-label="Hướng dẫn, bước 1 trên 3" className={k.panel}
      style={{ position: "relative", padding: "6px 10px", display: "grid", gap: 4, width: 196, boxShadow: "0 4px 12px rgb(16 24 40 / .14)" }}>
      <span aria-hidden="true" style={{ position: "absolute", left: -6, top: "50%", width: 10, height: 10, marginTop: -5, background: "var(--k-bg)", borderLeft: "1px solid var(--k-line)", borderBottom: "1px solid var(--k-line)", transform: "rotate(45deg)" }} />
      <span style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontSize: 12, color: "var(--k-muted)" }}>Bước 1/3</span>
        <button type="button" aria-label="Bỏ qua hướng dẫn" title="Bỏ qua hướng dẫn"
          style={{ all: "unset", cursor: "pointer", display: "grid", placeItems: "center", width: 24, height: 24, margin: "-4px -6px -4px 0", borderRadius: 6, fontSize: 13, color: "var(--k-muted)" }}>
          <span aria-hidden="true">✕</span>
        </button>
      </span>
      <span style={{ fontSize: 12 }}>Bấm “Đăng ký học” để chọn lớp.</span>
      <span style={{ display: "flex", gap: 6 }}>
        <button type="button" className={k.btnGhost} style={small}><span aria-hidden="true">▶ </span>Xem video</button>
        <button type="button" className={k.btn} style={small}>Tiếp</button>
      </span>
    </div>
  );
}

function Scene({ right }: { right: boolean }) {
  return (
    <div style={{ position: "absolute", inset: 0, padding: 10, display: "flex", flexDirection: "column", gap: 8 }}>
      <Screen title="Bee Center" help={right} grow={1.25}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "0 10px" }}>
          <button type="button" className={k.btn} style={{ padding: "7px 12px", fontSize: 13 }}>Đăng ký học</button>
          {right && <StepCard />}
        </div>
      </Screen>
      <Screen title="Quản trị · Lớp học" help={right} grow={1}>
        <ul className={k.list} style={{ padding: "6px 10px", gap: 4 }}>
          {CLASSES.map((c) => <li key={c} style={{ fontSize: 13, padding: "4px 0", borderBottom: "1px solid var(--k-line)" }}>{c}</li>)}
        </ul>
        {!right && (
          <>
            <div className={k.backdrop} />
            <div role="dialog" aria-modal="true" aria-label="Hướng dẫn, bước 1 trên 5" className={k.panel}
              style={{ position: "absolute", inset: 0, margin: "auto", width: 270, height: "fit-content", padding: "6px 10px", display: "grid", gap: 2, zIndex: 2 }}>
              <span style={{ fontSize: 12, color: "var(--k-muted)" }}>Bước 1/5</span>
              <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 12, flex: 1 }}>Chào mừng! Đây là danh sách lớp.</span>
                <button type="button" className={k.btn} style={small}>Tiếp</button>
              </span>
            </div>
          </>
        )}
      </Screen>
    </div>
  );
}

/** Sai: màn phụ huynh không có hướng dẫn; màn quản trị bị lớp phủ hướng dẫn tự bật che kín. */
export function Wrong() {
  return <Scene right={false} />;
}

/** Đúng: màn phụ huynh có thẻ bước 1/3 cạnh nút "Đăng ký học" và nút "Hướng dẫn"; màn quản trị chỉ có nút "Hướng dẫn". */
export function Right() {
  return <Scene right />;
}
```
