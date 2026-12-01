<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# button-state-morph — Nút đổi trạng thái tại chỗ (Button state morph)
Phản hồi & microinteraction · subtle · cost low · a11y low

| Hệ thống | Fit | Lý do |
|---|---|---|
| saas | ● recommended | Cho nút Lưu/Gửi/Tạo trong form. Nhãn trượt 8px, không nảy, xong trong 150ms. Thành công giữ ~1.5s rồi về idle. |
| marketing | ● recommended | Hợp cho form đăng ký/newsletter: trạng thái Đã gửi chính là màn cảm ơn thu nhỏ. Có thể giữ trạng thái success luôn. |
| ecommerce | ● recommended | Nút Thêm vào giỏ: idle → loading → Đã thêm ngay trên nút, người dùng không phải tìm toast ở góc màn hình. |
| fintech | ◐ restrained | Chỉ cho thao tác nhẹ (lưu cài đặt). Nút chuyển tiền: loading trên nút được, nhưng kết quả phải là màn xác nhận đầy đủ, không chỉ một dấu ✓. |

- **Thông số:** Nhãn vào dur.sm (150ms), ra dur.xs (100ms); lớp nền success dur.md (240ms); spinner hiện sau ~2s chờ, fade vào dur.sm, 1 vòng dur.xl (700ms, chu kỳ lặp của chỉ báo chờ, không phải transition); easing Nhãn vào ease.enter, ra ease.exit; nền ease.standard; spinner ease.linear (lặp); Nhãn dịch y distance.sm (8px); min-width cố định; AnimatePresence mode='wait' initial={false}; giữ success ~1500ms; khoá bằng aria-disabled, không dùng disabled
- **Reduced motion:** Bỏ dịch chuyển y của nhãn và dừng xoay spinner (vòng tĩnh + chữ Đang lưu…). Giữ đổi màu nền và đổi chữ.
- **Liên quan:** `press-scale`, `copy-confirm`, `progress-indicator`, `optimistic-update`, `busy-submit`, `disabled-explains-why`, `response-time-feedback`, `success-fades-error-stays`

## Là gì
Một nút đi qua 3 trạng thái ngay tại chỗ: **idle** (Lưu thay đổi) → **loading** (Đang lưu…, thêm spinner nếu chờ từ ~2s, theo `response-time-feedback`) → **success** (✓ Đã lưu, nền xanh) → về idle. Nhãn cũ trượt lên biến mất, nhãn mới trượt từ dưới lên; kích thước nút không đổi.

Khi nào khoá nút, đổi chữ, hiện spinner là việc của rule `busy-submit` và `response-time-feedback`. Hiệu ứng này chỉ lo thời lượng, easing và bản giảm chuyển động.

`copy-confirm` là biến thể không có trạng thái đang chờ, cho hành động xong tức thì như sao chép.

## So với bản thuần
**Bản thuần:** Nhãn và màu nền đổi trong 1 frame. Nếu không để ý đúng lúc, người dùng bỏ lỡ chữ Đã lưu (nó chỉ hiện 1.5s). Nếu nút không có min-width, mỗi lần đổi chữ nút co giãn, đẩy các nút bên cạnh.

**Có hiệu ứng:** Mỗi lần đổi trạng thái có một chuyển động ngắn (150ms) ở đúng chỗ người dùng vừa bấm. Chờ từ ~2s thì spinner hiện ra và xoay, cho biết hệ thống vẫn chạy; nền xanh dâng lên khi xong.

**Tại sao khác:**
- *Change blindness:* đổi chữ tức thì trong vùng nhỏ rất dễ bị bỏ qua, nhất là khi mắt đã rời nút sau khi bấm. Chuyển động là tín hiệu ngoại vi kéo mắt về đúng chỗ.
- *Liên tục vật thể:* người dùng thấy **cùng một nút** đổi trạng thái, không phải nút bị thay bằng thứ khác. Phản hồi nằm tại điểm hành động, không phải toast ở góc (khoảng cách mắt phải di chuyển = chi phí nhận thức).
- *Cảm nhận chờ:* với thao tác 1–10s (ngưỡng NN/g), spinner trên nút cho biết lệnh đã nhận và đang chạy, chặn bấm lặp. Hướng chuyển động (lên trên) mã hoá "tiến tới bước sau".
- *Ra nhanh hơn vào:* nhãn cũ là thông tin đã hết hạn, cho nó đi trong 100ms.

