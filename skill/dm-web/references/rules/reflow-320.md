<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# reflow-320 — Rộng 320 px không phải cuộn ngang
Bố cục, chữ & khoảng cách · Hướng dẫn sử dụng (usage guideline) · cố định (DESIGN.md không ghi đè được)

> Ở bề rộng 320 CSS px (bằng 1280 px phóng to 400%), mọi nội dung và chức năng vẫn dùng được mà không phải cuộn ngang. Chỉ bảng dữ liệu, bản đồ, sơ đồ được cuộn hai chiều.

- **Liên quan:** `aligned-form-grid`, `sticky-table-header`, `readable-line-length`, `illustration-beside-text`, `page-banner-always`


## Quy tắc
- Thu trang về **320 CSS px** (hoặc phóng 400% ở cửa sổ 1280 px): đọc và dùng được mọi thứ chỉ bằng cuộn dọc.
- Không mất nội dung hay chức năng khi co: thứ bị ẩn ở màn hẹp phải mở lại được (menu, cột phụ).
- Bố cục nhiều cột (sidebar + nội dung, lưới thẻ) xếp chồng thành một cột; dùng flex/grid tự xuống dòng, không đặt `width` cố định bằng px cho khối chính.
- Chuỗi dài không có khoảng trắng (đường dẫn, email, mã) tự ngắt dòng: `overflow-wrap: anywhere`.
- Ảnh và minh hoạ co theo khung (`max-width: 100%`).
- Form: theo `aligned-form-grid` (một cột, ô rộng 100%). Quy tắc này lo phần còn lại của trang.
- Bảng dữ liệu được cuộn ngang **trong khung riêng của bảng**, trang vẫn không cuộn ngang; chữ trong từng ô vẫn phải xuống dòng.

## Vì sao
Người phóng to 400% để đọc, hoặc dùng điện thoại hẹp, sẽ không đọc nổi nếu mỗi dòng bắt phải cuộn ngang qua lại. WCAG 2.2 tiêu chí 1.4.10 (mức AA) đặt mốc 320 CSS px, tương đương cửa sổ 1280 px phóng 400%. Tiêu chí chỉ miễn cho phần cần bố cục hai chiều mới hiểu được: bảng dữ liệu, bản đồ, sơ đồ, video, trò chơi.

## Sai và đúng
**Sai:** Trang "Kênh TikTok" có bố cục cố định 540 px: sidebar luôn nằm cạnh nội dung, đường dẫn dài không ngắt dòng. Trong khung 320 px nội dung bị cắt, phải cuộn ngang mới đọc hết câu.
**Đúng:** Cùng nội dung trong khung 320 px. Menu thành một hàng trên cùng, nội dung một cột, đường dẫn tự ngắt dòng. Chỉ cuộn dọc.
**Tại sao khác:** Mỗi dòng nằm trọn trong khung, nên người phóng to đọc liền một mạch từ trên xuống thay vì cuộn ngang sau mỗi dòng.

## Ngoại lệ
- Bảng dữ liệu, bản đồ, sơ đồ, biểu đồ chi tiết, trình chỉnh ảnh hoặc video: được cuộn hai chiều trong khung riêng của chúng.
- Thanh công cụ của trình soạn thảo phức tạp: được thu vào menu "Thêm", nhưng mọi nút vẫn phải tới được.

## Cách kiểm
- Mở DevTools, đặt bề rộng 320 px (hoặc cửa sổ 1280 px, phóng 400%).
- Đi qua từng trang: không có thanh cuộn ngang ở cấp trang.
- Đọc hết mọi đoạn chữ, đường dẫn, nút: không có gì bị cắt hay che.
- Mở menu, dialog, dropdown ở bề rộng đó: vẫn dùng được, không tràn ra ngoài khung.
- Bảng rộng: chỉ khung bảng cuộn ngang, trang không cuộn.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import type { CSSProperties, ReactNode } from "react";

