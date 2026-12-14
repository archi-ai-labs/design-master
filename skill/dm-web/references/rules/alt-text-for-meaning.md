<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# alt-text-for-meaning — Ảnh mang nghĩa có alt, ảnh trang trí alt=""
Banner & minh hoạ · Nội dung & chữ (content design) · cố định (DESIGN.md không ghi đè được)

> Ảnh mang thông tin có alt nói đúng thông tin đó; ảnh là liên kết hay nút có alt nói nơi đến hoặc việc nó làm; ảnh chỉ để trang trí có alt="" để trình đọc màn hình bỏ qua.

- **Liên quan:** `page-banner-always`, `illustration-beside-text`, `icon-first`, `real-brand-logos`, `chart-direct-labels`


## Quy tắc
Hỏi "bỏ ảnh này đi thì người đọc mất gì?", rồi chọn:
- **Ảnh mang thông tin** (ảnh bìa bài, ảnh sản phẩm, ảnh chụp màn hình): alt nói ngắn gọn điều ảnh cho thấy, không bắt đầu bằng "Ảnh của…".
- **Ảnh là liên kết hoặc nút** (logo về trang chủ, icon ảnh trong nút): alt nói nơi đến hoặc hành động, không tả hình.
- **Ảnh trang trí** (minh hoạ banner, hoa văn, icon lặp lại chữ ngay cạnh): `alt=""`. SVG inline trang trí: `aria-hidden="true"`.
- **Ảnh chứa chữ**: chữ đó không có ở chỗ khác thì đưa vào alt; đã có ngay cạnh thì `alt=""`.
- **Biểu đồ, sơ đồ**: alt ngắn nêu kết luận chính, chi tiết số liệu đặt ở chữ hoặc bảng trên trang.
- Không bao giờ để alt là tên file, "image", "ảnh", "icon"; không để `<img>` thiếu thuộc tính `alt` (khi thiếu, nhiều trình đọc màn hình đọc tên file).
- Nút chỉ có icon theo `icon-first`: tên nút nằm ở `aria-label`, icon bên trong là trang trí.
- Minh hoạ trang trí theo `page-banner-always`, `illustration-beside-text`: luôn `alt=""`.

## Vì sao
Người dùng trình đọc màn hình chỉ biết ảnh qua alt, nên alt sai là mất thông tin còn alt thừa là tiếng ồn. WCAG 2.2 tiêu chí 1.1.1 (mức A) yêu cầu mọi nội dung không phải chữ có văn bản thay thế phục vụ cùng mục đích, điều khiển có tên nói mục đích, và thứ trang trí phải để công nghệ hỗ trợ bỏ qua được. Alt kiểu "spacer" hay "image" cho ảnh trang trí là lỗi được nêu tên (F39).

## Sai và đúng
**Sai:** Thẻ bài "Ra mắt khoá IELTS buổi tối": logo có alt "logo.png", ảnh bìa có alt "image", ngôi sao trang trí có alt "sparkle-decor". Trình đọc màn hình đọc ba cụm vô nghĩa.
**Đúng:** Cùng thẻ. Logo-liên kết đọc "Bee Center, trang chủ", ảnh bìa đọc điều nó cho thấy, ngôi sao trang trí có `alt=""` nên bị bỏ qua.
**Tại sao khác:** Người không nhìn thấy nhận đúng thông tin người nhìn thấy nhận, và không phải nghe những thứ chỉ để làm đẹp.

## Ngoại lệ
- Ảnh trong trình chỉnh sửa do người dùng tải lên: cho người dùng nhập alt, gợi ý từ tên bài; không tự sinh alt là tên file.
- CAPTCHA, ảnh dùng để kiểm tra giác quan: alt nói mục đích của ảnh, không nói đáp án.

## Cách kiểm
- Tìm `<img` thiếu thuộc tính `alt`: phải không còn.
- Tìm alt có đuôi file (`.png`, `.svg`) hoặc chữ "image", "ảnh", "icon": sửa hết.
- Bật VoiceOver hoặc NVDA, đi qua trang: mỗi ảnh được đọc lên đều có ích; minh hoạ trang trí không được đọc.
- Với mỗi ảnh trong liên kết hay nút: tên đọc lên nói nơi đến hoặc hành động.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { k } from "../demo-kit";

