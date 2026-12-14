<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# success-fades-error-stays — Thành công báo nhẹ rồi tự tắt, lỗi ở lại tới khi xử lý
Phản hồi & trạng thái · Mẫu giải pháp UX (pattern) · nên

> Thành công: dòng nhẹ (role=status) tự tắt, không bắt bấm đóng; toast tự tắt có vạch thời gian chạy lùi, rê chuột hoặc focus thì dừng đếm. Lỗi: khối đỏ (role=alert) ở lại tới khi xử lý hoặc đóng, kèm cách sửa; không báo lỗi bằng toast tự tắt.

- **Liên quan:** `response-time-feedback`, `error-state-retry`, `helpful-error-messages`, `red-means-danger`, `toast-stack`, `copy-confirm`, `button-state-morph`, `optimistic-update`, `undo-instead-of-confirm`


## Quy tắc
- **Thành công** (đã lưu, đã đăng, đã sao chép):
  - một dòng ngắn, màu trung tính hoặc xanh, gần chỗ vừa bấm hoặc ở toast;
  - `role="status"`, không lấy focus;
  - tự tắt, không có nút "OK" bắt bấm. Thời gian hiện:
    - dòng ngắn ngay tại chỗ bấm ("✓ Đã lưu", "✓ Đã chép"): khoảng 1,5–2 giây;
    - toast: khoảng 4 giây;
    - toast có nút "Hoàn tác": lâu hơn, khoảng 6–8 giây, để kịp đọc và bấm;
  - toast tự tắt có **vạch thời gian** mảnh ở đáy, chạy lùi từ đầy tới hết, hết vạch thì tắt: nhìn là biết nó còn bao lâu. Dòng ngắn tại chỗ (1,5–2 giây) không cần vạch;
  - dừng đếm giờ (vạch đứng yên) khi con trỏ đang ở trên thông báo hoặc focus đang ở trong nó; rời ra thì đếm tiếp;
  - vạch chỉ để nhìn: `aria-hidden="true"`; giảm chuyển động thì vạch vẫn ngắn dần (đó là thông tin), chỉ bỏ hiệu ứng trượt vào của toast.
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
**Đúng:** Bấm "Lưu nháp": toast "✓ Đã lưu nháp" kèm nút "Hoàn tác" hiện ở đáy, vạch thời gian ở đáy toast ngắn dần rồi toast tự tắt; rê chuột vào thì vạch đứng lại. Bấm "Đăng ngay": khối đỏ "Chưa đăng được: Facebook đã ngắt kết nối." kèm nút "Kết nối lại" và ✕, ở lại cho tới khi người dùng xử lý.
**Tại sao khác:** Điều không cần làm gì thì tự đi, điều cần làm thì ở lại chờ. Người dùng không phải đóng những tin vui và không thể bỏ lỡ tin xấu.

## Ngoại lệ
- Thành công dẫn tới việc tiếp theo quan trọng (đã tạo đường dẫn chia sẻ cần sao chép): giữ lại tới khi người dùng rời đi.
- Lỗi đã tự hết (mạng có lại và lần gửi tự động sau thành công): đổi khối lỗi thành dòng thành công rồi tự tắt.

## Cách kiểm
- Bấm lưu một mục: thấy dòng thành công, không phải bấm gì, tự tắt sau khoảng 1,5–2 giây (toast khoảng 4 giây, toast có "Hoàn tác" khoảng 6–8 giây); focus vẫn ở nút vừa bấm.
- Toast tự tắt có vạch thời gian chạy lùi, hết vạch đúng lúc toast tắt.
- Rê chuột vào toast đang hiện, hoặc Tab vào nút trong toast: vạch đứng yên, toast không tắt cho tới khi rời ra.
- Gây lỗi (tắt mạng rồi gửi): khối lỗi hiện và vẫn còn sau một phút; có nút để sửa và nút ✕.
- Bật trình đọc màn hình: nghe được cả câu thành công lẫn câu lỗi mà không phải di chuyển focus.
- Tìm toast có màu lỗi trong code: không có cái nào tự tắt bằng hẹn giờ.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useEffect, useState, type ReactNode } from "react";
import { k } from "../demo-kit";

const RED = "var(--k-danger)";
const FADE_MS = 2000; // dòng báo tại chỗ ~1,5–2s (quy tắc này)
const TOAST_MS = 6000; // toast có "Hoàn tác": 6–8s
const TICK = 100;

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

/** Toast tự tắt sau TOAST_MS; đếm lùi dừng khi đang rê chuột hoặc focus ở trong. */
function useToast() {
  const [left, setLeft] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (left <= 0 || paused) return;
    const t = setTimeout(() => setLeft((ms) => Math.max(0, ms - TICK)), TICK);
    return () => clearTimeout(t);
  }, [left, paused]);
  return { left, show: () => setLeft(TOAST_MS), hide: () => setLeft(0), setPaused };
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

/** Đúng: thành công = toast role=status có vạch thời gian chạy lùi, rê chuột/focus thì dừng; lỗi = khối đỏ role=alert ở lại, có cách sửa và nút đóng. */
export function Right() {
  const ok = useToast();
  const [error, setError] = useState(false);
  const on = ok.left > 0;
  return (
    <Post onSave={ok.show} onPublish={() => setError(true)}>
      <div role="status" style={{ position: "absolute", left: 14, right: 14, bottom: 6, pointerEvents: on ? "auto" : "none" }}>
        {on && (
          <div data-toast onMouseEnter={() => ok.setPaused(true)} onMouseLeave={() => ok.setPaused(false)}
            onFocus={() => ok.setPaused(true)} onBlur={() => ok.setPaused(false)}
            style={{ position: "relative", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, padding: "5px 8px 7px 12px", borderRadius: 8, background: "var(--k-fg)", color: "#fff", fontSize: 13, boxShadow: "0 4px 12px rgb(16 24 40 / .18)" }}>
            <span>✓ Đã lưu nháp</span>
            <button type="button" onClick={ok.hide} style={{ border: 0, background: "none", color: "#fff", fontSize: 13, fontWeight: 600, textDecoration: "underline", textUnderlineOffset: 2, cursor: "pointer", padding: "2px 4px" }}>Hoàn tác</button>
            <span aria-hidden="true" style={{ position: "absolute", left: 0, bottom: 0, height: 3, width: `${(ok.left / TOAST_MS) * 100}%`, background: "rgb(255 255 255 / .7)", transition: `width ${TICK}ms linear` }} />
          </div>
        )}
      </div>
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
