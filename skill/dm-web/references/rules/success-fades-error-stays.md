<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# success-fades-error-stays — Thành công báo nhẹ rồi tự tắt, lỗi ở lại tới khi xử lý
Phản hồi & trạng thái · Mẫu giải pháp UX (pattern) · nên

> Báo thành công bằng một dòng nhẹ (role=status) tự tắt sau vài giây, không bắt bấm đóng. Báo lỗi bằng khối đỏ (role=alert) ở lại tới khi người dùng xử lý hoặc tự đóng, kèm cách sửa. Không báo lỗi bằng toast tự biến mất.

- **Liên quan:** `response-time-feedback`, `error-state-retry`, `helpful-error-messages`, `red-means-danger`, `toast-stack`, `copy-confirm`, `button-state-morph`, `optimistic-update`, `undo-instead-of-confirm`

## Quy tắc
- **Thành công** (đã lưu, đã đăng, đã sao chép):
  - một dòng ngắn, màu trung tính hoặc xanh, gần chỗ vừa bấm hoặc ở toast;
  - `role="status"`, không lấy focus;
  - tự tắt, không có nút "OK" bắt bấm. Thời gian hiện:
    - dòng ngắn ngay tại chỗ bấm ("✓ Đã lưu", "✓ Đã chép"): khoảng 1,5–2 giây;
    - toast: khoảng 4 giây;
    - toast có nút "Hoàn tác": lâu hơn, khoảng 6–8 giây, để kịp đọc và bấm;
  - dừng đếm giờ khi con trỏ đang ở trên thông báo hoặc focus đang ở trong nó; rời ra thì đếm tiếp.
- **Lỗi** (không lưu được, không đăng được):
  - khối đỏ có icon (`red-means-danger`), nói lỗi gì và cách sửa (`helpful-error-messages`), có nút hành động ("Kết nối lại", "Thử lại");
  - `role="alert"`;
  - **không tự tắt**: ở lại tới khi người dùng xử lý xong hoặc bấm ✕ (`aria-label="Đóng thông báo lỗi"`).
- Không báo lỗi bằng toast tự biến mất.
- Không dùng dialog chặn màn hình để báo thành công.

## Vì sao
Thành công không cần người dùng làm gì, còn lỗi thì cần, nên chỉ lỗi được giữ lại trên màn hình. NN/g ghi toast tự biến mất hợp với thông báo thụ động nhưng là cách tệ để báo lỗi: một người dùng đã chờ năm phút vì bỏ lỡ toast lỗi tắt sau năm giây. WAI-ARIA APG khuyên tránh cảnh báo tự biến mất, và WCAG 4.1.3 (mức AA) yêu cầu thông báo trạng thái đọc được bằng `role="status"` hoặc `role="alert"`.

## Sai và đúng
**Sai:** Bấm "Lưu nháp": khối xanh "Đã lưu nháp" có nút "OK" nằm lì cho tới khi bấm. Bấm "Đăng ngay" (bị lỗi): toast đỏ "Đăng thất bại" hiện vài giây rồi tự biến mất, không nói vì sao, không cách sửa.
**Đúng:** Bấm "Lưu nháp": dòng "✓ Đã lưu nháp" hiện rồi tự tắt. Bấm "Đăng ngay": khối đỏ "Chưa đăng được: Facebook đã ngắt kết nối." kèm nút "Kết nối lại" và ✕, ở lại cho tới khi người dùng xử lý.
**Tại sao khác:** Điều không cần làm gì thì tự đi, điều cần làm thì ở lại chờ. Người dùng không phải đóng những tin vui và không thể bỏ lỡ tin xấu.

## Ngoại lệ
- Thành công dẫn tới việc tiếp theo quan trọng (đã tạo đường dẫn chia sẻ cần sao chép): giữ lại tới khi người dùng rời đi.
- Lỗi đã tự hết (mạng có lại và lần gửi tự động sau thành công): đổi khối lỗi thành dòng thành công rồi tự tắt.

## Cách kiểm
- Bấm lưu một mục: thấy dòng thành công, không phải bấm gì, tự tắt sau khoảng 1,5–2 giây (toast khoảng 4 giây, toast có "Hoàn tác" khoảng 6–8 giây); focus vẫn ở nút vừa bấm.
- Rê chuột vào toast đang hiện, hoặc Tab vào nút trong toast: toast không tắt cho tới khi rời ra.
- Gây lỗi (tắt mạng rồi gửi): khối lỗi hiện và vẫn còn sau một phút; có nút để sửa và nút ✕.
- Bật trình đọc màn hình: nghe được cả câu thành công lẫn câu lỗi mà không phải di chuyển focus.
- Tìm toast có màu lỗi trong code: không có cái nào tự tắt bằng hẹn giờ.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useEffect, useState, type ReactNode } from "react";
import { k } from "../demo-kit";

