import { k } from "../demos/_kit";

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
