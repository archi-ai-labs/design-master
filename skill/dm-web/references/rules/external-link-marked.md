<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# external-link-marked — Link mở web ngoài có icon web và ↗
Icon · Hướng dẫn sử dụng (usage guideline) · bắt buộc

> Nút, chip hay link mở một trang web bên ngoài app có icon web (quả địa cầu) ở đầu và mũi tên ↗ ở cuối, để người dùng biết trước là sẽ sang trình duyệt hoặc tab mới. Điều hướng trong app không dùng hai dấu này.

Người dùng: “nếu là tác vụ mở web thì có icon web ở đầu chip + mũi tên hiện tại là hiểu rồi”

- **Liên quan:** `shortcut-as-keycap`, `link-vs-button`, `icon-first`, `recognizable-icons`


## Quy tắc
- Nút, chip hay link **mở trang web bên ngoài** (trình khám phá blockchain, tài liệu, trang của bên thứ ba): icon quả địa cầu ở đầu, mũi tên chéo ↗ ở cuối.
- Hai dấu đi cùng nhau trên mọi chỗ mở web ngoài, trong cả app desktop, web và popover.
- **Điều hướng trong app** (sang trang khác, mở chi tiết) dùng chevron › hoặc không có dấu; không dùng quả địa cầu hay ↗.
- Link web là `<a href>` với URL thật (`link-vs-button`). Mở tab mới thì có `target="_blank" rel="noopener"` và chữ ẩn cho trình đọc màn hình "(mở tab mới)".
- Hai icon là trang trí (`aria-hidden="true"`); tên link vẫn là chữ.

## Vì sao
Rời app là một bước lớn: người dùng mất chỗ đang xem, phải quay lại từ trình duyệt. Quả địa cầu báo "đây là web", ↗ báo "nó mở ra ngoài", nên người dùng biết trước khi bấm thay vì giật mình khi cửa sổ đổi.

## Sai và đúng
**Sai:** Hai link "Lịch sử giao dịch →" (trong app) và "Tronscan →" (mở web) trông giống hệt nhau, cùng mũi tên →.
**Đúng:** "Lịch sử giao dịch ›" giữ chevron. "Tronscan" và "Nile" có quả địa cầu ở đầu và ↗ ở cuối.
**Tại sao khác:** Nhìn dấu là biết link nào ở lại trong app, link nào mở trình duyệt, không phải bấm thử.

## Ngoại lệ
- Link trong đoạn văn dài (bài viết, tài liệu) chỉ cần ↗ sau chữ; quả địa cầu giữa câu làm vỡ dòng đọc.
- Nút chỉ có icon (thiếu chỗ) thì giữ quả địa cầu, đưa tên và "mở trang web" vào `aria-label` và tooltip.

## Cách kiểm
- Liệt kê mọi chỗ mở URL ngoài (`target="_blank"`, `openURL`, `window.open`): chỗ nào cũng có quả địa cầu đầu và ↗ cuối.
- Liệt kê link điều hướng trong app: không chỗ nào dùng quả địa cầu hay ↗.
- Bật trình đọc màn hình: link web đọc tên kèm "mở tab mới", không đọc tên icon.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { k } from "../demo-kit";

const wrap = { padding: 18, display: "grid", gap: 14, alignContent: "start" } as const;
const link = { display: "inline-flex", alignItems: "center", gap: 6, color: "var(--k-fg)", textDecoration: "none", fontWeight: 600, fontSize: 13 } as const;
const hidden = { position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap" } as const;

function Globe() {
  return (
    <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <circle cx={12} cy={12} r={9} />
      <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" />
    </svg>
  );
}

function OutArrow() {
  return (
    <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} aria-hidden="true">
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}

const SITES = [
  { label: "Tronscan", href: "https://tronscan.org" },
  { label: "Nile", href: "https://nile.tronscan.org" },
];

/** Sai: link trong app và link mở web cùng một mũi tên →, không phân biệt được. */
export function Wrong() {
  return (
    <div style={wrap}>
      <span style={{ fontWeight: 600, fontSize: 13 }}>Giao dịch 9f3a…c21</span>
      <a href="#history" style={link}>Lịch sử giao dịch <span aria-hidden="true">→</span></a>
      <div style={{ display: "flex", gap: 8 }}>
        {SITES.map((s) => (
          <a key={s.label} href={s.href} target="_blank" rel="noopener" className={k.chip} style={link}>
            {s.label} <span aria-hidden="true">→</span>
          </a>
        ))}
      </div>
    </div>
  );
}

/** Đúng: điều hướng trong app giữ chevron; link mở web có quả địa cầu đầu và ↗ cuối. */
export function Right() {
  return (
    <div style={wrap}>
      <span style={{ fontWeight: 600, fontSize: 13 }}>Giao dịch 9f3a…c21</span>
      <a href="#history" style={link}>Lịch sử giao dịch <span aria-hidden="true">›</span></a>
      <div style={{ display: "flex", gap: 8 }}>
        {SITES.map((s) => (
          <a key={s.label} href={s.href} target="_blank" rel="noopener" className={k.chip} style={link}>
            <Globe />
            {s.label}
            <span style={hidden}>(mở tab mới)</span>
            <OutArrow />
          </a>
        ))}
      </div>
    </div>
  );
}
```
