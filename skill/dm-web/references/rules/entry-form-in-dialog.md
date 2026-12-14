<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# entry-form-in-dialog — Form tạo mới, nhập liệu mở trong dialog, không bung giữa trang
Trang & tab · Mẫu giải pháp UX (pattern) · bắt buộc

> Form tạo mới hay nhập liệu ("Thêm việc", "Cập nhật số liệu") mở trong dialog, drawer hoặc trang riêng. Không bung form tại chỗ trên trang (giữa nội dung, trong banner, header). Deep link: URL hash mở thẳng dialog.

- **Liên quan:** `tab-own-content`, `analytics-order`, `submit-after-required`, `modal-scale-fade`, `drawer-slide`


## Quy tắc
- Áp cho **mọi** form tạo mới hay nhập liệu mở từ một nút: "Thêm việc", "Tạo dự án", "Thêm kênh", "Cập nhật số liệu"… trên trang danh sách, bảng, tổng quan hay phân tích.
- Trang phân tích (số liệu, biểu đồ, bảng) **chỉ để đọc**. Form nhập hay cập nhật dữ liệu không nằm inline trên trang đó.
- **Không bung form tại chỗ.** Nút kiểu disclosure (bấm thì form hiện ngay dưới nút, nút đổi thành "Đóng") làm bố cục trang nhảy, đẩy danh sách xuống, và khi nút nằm trong banner/header thì form đè lên hình minh hoạ của banner. `<details>` hay accordion bọc form cũng tính là bung tại chỗ.
- Đặt một nút rõ ràng có icon + chữ ở header trang ("＋ Thêm việc", "✎ Cập nhật số liệu"). Bấm mở **dialog** (form ngắn, ≤ 6 ô) hoặc **drawer** (form dài) chứa form, hoặc sang **trang riêng** có URL (form nhiều phần như soạn bài).
- Dialog đúng mẫu modal: `role="dialog"`, `aria-modal`, có tiêu đề, focus vào ô đầu tiên khi mở, giữ focus bên trong, Esc và "Huỷ" đóng, đóng xong trả focus về nút đã mở.
- **Deep link:** dialog gắn với một URL hash (ví dụ `#update-metrics`). Mở trang với hash đó thì dialog mở sẵn; mở dialog thì thêm hash, đóng thì gỡ hash; nút Quay lại của trình duyệt đóng dialog. Link cũ từng trỏ tới form inline vẫn đưa người dùng tới đúng form.
- Form trong dialog vẫn theo các quy tắc form: `submit-after-required`, xác nhận khi lưu thay đổi.

## Vì sao
Trang phân tích để đọc nhanh: nhận định, số chính, biểu đồ. Một form inline chiếm chỗ ngay giữa, đẩy biểu đồ xuống dưới mép màn hình cho một việc chỉ làm vài lần mỗi tuần. Đưa form vào dialog giữ trang gọn cho người đọc, còn người nhập vẫn tới form bằng một nút rõ ràng. Deep link giữ được thói quen "gửi link để người khác cập nhật số". Trên trang danh sách cũng vậy: form bung tại chỗ làm mọi thứ bên dưới nhảy xuống, người dùng mất chỗ đang xem; dialog phủ lên rồi đóng lại, trang phía sau đứng yên.

## Sai và đúng
**Sai:** Trang "Phân tích · Tháng 11" có nút "Cập nhật số liệu"; bấm thì khối form (hai ô + nút Lưu) bung ra giữa số chính và biểu đồ. Biểu đồ bị đẩy xuống, gần như ra khỏi màn hình. Cùng lỗi đó: trang "Đầu việc" có nút "Thêm việc" trong banner, bấm thì form bung ngay trong banner, đè lên hình minh hoạ và đẩy danh sách xuống.
**Đúng:** Trang chỉ có số chính và biểu đồ; header có nút "✎ Cập nhật số liệu". Bấm nút mở dialog chứa đúng hai ô đó, focus ở ô đầu, Huỷ hoặc Esc đóng.
**Tại sao khác:** Trang đọc được trọn trên một màn hình. Form vẫn chỉ cách một lần bấm, và chỉ hiện khi người dùng thật sự cần nhập.

