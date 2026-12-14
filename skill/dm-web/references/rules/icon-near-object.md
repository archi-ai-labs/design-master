<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# icon-near-object — Icon đặt cạnh hoặc trong đối tượng nó tác động
Icon · Hướng dẫn sử dụng (usage guideline) · bắt buộc

> Chỉ dùng nút chỉ có icon khi vị trí cho thấy rõ nó tác động vào đâu. Icon lẻ không rõ đối tượng (vd. Copy trôi dưới tiêu đề) là sai: đặt nó cạnh/trong đối tượng, hoặc thêm chữ.

- **Liên quan:** `icon-first`, `control-beside-target`, `copy-confirm`


- **Nằm trong quy tắc gộp:** `icon-use`

## Quy tắc
Nút chỉ có icon (sao chép, sửa, xoá, tải xuống) chỉ được dùng khi **nhìn vị trí là biết nó tác động vào đối tượng nào**:
- đặt **trong** đối tượng (góc trên phải của ô nội dung, cuối ô đường dẫn) hoặc **sát cạnh** nó trên cùng một hàng;
- `aria-label` nói rõ đối tượng: "Sao chép nội dung", "Sao chép đường dẫn", không chỉ "Sao chép".

Nếu không đặt được sát đối tượng, **thêm chữ** vào nút ("Sao chép nội dung"). Không để một icon lẻ đứng riêng dưới tiêu đề hay giữa hai khối.

## Vì sao
Icon chỉ nói được hành động ("sao chép"), không nói được đối tượng. Đối tượng phải đến từ vị trí. Một icon sao chép trôi dưới tiêu đề "Nội dung bài", phía trên cả chú thích lẫn đường dẫn, buộc người dùng đoán: chép đoạn văn, chép link, hay chép cả bài? Đoán sai thì dán ra thứ không mong muốn và phải làm lại. Khi icon nằm trong đúng ô, câu hỏi đó không còn.

## Sai và đúng
**Sai:** Dưới tiêu đề "Nội dung bài" có một icon sao chép đứng riêng, rồi tới ô chú thích và ô đường dẫn. Không biết bấm vào sẽ chép cái nào.
**Đúng:** Ô chú thích có icon sao chép ở góc trên phải ("Sao chép nội dung"), ô đường dẫn có icon sao chép ở cuối ô ("Sao chép đường dẫn").
**Tại sao khác:** Mỗi icon nằm trong đúng thứ nó chép, nên không phải đoán. Trình đọc màn hình cũng đọc ra đúng đối tượng.

## Ngoại lệ
- Hành động tác động lên cả trang hoặc cả danh sách (xuất tất cả, làm mới) đặt ở header của khối đó là đúng, vì đối tượng chính là cả khối.
- Thanh công cụ của trình soạn thảo: icon nằm trên vùng soạn thảo và tác động vào vùng chọn, đó là quy ước quen thuộc.

## Cách kiểm
- Với mỗi nút chỉ có icon, che mọi tooltip và hỏi: "nó tác động vào cái gì?". Câu trả lời phải đến từ vị trí.
- Không có icon nào đứng một mình giữa các khối hoặc dưới tiêu đề mà không thuộc về khối nào.
- `aria-label` của nút chỉ có icon có cả hành động lẫn đối tượng.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { k } from "../demo-kit";

const CAPTION = "Khai giảng khoá IELTS 6.5+ ngày 15/12. Đăng ký sớm nhận giáo trình miễn phí!";
const LINK = "beecenter.edu.vn/ielts-thang-12";
const COPY = "M9 9h10a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V10a1 1 0 0 1 1-1zM5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1";

function CopyButton({ label }: { label: string }) {
  return (
    <button type="button" aria-label={label} title={label}
      style={{ border: 0, background: "none", color: "var(--k-muted)", cursor: "pointer", padding: 4, borderRadius: 6, display: "inline-flex", flex: "none" }}>
      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={COPY} /></svg>
    </button>
  );
}

const box = { display: "flex", alignItems: "flex-start", gap: 6, padding: "8px 8px 8px 12px", fontSize: 13 } as const;

/** Sai: một icon sao chép trôi dưới tiêu đề — không biết nó chép nội dung hay đường dẫn. */
export function Wrong() {
  return (
    <div style={{ padding: 16, display: "grid", gap: 8, alignContent: "start" }}>
      <strong style={{ fontSize: 15 }}>Nội dung bài</strong>
      <span><CopyButton label="Sao chép" /></span>
      <div className={k.card} style={box}><span style={{ flex: 1 }}>{CAPTION}</span></div>
      <div className={k.card} style={{ ...box, alignItems: "center" }}>
        <span className={k.muted} style={{ margin: 0 }}>Đường dẫn</span>
        <span style={{ flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{LINK}</span>
      </div>
    </div>
  );
}

/** Đúng: mỗi đối tượng có nút sao chép nằm trong chính nó, tên truy cập nói rõ chép cái gì. */
export function Right() {
  return (
    <div style={{ padding: 16, display: "grid", gap: 8, alignContent: "start" }}>
      <strong style={{ fontSize: 15 }}>Nội dung bài</strong>
      <div className={k.card} style={box}>
        <span style={{ flex: 1 }}>{CAPTION}</span>
        <CopyButton label="Sao chép nội dung" />
      </div>
      <div className={k.card} style={{ ...box, alignItems: "center" }}>
        <span className={k.muted} style={{ margin: 0 }}>Đường dẫn</span>
        <span style={{ flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{LINK}</span>
        <CopyButton label="Sao chép đường dẫn" />
      </div>
    </div>
  );
}
```
