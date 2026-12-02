<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# clear-breadcrumb — Breadcrumb rõ ràng, có lối quay lại
Thứ bậc & định hướng · Mẫu giải pháp UX (pattern) · bắt buộc

> Breadcrumb là một hàng có dấu phân cách > rõ và dấu hiệu quay lại. Không phải các dòng chữ xám chồng lên nhau.

- **Liên quan:** `home-link-distinct`, `key-control-prominent`, `stack-push-slide`

## Quy tắc
Trang con (chi tiết bài, chi tiết chiến dịch) có breadcrumb ở đầu trang:
- **một hàng ngang**, các cấp nối bằng dấu phân cách **`>`** rõ ràng;
- có **dấu hiệu quay lại**: nút ‹ ở đầu hàng, đưa về cấp cha gần nhất, có `aria-label` ("Quay lại Chiến dịch Tết");
- các cấp cha là link; cấp cuối là trang hiện tại, không phải link, có `aria-current="page"`;
- cấu trúc: `<nav aria-label="Đường dẫn trang">` chứa `<ol>`; dấu `>` có `aria-hidden="true"`.

Không xếp các cấp cha thành nhiều dòng chữ xám chồng lên nhau phía trên tiêu đề.

## Vì sao
Breadcrumb trả lời hai câu: "mình đang ở đâu" và "quay về bằng cách nào". Các dòng xám chồng nhau không trả lời được câu nào: không có dấu `>` thì không thấy cấp nào chứa cấp nào, chữ xám không gạch chân thì không biết bấm được, và không có nút quay lại thì người dùng phải đoán dòng nào là cấp cha gần nhất. Một hàng có `>` thì đọc được như một đường đi từ trái sang phải.

## Sai và đúng
**Sai:** Phía trên tiêu đề "Bài ra mắt khoá học" là hai dòng xám nhỏ "Bee Center" và "Chiến dịch Tết", chồng lên nhau, không có dấu phân cách, không có nút quay lại.
**Đúng:** Một hàng "‹ Bee Center > Chiến dịch Tết > Bài ra mắt khoá học". Nút ‹ quay về Chiến dịch Tết, hai cấp cha là link gạch chân, trang hiện tại đậm và không bấm được.
**Tại sao khác:** Nhìn một lần là thấy đường đi và vị trí hiện tại. Lối quay lại nằm ở chỗ quen thuộc (đầu hàng, mũi tên trái).

## Ngoại lệ
- Trang cấp cao nhất (Tổng quan, Lịch đăng) không cần breadcrumb, vì sidebar đã cho biết vị trí.
- Màn hẹp, đường dẫn dài: rút gọn các cấp giữa thành "…" (bấm để mở), nhưng giữ nút quay lại, cấp cha gần nhất và trang hiện tại.

## Cách kiểm
- Mỗi trang con có breadcrumb một hàng, có `>` giữa các cấp và nút quay lại ở đầu.
- Trình đọc màn hình: đọc ra vùng điều hướng "Đường dẫn trang", danh sách các cấp, cấp cuối là "trang hiện tại"; không đọc dấu `>`.
- Bấm nút quay lại: về đúng cấp cha gần nhất.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { k } from "../demo-kit";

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

/** Đúng: một hàng breadcrumb có nút quay lại, dấu ">" rõ, trang hiện tại có aria-current. */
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
            <li aria-current="page" style={{ color: "var(--k-fg)", fontWeight: 600, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{PAGE}</li>
          </ol>
        </nav>
        <strong style={{ fontSize: 17 }}>{PAGE}</strong>
      </div>
      <Body />
    </div>
  );
}
```

Nguồn: [WAI-ARIA APG — Breadcrumb pattern](https://www.w3.org/WAI/ARIA/apg/patterns/breadcrumb/)