**Khi bản thuần tốt hơn:** Thao tác xong dưới ~300ms: chèn loading vào làm nút nhấp nháy 3 trạng thái trong chớp mắt, rối hơn là đổi thẳng sang kết quả. Thao tác dưới ~1s: không bao giờ hiện spinner (`response-time-feedback`). Với thao tác hàng loạt (bulk save) hoặc nút trong dòng bảng lặp lại, dùng optimistic-update hoặc trạng thái tĩnh.

## Khi dùng / khi tránh
- **Dùng:** submit form, Lưu, Thêm vào giỏ, Gửi lời mời. Thao tác dưới 10s, kết quả gói gọn trong một câu. Spinner chỉ hiện khi chờ từ ~2s.
- **Tránh:** thao tác >10s (dùng progress-indicator có %); thao tác có lỗi cần giải thích dài (lỗi phải nằm ngoài nút); chỉ báo success khi server chưa thực sự xác nhận.

## Thông số
- Nhãn: vào `dur.sm` (150ms) `ease.enter`, ra `dur.xs` (100ms) `ease.exit`, dịch `distance.sm` (8px).
- Lớp nền success: opacity 0 → 1, `dur.md` (240ms) `ease.standard`. Là lớp phủ riêng, không animate `background-color` của nút.
- `AnimatePresence mode="wait"`: tổng chuyển ~250ms, không chồng chữ. `mode="popLayout"` nhanh hơn (vào/ra song song) nhưng cần nhãn absolute.
- Nút có `min-width`. Nếu thật cần nút đổi kích thước (vd thu thành hình tròn chỉ có spinner), dùng prop `layout` trên nút và `layout="position"` cho nhãn để chữ không bị kéo méo.
- Khoá bằng `aria-disabled="true"` trong lúc loading/success, không dùng `disabled`: nút vẫn giữ focus và trình đọc màn hình vẫn đọc được (`busy-submit`, `disabled-explains-why`). Hàm xử lý tự bỏ qua bấm, Enter, Space để chặn double-submit. `aria-live="polite"` để screen reader đọc trạng thái mới.
- Spinner: hẹn giờ ~2s sau khi bấm mới hiện, fade vào `dur.sm`. Xong trước mốc đó thì huỷ hẹn giờ, không bao giờ thấy spinner. Xoay một vòng `dur.xl`, `ease.linear`, lặp vô hạn: đây là chu kỳ của chỉ báo chờ, không phải transition lặp lại mỗi lần bấm, nên không trái ghi chú "không dùng cho UI lặp lại" của `dur.xl` trong `tokens.ts`.

## Lỗi thường gặp
- Không có `initial={false}`: nhãn idle chạy animation ngay khi trang tải.
- Thiếu `key` thay đổi theo trạng thái: AnimatePresence không thấy phần tử mới, không có exit.
- Dùng `layout` mà không có `layout="position"` ở con: chữ bị scale méo trong lúc nút co giãn.
- Spinner hiện ngay khi bấm: request xong trong 50ms thì chớp nháy. Chỉ hiện spinner khi chờ từ ~2s.
- Dùng thuộc tính `disabled` để khoá: focus rơi khỏi nút, người dùng bàn phím mất chỗ đứng.
- Success biến mất quá nhanh (<1s): người dùng không kịp đọc.

## Ghi chú nền tảng
- **iOS:** nút có thể thay nhãn bằng `ProgressView` trong lúc chờ; kèm haptic `.success` khi xong cho thao tác quan trọng.
- **Android:** Material không có button-loading chuẩn; dùng circular indicator nhỏ trong nút, giữ kích thước nút.
- **Web:** đặt `aria-busy="true"` hoặc `aria-live` để công nghệ hỗ trợ biết trạng thái; đừng chỉ dựa vào màu xanh để báo thành công.

