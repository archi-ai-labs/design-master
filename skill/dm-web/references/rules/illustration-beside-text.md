<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# illustration-beside-text — Minh hoạ trang trí đặt cạnh chữ, luôn phụ so với dữ liệu
Banner & minh hoạ · Hướng dẫn sử dụng (usage guideline) · bắt buộc

> Minh hoạ trang trí (ngoài banner đầu trang) đặt cạnh chữ, không chiếm cả hàng. Màn hẹp giữ nhỏ, khoảng 20–30% bề ngang. Minh hoạ luôn phụ so với dữ liệu.

- **Liên quan:** `page-banner-always`, `no-fake-numbers`, `illustration-plays-once`, `hide-empty-sections`

## Quy tắc
- Minh hoạ trang trí trong trang (đầu section, card, trạng thái rỗng) **đặt cạnh chữ**: cùng hàng với tiêu đề hoặc mô tả, không nằm riêng một hàng chiếm hết bề ngang.
- Màn hẹp: minh hoạ vẫn cạnh chữ và giữ nhỏ, khoảng **20–30%** bề ngang khối chứa nó. Không phóng to thành ảnh bìa khi cột hẹp lại.
- Minh hoạ **luôn phụ so với dữ liệu**: nhỏ hơn, nhạt hơn, đứng sau dữ liệu trong thứ tự đọc. Dữ liệu không bị đẩy xuống dưới vì minh hoạ.
- Minh hoạ chỉ để trang trí thì `aria-hidden="true"` (hoặc `alt=""`).
- Banner đầu trang có quy tắc riêng: xem `page-banner-always`.

## Vì sao
Người dùng mở trang để xem và làm việc với dữ liệu. Minh hoạ chiếm cả hàng trên cùng là phần đầu tiên mắt chạm tới và chiếm phần màn hình quý nhất, trong khi nó không mang thông tin. Đặt cạnh chữ, minh hoạ vẫn làm trang có cá tính nhưng chỉ dùng phần chỗ mà chữ để lại.

## Sai và đúng
**Sai:** Card "Ý tưởng nội dung" mở đầu bằng một hình bóng đèn và sticky note rộng hết card, cao gần trăm pixel. Tiêu đề nằm dưới hình, danh sách ý tưởng bị đẩy xuống, ý cuối rơi ra ngoài khung.
**Đúng:** Cùng hình đó thu nhỏ còn khoảng 28% bề ngang, đặt bên phải tiêu đề và mô tả. Ba ý tưởng hiện đủ ngay bên dưới.
**Tại sao khác:** Hình vẫn còn nhưng không còn tranh chỗ với dữ liệu. Tiêu đề và danh sách lên đầu thứ tự đọc.

## Ngoại lệ
- Banner đầu trang: minh hoạ phủ kín chiều cao bên phải banner theo `page-banner-always`.
- Màn hình chỉ có minh hoạ và một lời nhắn (trang hoàn tất onboarding, trang lỗi 404): không có dữ liệu để tranh chỗ, minh hoạ có thể là phần chính.

## Cách kiểm
- Tìm ảnh hoặc SVG minh hoạ có `width: 100%` đứng riêng một hàng trong section, card: phải chuyển sang cạnh chữ.
- Thu hẹp màn hình: minh hoạ vẫn chiếm khoảng 20–30% bề ngang, không nhảy lên thành hàng riêng.
- Nhìn màn hình đầu tiên: dữ liệu (danh sách, số liệu) phải thấy được mà không cần cuộn qua minh hoạ.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useId, type CSSProperties } from "react";
import { k } from "../demo-kit";

const IDEAS = ["Hậu trường lớp học thử", "Mẹo nhớ từ vựng mỗi sáng", "Học viên kể chuyện đổi nghề"];

/** Minh hoạ trang trí: bóng đèn và hai sticky note. */
function Art({ style, wide = false }: { style: CSSProperties; wide?: boolean }) {
  return (
    <svg viewBox={wide ? "-90 0 300 80" : "0 0 120 80"} preserveAspectRatio="xMidYMid slice" aria-hidden="true" style={{ display: "block", borderRadius: 8, ...style }}>
      <rect x={-200} width={520} height={80} fill="#fdf3dc" />
      <rect x={14} y={22} width={30} height={30} rx={3} fill="#ffd23f" transform="rotate(-8 29 37)" />
      <rect x={78} y={30} width={28} height={28} rx={3} fill="#9fd8ef" transform="rotate(7 92 44)" />
      <circle cx={60} cy={34} r={15} fill="#fff" stroke="var(--k-fg)" strokeWidth={2} />
      <rect x={54} y={50} width={12} height={9} rx={2} fill="var(--k-fg)" />
      <path d="M60 12v-6M42 20l-4-4M78 20l4-4" stroke="var(--k-fg)" strokeWidth={2} strokeLinecap="round" />
    </svg>
  );
}

function Ideas() {
  return (
    <ul className={k.list} style={{ gap: 4 }}>
      {IDEAS.map((t) => (
        <li key={t} style={{ background: "var(--k-soft)", borderRadius: 6, padding: "5px 8px", fontSize: 13 }}>{t}</li>
      ))}
    </ul>
  );
}

function Heading({ id }: { id: string }) {
  return (
    <div style={{ display: "grid", gap: 2 }}>
      <h3 id={id} style={{ margin: 0, fontSize: 15 }}>Ý tưởng nội dung</h3>
      <p className={k.muted} style={{ margin: 0 }}>Gom ý tưởng trước khi lên lịch đăng.</p>
    </div>
  );
}

const card: CSSProperties = { display: "grid", gap: 8, padding: 12 };

/** Sai: minh hoạ trang trí chiếm cả một hàng trên cùng, đẩy danh sách ý tưởng (dữ liệu) xuống dưới khung. */
export function Wrong() {
  const id = useId();
  return (
    <div style={{ padding: 12 }}>
      <section className={k.card} aria-labelledby={id} style={card}>
        <Art wide style={{ width: "100%", height: 96 }} />
        <Heading id={id} />
        <Ideas />
      </section>
    </div>
  );
}

/** Đúng: minh hoạ nhỏ đặt cạnh tiêu đề (~28% bề ngang), danh sách ý tưởng hiện đủ ngay dưới. */
export function Right() {
  const id = useId();
  return (
    <div style={{ padding: 12 }}>
      <section className={k.card} aria-labelledby={id} style={card}>
        <div style={{ display: "flex", gap: 12, alignItems: "center", justifyContent: "space-between" }}>
          <Heading id={id} />
          <Art style={{ width: "28%", height: 56, flex: "none" }} />
        </div>
        <Ideas />
      </section>
    </div>
  );
}
```
