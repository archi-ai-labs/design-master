<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# picture-own-meaning — Hình minh hoạ không mượn hình của chỉ số khác
Banner & minh hoạ · Hướng dẫn sử dụng (usage guideline) · bắt buộc

> Hình minh hoạ một chỉ số không mượn hình mà người xem đã quen gắn với chỉ số khác (vd. cục pin đổ đầy là mức sạc). Chọn hình nói đúng chỉ số đó; không có thì chỉ dùng số và nhãn.

Người dùng: “cách vẽ cục pin này làm người ta không hiêu là pin hiện tại hay gì”

- **Liên quan:** `quiet-until-asked`, `recognizable-icons`, `honest-charts`, `no-fake-numbers`


## Quy tắc
- Trước khi vẽ hình cho một chỉ số, hỏi: người xem đã quen hình này nghĩa là gì? Nếu nghĩa quen là **chỉ số khác** thì không dùng.
- Ví dụ hay gặp:
  - cục pin đổ đầy theo phần trăm = **mức sạc hiện tại**; không dùng cho độ bền pin;
  - thanh tiến độ = **việc đang chạy tới đâu**; không dùng cho dung lượng ổ còn trống;
  - đồng hồ kim = **tốc độ, tải**; không dùng cho tổng số.
- Độ bền pin (dung lượng còn lại so với lúc mới): vẽ cục pin **co nhỏ lại** cạnh viền nét đứt bằng kích thước lúc mới, không vẽ mức đổ đầy.
- Không nghĩ ra hình nào nói đúng thì dùng số và nhãn, không gắn hình gần đúng.

## Vì sao
Người xem đọc hình trước khi đọc chữ, và đọc theo nghĩa họ đã quen. Một cục pin đổ 81% sẽ được hiểu là "máy còn 81% pin" dù nhãn ghi khác, nên hình sai làm người xem hiểu sai ngay từ cái nhìn đầu.

## Sai và đúng
**Sai:** Độ bền pin 81% vẽ bằng cục pin đổ màu tới 81%, trông y như biểu tượng mức sạc trên thanh menu.
**Đúng:** Cùng con số. Viền nét đứt là kích thước pin lúc mới, cục pin thật co nhỏ lại còn 81% bên trong.
**Tại sao khác:** Hình đúng nói "pin nhỏ đi so với lúc mới", nên không ai đọc nhầm thành mức sạc.

## Ngoại lệ
- Hình minh hoạ đúng chính chỉ số mà nó quen nghĩa (cục pin đổ đầy cho mức sạc) thì dùng bình thường.

## Cách kiểm
- Che chữ và nhãn, chỉ nhìn hình: hỏi một người khác hình nói gì. Câu trả lời phải đúng chỉ số.
- Liệt kê hình quen trên trang (pin, thanh tiến độ, đồng hồ, tín hiệu sóng): mỗi hình chỉ dùng cho đúng nghĩa quen của nó.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import type { ReactNode } from "react";
import { k } from "../demo-kit";

const wrap = { padding: 18, display: "grid", placeItems: "center", height: "100%", boxSizing: "border-box" } as const;

function Card({ picture }: { picture: ReactNode }) {
  return (
    <div style={wrap}>
      <section className={k.card} style={{ padding: 16, display: "grid", gap: 10, justifyItems: "center", width: 220 }} aria-label="Độ bền pin 81%">
        <span style={{ fontSize: 13, fontWeight: 600, color: "var(--k-muted)" }}>Độ bền pin</span>
        {picture}
        <strong style={{ fontSize: 26, lineHeight: 1 }}>81%</strong>
      </section>
    </div>
  );
}

/** Sai: cục pin đổ đầy 81%, trông như mức sạc hiện tại. */
export function Wrong() {
  return (
    <Card
      picture={
        <svg width={120} height={52} viewBox="0 0 120 52" aria-hidden="true">
          <rect x={2} y={4} width={104} height={44} rx={8} fill="none" stroke="var(--k-fg)" strokeWidth={3} />
          <rect x={108} y={17} width={8} height={18} rx={2} fill="var(--k-fg)" />
          <rect x={8} y={10} width={75} height={32} rx={4} fill="var(--k-ok)" />
        </svg>
      }
    />
  );
}

/** Đúng: viền nét đứt là pin lúc mới, cục pin thật co nhỏ lại còn 81%. */
export function Right() {
  return (
    <Card
      picture={
        <svg width={120} height={52} viewBox="0 0 120 52" aria-hidden="true">
          <rect x={2} y={4} width={104} height={44} rx={8} fill="none" stroke="var(--k-field)" strokeWidth={1.5} strokeDasharray="5 4" />
          <rect x={2} y={8} width={84} height={36} rx={7} fill="none" stroke="var(--k-fg)" strokeWidth={3} />
          <rect x={88} y={19} width={7} height={14} rx={2} fill="var(--k-fg)" />
        </svg>
      }
    />
  );
}
```