const svg = (s: string) => `data:image/svg+xml;utf8,${encodeURIComponent(s)}`;
const LOGO = svg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect width="24" height="24" rx="6" fill="#f2b705"/><text x="12" y="17" font-family="sans-serif" font-size="14" font-weight="700" text-anchor="middle" fill="#16181d">B</text></svg>`);
const COVER = svg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 80"><rect width="320" height="80" fill="#e8edf9"/><rect x="24" y="12" width="150" height="50" rx="3" fill="#2d4a3e"/><path d="M36 28h60M36 40h90M36 52h40" stroke="#dfe7df" stroke-width="3" stroke-linecap="round"/><circle cx="210" cy="30" r="10" fill="#c98b5f"/><rect x="198" y="42" width="24" height="30" rx="8" fill="#2f5bea"/><circle cx="262" cy="44" r="8" fill="#8a5a3c"/><rect x="252" y="54" width="20" height="22" rx="7" fill="#7c3aed"/><circle cx="296" cy="44" r="8" fill="#e0b48a"/><rect x="286" y="54" width="20" height="22" rx="7" fill="#0f766e"/></svg>`);
const SPARKLE = svg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><path d="M8 0l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#8a90a0"/></svg>`);

type Alts = { logo: string; cover: string; sparkle: string };
/** Những gì trình đọc màn hình đọc lên, suy ra từ đúng thuộc tính alt đang dùng */
const spoken = (a: Alts) => [`liên kết, ${a.logo}`, a.cover, a.sparkle].filter(Boolean);

function Post({ alts }: { alts: Alts }) {
  return (
    <div style={{ padding: 12, display: "grid", gap: 8 }}>
      <div className={k.card} style={{ padding: 10, display: "grid", gap: 6 }}>
        <a href="#" onClick={(e) => e.preventDefault()} style={{ display: "inline-flex", width: "fit-content" }}>
          <img src={LOGO} alt={alts.logo} width={24} height={24} />
        </a>
        <img src={COVER} alt={alts.cover} style={{ width: "100%", height: 60, objectFit: "cover", borderRadius: 6, display: "block" }} />
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <img src={SPARKLE} alt={alts.sparkle} width={14} height={14} />
          <strong style={{ fontSize: 14 }}>Ra mắt khoá IELTS buổi tối</strong>
        </div>
      </div>
      <div aria-hidden="true" style={{ fontSize: 12, background: "var(--k-bg)", border: "1px dashed var(--k-line)", borderRadius: 8, padding: "6px 10px" }}>
        <div style={{ color: "var(--k-muted)", marginBottom: 2 }}>Trình đọc màn hình đọc:</div>
        {spoken(alts).map((t) => <div key={t}>🔊 “{t}”</div>)}
        {!alts.sparkle && <div style={{ color: "var(--k-muted)" }}>Hình ✦ trang trí: bỏ qua</div>}
      </div>
    </div>
  );
}

/** Sai: alt là tên file hoặc chữ chung chung; hình trang trí cũng có alt nên bị đọc lên. */
export function Wrong() {
  return <Post alts={{ logo: "logo.png", cover: "image", sparkle: "sparkle-decor" }} />;
}

/** Đúng: logo-liên kết nói nơi đến, ảnh bìa nói nội dung, hình trang trí alt="" nên bị bỏ qua. */
export function Right() {
  return <Post alts={{ logo: "Bee Center, trang chủ", cover: "Lớp IELTS buổi tối: giáo viên chữa đề trên bảng", sparkle: "" }} />;
}
```

Nguồn: [WCAG 2.2 — Understanding SC 1.1.1 Non-text Content (A)](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html) · [W3C WAI — An alt Decision Tree](https://www.w3.org/WAI/tutorials/images/decision-tree/)