## Code (React + Motion — `Animated` là bản dùng; `Plain` để so sánh)
```tsx
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { distance, dur, ease } from "../tokens";
import { Center, k, useReduced } from "../demo-kit";

type Phase = "idle" | "loading" | "success";

// Giả lập gọi mạng: 2.4s lưu, giữ trạng thái "Đã lưu" 1.5s rồi về idle
const LOAD_MS = 3200;
const DONE_MS = 1500;
// Vòng xoay chỉ hiện khi chờ đã quá ~1s (rule response-time-feedback): việc xong sớm hơn không bao giờ thấy vòng xoay nháy lên
const SPINNER_DELAY_MS = 2000;

/** Cùng một state machine cho Plain và Animated — chỉ khác cách hiển thị */
function useSaveFlow() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [slow, setSlow] = useState(false);
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const start = () => {
    // Khoá bằng aria-disabled: hàm xử lý tự bỏ qua mọi lần bấm/Enter/Space khi không ở idle (rule busy-submit)
    if (phase !== "idle") return;
    setPhase("loading");
    timers.current.push(
      window.setTimeout(() => setSlow(true), SPINNER_DELAY_MS),
      window.setTimeout(() => { setSlow(false); setPhase("success"); }, LOAD_MS),
      window.setTimeout(() => setPhase("idle"), LOAD_MS + DONE_MS),
    );
  };
  return { phase, slow, start };
}

const label: Record<Phase, string> = { idle: "Lưu thay đổi", loading: "Đang lưu…", success: "✓ Đã lưu" };

// min-width cố định: nút không co giãn giữa 3 trạng thái → không đẩy layout xung quanh
const btnStyle = { position: "relative", minWidth: 150, overflow: "hidden" } as const;
const ring = { display: "inline-block", width: 12, height: 12, borderRadius: "50%", border: "2px solid currentColor", borderTopColor: "transparent" } as const;

export function Plain() {
  const { phase, slow, start } = useSaveFlow();
  return (
    <Center>
      <button
        className={k.btn}
        style={{ ...btnStyle, background: phase === "success" ? "var(--k-ok)" : undefined }}
        onClick={start}
        aria-disabled={phase !== "idle"}
        aria-live="polite"
      >
        <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
          {/* Bản thuần: vòng tĩnh, không xoay */}
          {phase === "loading" && slow && <span aria-hidden style={ring} />}
          {label[phase]}
        </span>
      </button>
    </Center>
  );
}

function Spinner() {
  const reduce = useReduced();
  return (
    <motion.span
      aria-hidden
      style={ring}
      // Hiện ra sau ~1s chờ: fade vào dur.sm. Reduced motion: vòng tĩnh, chữ "Đang lưu…" vẫn báo trạng thái
      initial={{ opacity: 0 }}
      animate={reduce ? { opacity: 1 } : { opacity: 1, rotate: 360 }}
      // Xoay lặp vô hạn đều → ease.linear là hợp lệ (ngoại lệ duy nhất của linear).
      // dur.xl ở đây là chu kỳ một vòng của chỉ báo đang chờ, không phải transition UI lặp lại mỗi lần bấm
      transition={{ opacity: { duration: dur.sm, ease: ease.standard }, rotate: { repeat: Infinity, duration: dur.xl, ease: ease.linear } }}
    />
  );
}

export function Animated() {
  const { phase, slow, start } = useSaveFlow();
  return (
    <Center>
      {/* aria-disabled thay cho disabled: nút vẫn giữ focus và vẫn được trình đọc màn hình đọc trong lúc gửi */}
      <button className={k.btn} style={btnStyle} onClick={start} aria-disabled={phase !== "idle"} aria-live="polite">
        {/* Nền xanh "thành công" là lớp phủ riêng, chỉ fade opacity — không animate màu nền */}
        <motion.span
          aria-hidden
          style={{ position: "absolute", inset: 0, background: "var(--k-ok)" }}
          initial={false}
          animate={{ opacity: phase === "success" ? 1 : 0 }}
          transition={{ duration: dur.md, ease: ease.standard }}
        />
        {/* mode="wait": nhãn cũ ra hẳn rồi nhãn mới mới vào → không chồng chữ.
            initial={false}: lần mount đầu không chạy animation */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={phase}
            style={{ position: "relative", display: "inline-flex", alignItems: "center", gap: 8 }}
            // Vào từ dưới lên (trạng thái "tiến lên"), ra nhanh hơn vào
            initial={{ opacity: 0, y: distance.sm }}
            animate={{ opacity: 1, y: 0, transition: { duration: dur.sm, ease: ease.enter } }}
            exit={{ opacity: 0, y: -distance.sm, transition: { duration: dur.xs, ease: ease.exit } }}
          >
            {phase === "loading" && slow && <Spinner />}
            {label[phase]}
          </motion.span>
        </AnimatePresence>
      </button>
    </Center>
  );
}
```

Nguồn: [Motion — AnimatePresence (mode wait / popLayout)](https://motion.dev/docs/react-animate-presence) · [NN/g — Response Times: The 3 Important Limits](https://www.nngroup.com/articles/response-times-3-important-limits/) · [Carbon — Loading (inline loading)](https://carbondesignsystem.com/components/loading/usage/)