## Ngoại lệ
- Trang mà nhập liệu là việc chính (trang soạn bài, trang cài đặt): form là nội dung trang, không cần dialog.
- Sửa nhanh một ô (đổi tên, đổi số trong bảng) có thể sửa tại chỗ, nhưng lưu vẫn theo `confirm-delete-and-edit`.
- Form dài nhiều bước: dùng drawer hoặc trang riêng có đường dẫn riêng thay dialog.

## Cách kiểm
- Mở trang phân tích: không thấy ô nhập nào trên trang.
- Bấm từng nút "Thêm…", "Tạo…", "Cập nhật…": bố cục trang phía sau không xê dịch; form hiện trong dialog/drawer hoặc chuyển sang trang riêng.
- `lint-ui` báo `entry-form-in-dialog` khi form nằm trong `<details>`/Disclosure/Accordion hoặc trong khối `{open && (…)}` mà không có dialog bọc ngoài.
- Bấm nút mở form: focus vào ô đầu tiên; Tab không thoát ra ngoài dialog; Esc đóng và focus quay về nút.
- Mở URL có hash của dialog trong tab mới: dialog mở sẵn. Đóng dialog: hash bị gỡ; bấm Quay lại khi dialog đang mở thì dialog đóng.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode, type Ref } from "react";
import { k } from "../demo-kit";

const WEEKS = [
  { w: "T45", v: 9.8 },
  { w: "T46", v: 11.2 },
  { w: "T47", v: 13.1 },
  { w: "T48", v: 14.1 },
];

function Header({ action }: { action?: ReactNode }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
      <strong style={{ fontSize: 14 }}>Phân tích · Tháng 11</strong>
      {action}
    </div>
  );
}

function Kpis() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
      {[["Lượt xem", "48.200"], ["Người theo dõi mới", "970"]].map(([l, v]) => (
        <div key={l} className={k.card} style={{ padding: "8px 12px" }}>
          <p className={k.muted} style={{ margin: 0 }}>{l}</p>
          <strong style={{ fontSize: 18, fontVariantNumeric: "tabular-nums" }}>{v}</strong>
        </div>
      ))}
    </div>
  );
}

