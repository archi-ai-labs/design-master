<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# page-banner-always — Banner đầu trang luôn hiện, minh hoạ phủ kín chiều cao
Banner & minh hoạ · Mẫu giải pháp UX (pattern) · bắt buộc

> Banner đầu trang luôn hiện, không có nút ẩn/hiện. Màn rộng: minh hoạ bên phải phủ kín chiều cao banner (cắt thay vì để khoảng trống), mép trái mờ dần vào nền. Màn hẹp: dải gọn.

Người dùng: “khoảng trống rất khó chịu”

- **Liên quan:** `illustration-beside-text`, `no-fake-numbers`, `illustration-plays-once`


## Quy tắc
- **Luôn hiện.** Banner đầu trang không có nút ẩn, thu gọn hay đóng.
- **Màn rộng:**
  - bên trái: tiêu đề lớn, mô tả đầy đủ, CTA chính nằm dưới mô tả;
  - bên phải: minh hoạ **phủ kín chiều cao banner ở mọi độ cao**. Thiếu chỗ thì cắt minh hoạ (`object-fit: cover`, SVG `preserveAspectRatio="… slice"`), không thu nhỏ để hở khoảng trống trên dưới;
  - mép trái của minh hoạ mờ dần vào nền banner (`mask-image: linear-gradient(to right, transparent, #000 …)`), không có cạnh cắt cứng.
- **Màn hẹp:** banner thành một dải gọn với minh hoạ nhỏ; CTA ở cuối dải hoặc xuống dòng.
- Số đo cụ thể (chiều cao banner rộng, chiều cao dải hẹp) ghi trong DESIGN.md của dự án. Ví dụ ở Marketing Agents: khoảng 150px khi rộng, khoảng 90px khi hẹp.

## Vì sao
Người dùng thấy nút đóng/mở banner là vô nghĩa: banner là phần đầu cố định của trang, mỗi lần vào lại phải quyết định ẩn hay hiện chỉ thêm việc. Minh hoạ thu nhỏ lọt thỏm giữa banner để lại khoảng trống trên dưới, làm banner trông như chưa làm xong. Cắt minh hoạ cho đầy chiều cao và làm mờ mép trái giữ banner liền một khối, chữ bên trái không bị cạnh hình cứng đè lên.

## Sai và đúng
**Sai:** Banner "Lịch đăng bài" có nút "▴ Ẩn" ở góc. Minh hoạ tờ lịch là một ô nhỏ đặt giữa bên phải, phía trên và phía dưới hở trống.
**Đúng:** Cùng tiêu đề, mô tả, nút "+ Tạo bài" và cùng minh hoạ. Không có nút ẩn. Minh hoạ chiếm hết chiều cao bên phải, bị cắt bớt hai bên, mép trái mờ dần vào nền trắng của banner.
**Tại sao khác:** Banner đọc thành một mảng liền: chữ bên trái, hình tràn bên phải. Không còn khoảng trống thừa, không còn điều khiển không ai cần.

## Ngoại lệ
- Thông báo tạm thời (bảo trì, lỗi đồng bộ, lời mời dùng thử) không phải banner đầu trang: được có nút đóng, theo quy tắc của thông báo.
- Minh hoạ có chi tiết không được cắt (ví dụ ảnh sản phẩm thật): chọn hoặc vẽ lại minh hoạ có lề an toàn để cắt vẫn đủ ý, không quay về để khoảng trống.

## Cách kiểm
- Tìm nút ẩn, thu gọn, đóng trong component banner đầu trang: phải không có.
- Kéo độ rộng và chiều cao banner qua nhiều cỡ: minh hoạ luôn chạm mép trên và mép dưới, không có dải nền trống.
- Nhìn mép trái minh hoạ: phải mờ dần, không có cạnh thẳng cứng.
- Thu hẹp màn hình: banner thành dải gọn, CTA vẫn thấy được ở cuối dải hoặc dòng dưới.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useId, type CSSProperties } from "react";
import { k } from "../demo-kit";

