<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# type-fits-artwork — Chữ trên hình hợp với tranh
Banner & minh hoạ · Hướng dẫn sử dụng (usage guideline) · nên

> Chữ đặt trên tranh (ảnh bìa, banner, khung video) cùng phong cách với tranh; chữ viết tay có nét trơn, không thêm hiệu ứng run hay sần. Chỉ tự thiết kế font khi font có sẵn không hợp hoặc thiếu dấu tiếng Việt; chữ thường và ô nhập giữ font dễ đọc.

Người dùng: “Gửi góp ý cho design master là nếu cần phải tự thiết kế lại font cho phù hợp / nét bị run quá không hợp lý”

- **Liên quan:** `same-content-same-look`, `illustration-beside-text`


## Quy tắc
- Chữ nằm trên tranh hay ảnh (ảnh bìa YouTube, Facebook, banner, khung video) chọn theo phong cách của tranh: tranh chì, màu nước, vẽ tay thì chữ viết tay; ảnh chụp, đồ hoạ phẳng thì font của thương hiệu.
- Nét viết tay phải trơn, đều. Không thêm hiệu ứng mép sần, nét run, rung hay nhoè để giả tay.
- Thử font có sẵn trước: gõ cả bộ chữ có dấu, nhất là dấu chồng và đ (ầ ẩ ẫ ấ ậ ề ể ễ ế ệ ồ ổ ỗ ố ộ ờ ở ỡ ớ ợ ừ ử ữ ứ ự đ, cả chữ hoa). Thiếu chữ nào thì trình duyệt lấy chữ đó từ font khác, một từ lẫn hai kiểu chữ.
- Chỉ tự thiết kế font khi không font nào vừa hợp tranh vừa đủ dấu tiếng Việt. Khi đó chữ trên hình và file font dùng chung một bộ nét, xuất đủ các độ đậm sẽ dùng.
- Font viết tay chỉ cho tiêu đề ngắn trên tranh. Chữ thường, nhãn, nút, ô nhập giữ font dễ đọc của giao diện.
- Cùng một loại tranh thì cùng một kiểu chữ trên mọi ảnh bìa, banner (`same-content-same-look`).

## Vì sao
Chữ khác phong cách với tranh trông như dán lên sau, nên cả ảnh bìa mất vẻ làm tay và người xem thấy lạc trước khi kịp đọc. Nét run hay sần không làm chữ giống viết tay hơn mà trông như lỗi in. Font viết tay thiếu dấu tiếng Việt còn tệ hơn: chữ có dấu nhảy sang font khác, ngay giữa một từ.

## Sai và đúng
**Sai:** Khung tranh viền nét đứt vẽ mặt trời và bông hoa bằng nét chì. Tiêu đề "Bé tập vẽ con ong" dùng font không chân đậm, nặng; dòng phụ "Video mới mỗi thứ Bảy" dùng font giao diện.
**Đúng:** Cùng khung tranh và dòng phụ. Tiêu đề viết bằng font viết tay nét trơn, đủ dấu tiếng Việt, cùng màu chì với tranh.
**Tại sao khác:** Tiêu đề và tranh như cùng một người vẽ, nên ảnh bìa đọc thành một khối; dòng phụ vẫn dễ đọc vì giữ font giao diện.

## Ngoại lệ
- Tranh có chữ do hoạ sĩ vẽ tay sẵn (chữ là một phần của tranh): giữ nguyên, không đặt chữ font đè lên.
- Thương hiệu có bộ chữ bắt buộc ghi trong DESIGN.md cho mọi ấn phẩm: dùng bộ chữ đó, chọn độ đậm, cỡ hợp với tranh.
- Chữ chạy trong video (phụ đề, lời đọc trên hình) theo quy tắc video của dự án; quy tắc này chỉ nói chữ trang trí trên tranh.

## Cách kiểm
- Đặt ảnh bìa có chữ cạnh tranh gốc không chữ: chữ trông như cùng chất liệu, cùng tay vẽ với tranh.
- Phóng to 200% mép chữ viết tay: nét trơn, không răng cưa giả, không rung.
- Gõ thử "Ầ Ẩ Ẫ Ấ Ậ Ề Ể Ễ Ế Ệ Ồ Ổ Ỗ Ố Ộ Ờ Ở Ỡ Ớ Ợ Ừ Ử Ữ Ứ Ự Đ" và bản chữ thường bằng font định dùng: mọi chữ cùng một kiểu, không chữ nào nhảy sang font khác.
- Tìm chữ thường, nhãn, ô nhập dùng font viết tay: không có chỗ nào.
- Xếp các ảnh bìa, banner cùng loại cạnh nhau: cùng một kiểu chữ.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import type { CSSProperties } from "react";

const PENCIL = "#3d3a36";

/** Font viết tay nét trơn, đủ dấu tiếng Việt (Noteworthy, Chalkboard SE trên Apple; Segoe Print trên Windows). Không dùng font thiếu dấu chồng như Bradley Hand. */
const hand: CSSProperties = { fontFamily: '"Noteworthy", "Chalkboard SE", "Segoe Print", cursive', fontWeight: 700, fontSize: 30, letterSpacing: 0.2 };
const blockSans: CSSProperties = { fontFamily: "ui-sans-serif, system-ui, sans-serif", fontWeight: 900, fontSize: 27, letterSpacing: -0.5 };

/** Tranh nét chì đơn giản: mặt trời và bông hoa, chỉ để trang trí. */
function Sketch() {
  return (
    <svg aria-hidden="true" width="300" height="70" viewBox="0 0 300 70" fill="none" stroke={PENCIL} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="40" cy="34" r="13" />
      <path d="M40 12v-6M40 56v6M18 34h-6M62 34h6M25 19l-4-4M55 49l4 4M25 49l-4 4M55 19l4-4" />
      <path d="M252 66V34" />
      <path d="M252 46c-8-2-13-8-14-14 7 0 13 5 14 14Z" />
      <circle cx="252" cy="24" r="6" />
      <path d="M252 18c-4-10 8-10 0 0M258 24c10-4 10 8 0 0M252 30c4 10-8 10 0 0M246 24c-10 4-10-8 0 0" />
      <path d="M110 60c30-6 50-6 80 0" strokeDasharray="2 5" />
    </svg>
  );
}

function Cover({ right }: { right: boolean }) {
  return (
    <div style={{ position: "absolute", inset: 14, background: "#fbf8f1", border: `1.5px dashed ${PENCIL}`, borderRadius: 10, display: "grid", justifyItems: "center", alignContent: "center", gap: 6, padding: 12 }}>
      <Sketch />
      <h3 style={{ margin: 0, color: PENCIL, lineHeight: 1.2, ...(right ? hand : blockSans) }}>Bé tập vẽ con ong</h3>
      <p style={{ margin: 0, fontSize: 13, color: "var(--k-muted)" }}>Video mới mỗi thứ Bảy</p>
    </div>
  );
}

/** Sai: tranh nét chì nhưng tiêu đề là font không chân đậm, nặng, trông như dán lên. */
export function Wrong() {
  return <Cover right={false} />;
}

/** Đúng: cùng tranh, tiêu đề viết tay nét trơn, đủ dấu tiếng Việt, cùng màu chì; dòng phụ giữ font giao diện. */
export function Right() {
  return <Cover right />;
}
```
