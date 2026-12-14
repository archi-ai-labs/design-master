---
id: external-link-marked
name_vi: Link mở web ngoài có icon web và ↗
rule: "Nút, chip hay link mở một trang web bên ngoài app có icon web (quả địa cầu) ở đầu và mũi tên ↗ ở cuối, để người dùng biết trước là sẽ sang trình duyệt hoặc tab mới. Điều hướng trong app không dùng hai dấu này."
short: "Mở web bên ngoài: icon quả địa cầu đầu, ↗ cuối. Điều hướng trong app không dùng hai dấu này."
group: icons
kind: guideline
strength: must
origin: user
quote: "nếu là tác vụ mở web thì có icon web ở đầu chip + mũi tên hiện tại là hiểu rồi"
components: [button, navigation]
interaction: static
related: [shortcut-as-keycap, link-vs-button, icon-first, recognizable-icons]
status: approved
review_note: ""
sources: []
---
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