const RED = "var(--k-danger)";
const FADE_MS = 2000; // dòng báo tại chỗ ~1,5–2s (quy tắc này)

/** Một thông báo tự tắt sau FADE_MS; dọn timer khi demo dựng lại. */
function useFlash() {
  const [on, setOn] = useState(0);
  useEffect(() => {
    if (!on) return;
    const t = setTimeout(() => setOn(0), FADE_MS);
    return () => clearTimeout(t);
  }, [on]);
  return { on: !!on, show: () => setOn((n) => n + 1) };
}

function Post({ onSave, onPublish, children }: { onSave: () => void; onPublish: () => void; children: ReactNode }) {
  return (
    <div style={{ padding: 14, display: "grid", gap: 10, alignContent: "start" }}>
      <article className={k.card} style={{ display: "grid", gap: 10 }}>
        <div>
          <strong style={{ fontSize: 14 }}>Ra mắt khoá IELTS</strong>
          <p className={k.muted}>Facebook · Bee Center</p>
        </div>
        <div className={k.row}>
          <button type="button" className={k.btnGhost} style={{ padding: "7px 12px", fontSize: 13 }} onClick={onSave}>Lưu nháp</button>
          <button type="button" className={k.btn} style={{ background: "var(--k-fg)", padding: "7px 12px", fontSize: 13 }} onClick={onPublish}>Đăng ngay</button>
        </div>
      </article>
      {children}
    </div>
  );
}

/** Sai: thành công nằm lì bắt bấm OK; lỗi là toast tự tắt, không nói cách sửa. */
export function Wrong() {
  const [saved, setSaved] = useState(false);
  const err = useFlash();
  return (
    <Post onSave={() => setSaved(true)} onPublish={err.show}>
      {saved && (
        <div role="status" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 10px", borderRadius: 8, background: "#e3f5ea", color: "var(--k-ok)", fontSize: 13 }}>
          ✓ Đã lưu nháp
          <button type="button" className={k.btn} style={{ background: "var(--k-ok)", padding: "4px 10px", fontSize: 12 }} onClick={() => setSaved(false)}>OK</button>
        </div>
      )}
      {err.on && (
        <div role="alert" style={{ position: "absolute", left: 14, right: 14, bottom: 14, padding: "8px 12px", borderRadius: 8, background: RED, color: "#fff", fontSize: 13 }}>Đăng thất bại</div>
      )}
    </Post>
  );
}

/** Đúng: thành công = dòng role=status tự tắt; lỗi = khối đỏ role=alert ở lại, có cách sửa và nút đóng. */
export function Right() {
  const ok = useFlash();
  const [error, setError] = useState(false);
  return (
    <Post onSave={ok.show} onPublish={() => setError(true)}>
      <p role="status" style={{ margin: 0, minHeight: 18, color: "var(--k-ok)", fontSize: 13, fontWeight: 600 }}>{ok.on ? "✓ Đã lưu nháp" : ""}</p>
      {error && (
        <div role="alert" style={{ display: "grid", gap: 8, padding: "8px 10px", borderRadius: 8, border: `1px solid ${RED}`, background: "#fdecec", fontSize: 13 }}>
          <div style={{ display: "flex", gap: 6, alignItems: "flex-start" }}>
            <span aria-hidden="true" style={{ color: RED }}>⚠</span>
            <span style={{ flex: 1, color: RED }}>Chưa đăng được: Facebook đã ngắt kết nối.</span>
            <button type="button" aria-label="Đóng thông báo lỗi" title="Đóng thông báo lỗi" onClick={() => setError(false)}
              style={{ border: 0, background: "none", cursor: "pointer", color: "var(--k-muted)", fontSize: 14, lineHeight: 1, padding: 2 }}>✕</button>
          </div>
          <div><button type="button" className={k.btnGhost} style={{ padding: "5px 10px", fontSize: 13, background: "var(--k-bg)" }}>Kết nối lại Facebook</button></div>
        </div>
      )}
    </Post>
  );
}
```

Nguồn: [NN/g — Indicators, Validations, and Notifications](https://www.nngroup.com/articles/indicators-validations-notifications/) · [WAI-ARIA APG — Alert pattern](https://www.w3.org/WAI/ARIA/apg/patterns/alert/) · [W3C — Understanding SC 4.1.3 Status Messages (AA)](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html)
