<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# readable-line-length — Cột chữ vừa đọc, cột phụ lấp chỗ trống
Bố cục, chữ & khoảng cách · Hướng dẫn sử dụng (usage guideline) · nên

> Đoạn văn dài giữ khoảng 50–75 ký tự mỗi dòng (không quá 80) bằng max-width. Màn rộng thì phần thừa bên phải là cột phụ có ích (mục lục trang, tóm tắt, việc cần làm), không để trống; màn hẹp thì cột phụ xuống dưới hoặc thu gọn.

- **Liên quan:** `reflow-320`, `limited-type-scale`, `spacing-scale`, `illustration-beside-text`


## Quy tắc
- Áp dụng cho **đoạn văn để đọc**: mô tả, hướng dẫn, nội dung bài, thông báo nhiều câu.
- Mỗi dòng khoảng **50–75 ký tự**, tính cả khoảng trắng (Baymard). Không quá **80 ký tự** (WCAG 1.4.8, mức AAA).
- Đặt `max-width` cho cột chữ, thường theo đơn vị `ch`. Giá trị cụ thể không có trong nguồn: chọn một mức khởi đầu rồi đếm ký tự một dòng thật bằng chữ tiếng Việt để chỉnh cho lọt 50–75.
- **Màn rộng:** phần thừa bên phải cột chữ là **cột phụ có ích**, không để trống. Nội dung hợp cho cột phụ: mục lục trang ("Trên trang này"), tóm tắt, việc cần làm, thông tin hay liên kết liên quan, minh hoạ (xem `illustration-beside-text`).
- Bố cục hai cột bằng lưới, ví dụ `grid-template-columns: minmax(0, 68ch) 1fr`: cột chữ giữ bề rộng đọc được, cột phụ lấy phần còn lại.
- **Màn hẹp:** cột phụ xuống dưới cột chữ, hoặc thu gọn thành một mục mở ra được (ví dụ mục lục thành nút "Trên trang này"). Không ép hai cột cạnh nhau làm cột chữ hẹp dưới 50 ký tự.
- **Không có nội dung phụ đáng đặt:** đừng để trống bên phải và đừng bịa nội dung cho đầy. Đổi cách trình bày: chia nội dung thành thẻ hoặc lưới (mỗi phần một thẻ, nhiều cột thẻ) để lấp bề ngang; chữ ngắn đi kèm một thao tác thì đặt trong dialog hoặc drawer thay vì cả trang một cột.
- Không kéo cỡ chữ lên để lấp chỗ.
- Bảng, form, lưới thẻ không chịu giới hạn này; chỉ chữ trong chúng mới chịu.

## Vì sao
Dòng quá dài làm mắt khó bám chữ và khó tìm đầu dòng tiếp theo, nên người đọc đọc lại dòng cũ hoặc nhảy sót dòng. Baymard ghi nhận người dùng bỏ đi khi gặp khối chữ dòng dài, và khuyên 50–75 ký tự mỗi dòng. Nhưng chỉ thu hẹp cột chữ trên màn rộng thì để lại một mảng trống lớn, trông như trang chưa làm xong. Cột phụ dùng chỗ đó cho thứ người đọc cần, như mục lục hay việc phải làm, mà vẫn giữ dòng chữ vừa đọc.

## Sai và đúng
**Sai:** Trang "Hướng dẫn kết nối kênh TikTok" trên cửa sổ 1440 px: cột chữ giới hạn khoảng 70 ký tự mỗi dòng, nhưng gần nửa cửa sổ bên phải bỏ trống. Cách sai còn lại là bỏ giới hạn, cho đoạn văn trải hết bề ngang, khoảng 140 ký tự mỗi dòng.
**Đúng:** Cùng đoạn văn, cùng cột chữ khoảng 70 ký tự. Bên phải là cột phụ: "Trên trang này" (Cần chuẩn bị gì, Các bước kết nối, Sau khi kết nối) và "Việc cần làm" (Đổi sang Business, Mở cửa sổ bật lên).
**Tại sao khác:** Dòng chữ vẫn vừa đọc, còn phần bề ngang thừa thành chỗ để nhảy tới từng phần và xem việc phải làm, không còn mảng trống.

## Ngoại lệ
- Màn điện thoại: dòng tự ngắn hơn 50 ký tự do bề rộng; không thu nhỏ cỡ chữ để nhồi thêm ký tự. Cột phụ nằm dưới cột chữ hoặc thu gọn.
- Nhãn, tiêu đề, chú thích một dòng, ô bảng: không áp dụng.

