<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# sidebar-app-nav — Menu chính của app nằm dọc bên trái
Thứ bậc & định hướng · Mẫu giải pháp UX (pattern) · bắt buộc

> App đã đăng nhập: menu chính dọc bên trái trên máy tính; màn vừa thu thành cột hẹp, icon trên, nhãn ngắn dưới. Điện thoại dùng thanh dưới đáy tối đa 5 mục, mục còn lại vào ô Thêm. Không dàn menu thành hàng chữ ngang trên đầu.

Người dùng: “Tại sao bạn cứ thích để menu dạng liệt kê ngang như thế”

- **Liên quan:** `clear-page-regions`, `no-vertical-text-labels`, `current-location-visible`, `consistent-placement`, `icon-first`, `touch-target-size`


## Quy tắc
- Menu chính (các khu của app) là một cột bên trái, mỗi mục một dòng: icon rồi tới chữ.
- Màn vừa (máy tính bảng, cửa sổ hẹp): cột hẹp, icon ở trên, nhãn ngắn nằm ngang bên dưới.
- Điện thoại: ẩn cột, dùng **thanh dưới đáy**: tối đa 5 ô, mỗi ô icon kèm tên ngắn. Có hơn 5 mục thì 4 mục đầu nằm trên thanh, ô thứ năm là "Thêm", mở danh sách dọc các mục còn lại trượt từ đáy lên.
- Phần mở thêm ("Thêm", hay khung menu thả xuống nếu một màn cần) là khung nhỏ cạnh nút bấm hoặc trượt từ đáy lên, không phủ kín màn hình.
- Thứ tự và tên mục giống nhau ở mọi cỡ màn (`consistent-placement`): thanh đáy giữ đúng thứ tự của cột, chỉ dồn các mục cuối vào "Thêm".
- Tab cấp hai bên trong một trang (vd. Hồ sơ, Bảo mật) vẫn được nằm ngang.

## Vì sao
Hàng chữ ngang trên đầu chỉ chứa được vài mục: thêm mục hoặc màn hẹp lại là tràn, xuống dòng hay phải giấu bớt, và người dùng mất chỗ quen. Cột dọc thêm mục không vỡ và đọc lướt từ trên xuống được. Trên điện thoại, ngón cái với tới đáy màn dễ hơn đầu màn, và thanh đáy có số ô cố định nên không tràn: mục thứ sáu trở đi vào "Thêm" thay vì làm vỡ hàng.

## Sai và đúng
**Sai:** Khu thành viên dàn năm mục menu thành một hàng ngang trên đầu. Hàng tràn xuống dòng thứ hai và đẩy nội dung xuống.
**Đúng:** Cùng năm mục đó xếp thành cột hẹp bên trái, icon trên, nhãn ngắn dưới. Nội dung bắt đầu ngay từ đầu trang.
**Tại sao khác:** Menu không còn tranh chỗ theo chiều cao với nội dung, và thêm mục chỉ làm cột dài ra.

## Ngoại lệ
- Trang công khai (trang giới thiệu, blog, landing): menu ngang trên đầu là bình thường.
- Tab cấp hai trong một trang không phải menu chính, theo `no-vertical-text-labels`.

## Cách kiểm
- Mở app ở 1440 và 768 px: menu chính xếp dọc bên trái. Ở 390 px: thanh dưới đáy, không quá 5 ô, mỗi ô có icon và tên.
- Thêm thử hai mục menu: cột dọc chỉ dài ra; trên điện thoại hai mục mới vào "Thêm", không mục nào biến mất.
- Mở "Thêm": khung mở ra không phủ kín màn hình, Esc hoặc bấm ra ngoài thì đóng, focus về nút vừa bấm.
- So thứ tự và tên mục ở ba cỡ màn: giống nhau.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import type { CSSProperties } from "react";
import { k } from "../demo-kit";

const ICON: Record<string, string> = {
  roadmap: "M5 21V4M5 4h11l-2 4 2 4H5",
  documents: "M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 16h5",
  schedule: "M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM4 10h16M8 3v4M16 3v4",
  notifications: "M6 17V11a6 6 0 0 1 12 0v6l2 2H4zM10 21h4",
  account: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 3.5-6 8-6s8 2 8 6",
};
const NAV = [
  { id: "roadmap", label: "Lộ trình" },
  { id: "documents", label: "Tài liệu" },
  { id: "schedule", label: "Lịch học" },
  { id: "notifications", label: "Thông báo" },
  { id: "account", label: "Tài khoản" },
];
const CURRENT = "roadmap";
const WEEKS = ["Tuần 1: Làm quen bảng mạch", "Tuần 2: Đèn và cảm biến", "Tuần 3: Xe dò đường"];

function Icon({ id }: { id: string }) {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none" }}>
      <path d={ICON[id]} />
    </svg>
  );
}

const link: CSSProperties = { textDecoration: "none", color: "var(--k-fg)", fontSize: 12, whiteSpace: "nowrap" };

/** Hai bản cùng năm mục, cùng nội dung; chỉ khác menu nằm ngang trên đầu hay dọc bên trái. */
function MemberArea({ side }: { side: boolean }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: side ? "row" : "column", background: "var(--k-bg)" }}>
      <nav aria-label="Chính" style={side
        ? { width: 76, flex: "none", boxSizing: "border-box", padding: "6px 4px", borderRight: "1px solid var(--k-line)", display: "grid", gap: 2, alignContent: "start" }
        : { padding: "8px 12px", borderBottom: "1px solid var(--k-line)", display: "flex", flexWrap: "wrap", gap: "6px 14px" }}>
        {NAV.map((n) => {
          const on = n.id === CURRENT;
          return (
            <a key={n.id} href={`/${n.id}`} onClick={(e) => e.preventDefault()} aria-current={on ? "page" : undefined}
              style={{ ...link, fontWeight: on ? 700 : 400, ...(side
                ? { display: "grid", justifyItems: "center", gap: 1, padding: "3px 2px", lineHeight: "16px" }
                : { display: "inline-flex", alignItems: "center", gap: 5, padding: "4px 8px", borderRadius: 6, background: on ? "var(--k-line)" : undefined }) }}>
              {side
                ? <span style={{ display: "inline-grid", placeItems: "center", width: 40, height: 22, borderRadius: 11, background: on ? "var(--k-line)" : undefined }}><Icon id={n.id} /></span>
                : <Icon id={n.id} />}
              {n.label}
            </a>
          );
        })}
      </nav>
      <main style={{ flex: 1, minWidth: 0, padding: 12, display: "grid", gap: 6, alignContent: "start" }}>
        <h3 style={{ margin: 0, fontSize: 15 }}>Lộ trình</h3>
        <ul className={k.list}>
          {WEEKS.map((w) => <li key={w} className={k.card} style={{ padding: "7px 10px", fontSize: 13 }}>{w}</li>)}
        </ul>
      </main>
    </div>
  );
}

/** Sai: menu chính dàn thành hàng ngang trên đầu, tràn xuống dòng thứ hai và đẩy nội dung xuống. */
export function Wrong() {
  return <MemberArea side={false} />;
}

/** Đúng: cùng các mục đó thành cột hẹp bên trái, icon trên, nhãn ngắn dưới; nội dung bắt đầu từ đầu trang. */
export function Right() {
  return <MemberArea side />;
}
```