/** Minh hoạ lịch đăng: tờ lịch, ô bài đã xếp, sticky note. Không có số. */
function Art({ fill, style }: { fill: boolean; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 160 120" aria-hidden="true" style={style}
      preserveAspectRatio={fill ? "xMidYMid slice" : "xMidYMid meet"}>
      <rect width={160} height={120} fill="#e9eefc" />
      <rect x={26} y={16} width={100} height={88} rx={8} fill="#fff" stroke="var(--k-line)" />
      <rect x={26} y={16} width={100} height={16} rx={8} fill="var(--k-accent)" />
      {[0, 1, 2, 3].map((c) => [0, 1, 2].map((r) => (
        <rect key={`${c}${r}`} x={34 + c * 22} y={40 + r * 20} width={18} height={14} rx={3}
          fill={(c + r) % 3 === 0 ? "var(--k-accent)" : c === 2 && r === 1 ? "var(--k-fg)" : "var(--k-soft)"} opacity={(c + r) % 3 === 0 ? 0.75 : 1} />
      )))}
      <g transform="rotate(8 128 82)">
        <rect x={112} y={66} width={34} height={34} rx={3} fill="#ffd23f" />
        <rect x={118} y={76} width={20} height={3} rx={1.5} fill="#1d2230" opacity={0.35} />
        <rect x={118} y={83} width={14} height={3} rx={1.5} fill="#1d2230" opacity={0.35} />
      </g>
    </svg>
  );
}

const banner: CSSProperties = { position: "relative", overflow: "hidden", height: 150, background: "var(--k-bg)", border: "1px solid var(--k-line)", borderRadius: 12 };
const copy: CSSProperties = { position: "relative", zIndex: 1, width: "58%", padding: "16px 0 16px 16px", display: "grid", gap: 6, justifyItems: "start", alignContent: "center", height: "100%", boxSizing: "border-box" };

function Copy({ id }: { id: string }) {
  return (
    <div style={copy}>
      <h2 id={id} style={{ margin: 0, fontSize: 18 }}>Lịch đăng bài</h2>
      <p className={k.muted} style={{ margin: 0, fontSize: 13 }}>Lên lịch, duyệt và theo dõi bài trên mọi kênh ở một chỗ.</p>
      <button className={k.btn} style={{ marginTop: 4 }}>+ Tạo bài</button>
    </div>
  );
}

function Below() {
  return (
    <div className={k.card} style={{ padding: "8px 12px", display: "flex", justifyContent: "space-between", fontSize: 13 }}>
      <span>Bài ra mắt khoá học</span><span className={k.muted} style={{ margin: 0 }}>Thứ Hai, 9:00</span>
    </div>
  );
}

const wrap = { padding: 12, display: "grid", gap: 8, alignContent: "start" } as const;

/** Sai: có nút ẩn/hiện banner; minh hoạ là một ô nhỏ lọt thỏm, hở khoảng trống trên dưới. */
export function Wrong() {
  const id = useId();
  return (
    <div style={wrap}>
      <section style={banner} aria-labelledby={id}>
        <Copy id={id} />
        <Art fill={false} style={{ position: "absolute", right: 18, top: "50%", transform: "translateY(-50%)", width: 96, height: 72, borderRadius: 8 }} />
        <button aria-label="Ẩn banner" style={{ position: "absolute", top: 6, right: 6, zIndex: 2, border: 0, background: "none", color: "var(--k-muted)", cursor: "pointer", fontSize: 12 }}>▴ Ẩn</button>
      </section>
      <Below />
    </div>
  );
}

/** Đúng: banner luôn hiện, không nút ẩn; minh hoạ phủ kín chiều cao bên phải (cắt thay vì để trống), mép trái mờ vào nền. */
export function Right() {
  const id = useId();
  const fade = "linear-gradient(to right, transparent, #000 45%)";
  return (
    <div style={wrap}>
      <section style={banner} aria-labelledby={id}>
        <Copy id={id} />
        <Art fill style={{ position: "absolute", top: 0, right: 0, height: "100%", width: "52%", maskImage: fade, WebkitMaskImage: fade }} />
      </section>
      <Below />
    </div>
  );
}
```

Nguồn: [MDN — mask-image](https://developer.mozilla.org/en-US/docs/Web/CSS/mask-image) · [MDN — preserveAspectRatio (slice)](https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/preserveAspectRatio)