const NAV = ["Tổng quan", "Lịch đăng", "Kênh"];
const NAV_HREF = ["/overview", "/schedule", "/channels"];
const LINK = "https://www.tiktok.com/@beecenter.ielts/video/course-launch-december";

/** Khung mô phỏng màn hình rộng 320 CSS px (bằng trình duyệt 1280 px phóng 400%). */
function Viewport({ children, scroll }: { children: ReactNode; scroll: boolean }) {
  return (
    <div style={{ padding: "10px 20px", display: "grid", gap: 6 }}>
      <span style={{ fontSize: 12, color: "var(--k-muted)" }}>Khung rộng 320 px{scroll ? " · nội dung rộng 540 px" : ""}</span>
      <div style={{ width: 320, height: 196, boxSizing: "border-box", border: "1px solid var(--k-line)", borderRadius: 10, background: "var(--k-bg)", overflowX: scroll ? "auto" : "hidden", overflowY: "auto" }}>
        {children}
      </div>
      {/* Thanh cuộn ngang vẽ lại cho thấy rõ (thanh cuộn hệ thống có thể ẩn): khung 320 / nội dung 540 */}
      {scroll && (
        <div aria-hidden="true" style={{ width: 320, height: 6, borderRadius: 6, background: "var(--k-line)" }}>
          <div style={{ width: `${(320 / 540) * 100}%`, height: "100%", borderRadius: 6, background: "var(--k-muted)" }} />
        </div>
      )}
    </div>
  );
}

const navLink: CSSProperties = { color: "var(--k-fg)", textDecoration: "none", fontSize: 13, padding: "4px 8px", borderRadius: 6 };

/** Sai: bố cục cố định 540 px — sidebar luôn nằm cạnh, đường dẫn dài không xuống dòng; phải cuộn ngang mới đọc hết. */
export function Wrong() {
  return (
    <Viewport scroll>
      <div style={{ width: 540, display: "flex" }}>
        <nav aria-label="Chính" style={{ width: 130, flex: "none", borderRight: "1px solid var(--k-line)", padding: 10, display: "grid", gap: 2, alignContent: "start" }}>
          {NAV.map((n, i) => <a key={n} href={NAV_HREF[i]} onClick={(e) => e.preventDefault()} style={navLink}>{n}</a>)}
        </nav>
        <main style={{ padding: 12, display: "grid", gap: 6, alignContent: "start" }}>
          <strong style={{ fontSize: 15 }}>Kênh TikTok</strong>
          <span style={{ fontSize: 13, whiteSpace: "nowrap" }}>Đã kết nối ngày 01/12. Bài mới tự đăng theo lịch.</span>
          <a href="#" onClick={(e) => e.preventDefault()} style={{ fontSize: 13, whiteSpace: "nowrap" }}>{LINK}</a>
        </main>
      </div>
    </Viewport>
  );
}

/** Đúng: menu xếp thành một hàng trên cùng, nội dung một cột, đường dẫn dài tự ngắt dòng; chỉ cuộn dọc. */
export function Right() {
  return (
    <Viewport scroll={false}>
      <nav aria-label="Chính" style={{ display: "flex", flexWrap: "wrap", gap: 2, padding: 8, borderBottom: "1px solid var(--k-line)" }}>
        {NAV.map((n, i) => <a key={n} href={NAV_HREF[i]} onClick={(e) => e.preventDefault()} style={navLink}>{n}</a>)}
      </nav>
      <main style={{ padding: 12, display: "grid", gap: 6, minWidth: 0 }}>
        <strong style={{ fontSize: 15 }}>Kênh TikTok</strong>
        <span style={{ fontSize: 13 }}>Đã kết nối ngày 01/12. Bài mới tự đăng theo lịch.</span>
        <a href={LINK} onClick={(e) => e.preventDefault()} style={{ fontSize: 13, overflowWrap: "anywhere" }}>{LINK}</a>
      </main>
    </Viewport>
  );
}
```

Nguồn: [WCAG 2.2 — Understanding SC 1.4.10 Reflow (AA)](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html)