function Chart() {
  return (
    <div className={k.card} style={{ padding: "8px 12px" }}>
      <p className={k.muted} style={{ margin: 0 }}>Lượt xem theo tuần (nghìn)</p>
      <div role="img" aria-label="Lượt xem theo tuần: T45 9,8 nghìn; T46 11,2; T47 13,1; T48 14,1" style={{ display: "flex", alignItems: "flex-end", gap: 14, height: 70, marginTop: 6 }}>
        {WEEKS.map((x) => (
          <div key={x.w} aria-hidden="true" style={{ flex: 1, display: "grid", justifyItems: "center", gap: 2, alignSelf: "stretch", alignContent: "end" }}>
            <span style={{ width: "100%", height: (x.v / 14.1) * 48, borderRadius: 4, background: "var(--k-fg)", opacity: 0.85 }} />
            <span className={k.muted} style={{ margin: 0 }}>{x.w}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Hai ô của form cập nhật số liệu — dùng chung cho bản inline (Sai) và bản trong dialog (Đúng). */
function Fields({ firstRef }: { firstRef?: Ref<HTMLInputElement> }) {
  const id = useId();
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
      <div style={{ display: "grid", gap: 3 }}>
        <label htmlFor={`${id}-v`} style={{ fontSize: 13, fontWeight: 600 }}>Lượt xem tuần</label>
        <input ref={firstRef} id={`${id}-v`} name="views" className={k.input} placeholder="VD: 12.500" style={{ padding: "6px 10px" }} />
      </div>
      <div style={{ display: "grid", gap: 3 }}>
        <label htmlFor={`${id}-f`} style={{ fontSize: 13, fontWeight: 600 }}>Theo dõi mới</label>
        <input id={`${id}-f`} name="new-followers" className={k.input} placeholder="VD: 240" style={{ padding: "6px 10px" }} />
      </div>
    </div>
  );
}

const pageStyle = { padding: 14, display: "grid", gap: 8 } as const;
const saveStyle = { background: "var(--k-fg)" } as const;

/** Sai: bấm "Cập nhật số liệu" thì form bung tại chỗ giữa số chính và biểu đồ — biểu đồ bị đẩy ra khỏi khung. */
export function Wrong() {
  const [open, setOpen] = useState(false);
  return (
    <div style={pageStyle}>
      <Header action={
        <button type="button" className={k.btnGhost} aria-expanded={open} onClick={() => setOpen((v) => !v)} style={{ padding: "7px 10px", fontSize: 13 }}>
          <span aria-hidden="true">✎</span> Cập nhật số liệu
        </button>
      } />
      <Kpis />
      {open && (
        <form className={k.card} style={{ display: "grid", gap: 6, padding: "8px 12px" }} onSubmit={(e) => e.preventDefault()}>
          <strong style={{ fontSize: 13 }}>Cập nhật số liệu</strong>
          <Fields />
          <div className={k.row}>
            <button type="button" className={k.btnGhost} onClick={() => setOpen(false)} style={{ padding: "7px 14px" }}>Huỷ</button>
            <button type="submit" className={k.btn} style={{ ...saveStyle, padding: "7px 14px" }}>Lưu</button>
          </div>
        </form>
      )}
      <Chart />
    </div>
  );
}

/** Đúng: trang chỉ để đọc; nút "Cập nhật số liệu" ở header mở dialog chứa form (focus ô đầu, giữ focus, Esc/Huỷ đóng). */
export function Right() {
  const [open, setOpen] = useState(false);
  const opener = useRef<HTMLButtonElement>(null);
  const close = () => { setOpen(false); opener.current?.focus({ preventScroll: true }); };
  // Ở app thật: mở dialog khi URL có #update-metrics, đặt/gỡ hash khi mở/đóng (xem mục Quy tắc).
  return (
    <div style={pageStyle}>
      <Header action={
        <button ref={opener} type="button" className={k.btnGhost} onClick={() => setOpen(true)} style={{ padding: "7px 10px", fontSize: 13 }}>
          <span aria-hidden="true">✎</span> Cập nhật số liệu
        </button>
      } />
      <Kpis />
      <Chart />
      {open && <UpdateDialog onClose={close} />}
    </div>
  );
}

function UpdateDialog({ onClose }: { onClose: () => void }) {
  const id = useId();
  const first = useRef<HTMLInputElement>(null);
  useEffect(() => { first.current?.focus({ preventScroll: true }); }, []);
  const onKey = (e: KeyboardEvent<HTMLFormElement>) => {
    if (e.key === "Escape") { onClose(); return; }
    if (e.key !== "Tab") return; // Giữ focus trong dialog: xoay vòng qua mọi ô và nút
    const els = [...e.currentTarget.querySelectorAll<HTMLElement>("input:not([type=hidden]), button")];
    const i = els.indexOf(document.activeElement as HTMLElement);
    e.preventDefault();
    els[(i + (e.shiftKey ? -1 : 1) + els.length) % els.length]?.focus({ preventScroll: true });
  };
  return (
    <>
      <div className={k.backdrop} onClick={onClose} />
      <form className={k.surface} role="dialog" aria-modal="true" aria-labelledby={`${id}-t`} onKeyDown={onKey}
        onSubmit={(e) => { e.preventDefault(); onClose(); }} style={{ width: 290 }}>
        <strong id={`${id}-t`}>Cập nhật số liệu · Tuần 48</strong>
        <Fields firstRef={first} />
        <div className={k.row} style={{ marginTop: 6 }}>
          <button type="button" className={k.btnGhost} onClick={onClose}>Huỷ</button>
          <button type="submit" className={k.btn} style={saveStyle}>Lưu</button>
        </div>
      </form>
    </>
  );
}
```

Nguồn: [WAI-ARIA APG — Dialog (modal) pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)