## Cách kiểm
- Mở trang có đoạn văn dài trên màn rộng nhất (1440 px trở lên).
- Đếm ký tự một dòng giữa đoạn (chép vào công cụ đếm ký tự): nằm trong 50–75, không quá 80.
- Kiểm tra CSS cột chữ có `max-width` theo `ch` hoặc theo cột lưới, không phải `width: 100%` trải hết trang.
- Nhìn phần bên phải cột chữ: có cột phụ hữu ích, không phải mảng trống. Nếu trang không có nội dung phụ, bố cục đã đổi sang thẻ/lưới.
- Thu cửa sổ xuống bề rộng điện thoại: cột phụ nằm dưới cột chữ hoặc thu gọn, không đè lên chữ.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import type { ReactNode } from "react";

/**
 * Khung 360 px không đủ rộng để hiện một dòng chữ thật ở cỡ đọc được,
 * nên demo vẽ sơ đồ: cửa sổ máy tính 1440 px thu nhỏ, đoạn văn là các vệt xám.
 */
const SHORT = [100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 70];
const COL = "52%"; // cột chữ ≈ 70 ký tự trên cửa sổ 1440 px

function Window({ children }: { children: ReactNode }) {
  return (
    <div style={{ padding: "10px 14px", display: "grid", gap: 6 }}>
      <span style={{ fontSize: 12, color: "var(--k-muted)" }}>Cửa sổ 1440 px, thu nhỏ</span>
      <div style={{ height: 214, boxSizing: "border-box", border: "1px solid var(--k-line)", borderRadius: 10, background: "var(--k-bg)", overflow: "hidden" }}>
        <div aria-hidden="true" style={{ display: "flex", gap: 4, padding: "6px 8px", borderBottom: "1px solid var(--k-line)" }}>
          {[0, 1, 2].map((i) => <span key={i} style={{ width: 6, height: 6, borderRadius: 9, background: "var(--k-line)" }} />)}
        </div>
        <div style={{ padding: "10px 14px", display: "grid", gridTemplateColumns: `${COL} 1fr`, gap: 14, alignItems: "start" }}>{children}</div>
      </div>
    </div>
  );
}

function Paragraph() {
  const ruler = { flex: 1, height: 6, borderLeft: "1px solid currentColor", borderRight: "1px solid currentColor", backgroundImage: "linear-gradient(currentColor, currentColor)", backgroundSize: "100% 1px", backgroundRepeat: "no-repeat", backgroundPosition: "center" } as const;
  return (
    <div style={{ display: "grid", gap: 5 }}>
      <strong style={{ fontSize: 13 }}>Hướng dẫn kết nối kênh TikTok</strong>
      {/* Thước đo: một dòng chứa bao nhiêu ký tự */}
      <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "var(--k-muted)" }}>
        <span aria-hidden="true" style={ruler} />
        <span style={{ fontWeight: 600, color: "var(--k-fg)" }}>≈ 70 ký tự</span>
        <span aria-hidden="true" style={ruler} />
      </div>
      <div aria-hidden="true" style={{ display: "grid", gap: 5 }}>
        {SHORT.map((w, i) => <span key={i} style={{ height: 5, width: `${w}%`, borderRadius: 3, background: "#c9cdd6" }} />)}
      </div>
    </div>
  );
}

/** Sai: cột chữ đã vừa đọc nhưng gần nửa cửa sổ bên phải bỏ trống. */
export function Wrong() {
  return (
    <Window>
      <Paragraph />
      <div style={{ alignSelf: "stretch", border: "1px dashed var(--k-line)", borderRadius: 6, display: "grid", placeItems: "center", fontSize: 12, color: "var(--k-muted)" }}>
        bỏ trống
      </div>
    </Window>
  );
}

/** Đúng: cùng cột chữ ≈ 70 ký tự; phần bên phải là cột phụ có ích (mục lục trang, việc cần làm). */
export function Right() {
  const item = { fontSize: 12, lineHeight: 1.35, margin: 0 } as const;
  return (
    <Window>
      <Paragraph />
      <aside aria-label="Cột phụ" style={{ borderLeft: "2px solid var(--k-fg)", paddingLeft: 8, display: "grid", gap: 4 }}>
        <strong style={{ fontSize: 12 }}>Trên trang này</strong>
        <ol style={{ ...item, paddingLeft: 16, display: "grid", gap: 2 }}>
          <li>Cần chuẩn bị gì</li>
          <li>Các bước kết nối</li>
          <li>Sau khi kết nối</li>
        </ol>
        <strong style={{ fontSize: 12, marginTop: 6 }}>Việc cần làm</strong>
        <p style={item}>☐ Đổi sang Business</p>
        <p style={item}>☐ Mở cửa sổ bật lên</p>
      </aside>
    </Window>
  );
}
```

Nguồn: [Baymard — Readability: The Optimal Line Length](https://baymard.com/blog/line-length-readability) · [WCAG 2.2 — Understanding SC 1.4.8 Visual Presentation (AAA)](https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html)
