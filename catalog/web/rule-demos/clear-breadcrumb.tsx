import { k } from "../demos/_kit";

const TRAIL = ["Bee Center", "Chiến dịch Tết"];
const HREF = ["/projects/bee-center", "/projects/bee-center/campaigns/lunar-new-year"];
const PAGE = "Bài ra mắt khoá học";

function Body() {
  return (
    <div className={k.card} style={{ display: "grid", gap: 4 }}>
      <span style={{ fontSize: 13 }}>Khai giảng khoá IELTS 6.5+ ngày 15/12. Đăng ký sớm nhận giáo trình miễn phí!</span>
      <span className={k.muted}>Facebook · Thứ 2, 09:00</span>
    </div>
  );
}

const link = { color: "var(--k-muted)", textDecoration: "none", fontSize: 13 } as const;
const srOnly = { position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap" } as const;

/** Sai: các cấp cha là những dòng xám chồng lên nhau — không có dấu phân cách, không có lối quay lại. */
export function Wrong() {
  return (
    <div style={{ padding: 16, display: "grid", gap: 10, alignContent: "start" }}>
      <div style={{ display: "grid", gap: 0 }}>
        {TRAIL.map((t) => <a key={t} href="#" onClick={(e) => e.preventDefault()} style={{ ...link, fontSize: 12 }}>{t}</a>)}
        <strong style={{ fontSize: 17, marginTop: 2 }}>{PAGE}</strong>
      </div>
      <Body />
    </div>
  );
}

/** Đúng: một hàng breadcrumb có nút quay lại, dấu ">" rõ; tiêu đề ngay dưới nên hàng chỉ ghi trang cha, tên trang chỉ cho trình đọc màn hình. */
export function Right() {
  return (
    <div style={{ padding: 16, display: "grid", gap: 10, alignContent: "start" }}>
      <div style={{ display: "grid", gap: 6 }}>
        <nav aria-label="Đường dẫn trang" style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0 }}>
          <a href={HREF[HREF.length - 1]} onClick={(e) => e.preventDefault() /* chỉ trong demo: không rời gallery */} aria-label={`Quay lại ${TRAIL[TRAIL.length - 1]}`} title={`Quay lại ${TRAIL[TRAIL.length - 1]}`}
            style={{ width: 26, height: 26, display: "grid", placeItems: "center", borderRadius: 8, border: "1px solid var(--k-line)", background: "var(--k-bg)", color: "var(--k-fg)", flex: "none" }}>
            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M15 6l-6 6 6 6" /></svg>
          </a>
          <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", alignItems: "center", gap: 6, minWidth: 0, fontSize: 13 }}>
            {TRAIL.map((t, i) => (
              <li key={t} style={{ display: "flex", alignItems: "center", gap: 6, flex: "none" }}>
                <a href={HREF[i]} onClick={(e) => e.preventDefault()} style={{ ...link, textDecoration: "underline", textUnderlineOffset: 2 }}>{t}</a>
                <span aria-hidden="true" style={{ color: "var(--k-muted)", fontWeight: 700 }}>&gt;</span>
              </li>
            ))}
            <li aria-current="page" style={srOnly}>{PAGE}</li>
          </ol>
        </nav>
        <h3 style={{ margin: 0, fontSize: 17 }}>{PAGE}</h3>
      </div>
      <Body />
    </div>
  );
}
