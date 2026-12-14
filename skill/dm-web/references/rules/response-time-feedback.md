<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# response-time-feedback — Phản hồi theo thời gian chờ (0,1 giây / 1 giây / 10 giây)
Phản hồi & trạng thái · Hướng dẫn sử dụng (usage guideline) · nên

> Mọi thao tác có phản hồi ngay tại chỗ bấm. Chờ quá 1 giây thì báo đang làm (vòng xoay, chữ "Đang …"). Chờ từ 10 giây trở lên thì hiện thanh phần trăm và nút Huỷ.

- **Liên quan:** `skeleton-matches-layout`, `success-fades-error-stays`, `progress-indicator`, `button-state-morph`, `optimistic-update`, `skeleton-shimmer`


- **Nằm trong quy tắc gộp:** `loading-feedback`

## Quy tắc
Chọn phản hồi theo thời gian chờ (mốc của NN/g):
- **Dưới 0,1 giây:** hiện kết quả là đủ.
- **Dưới 1 giây:** nút đổi trạng thái ngay khi bấm; không hiện vòng xoay (hiện rồi tắt ngay chỉ gây nháy).
- **Quá 1 giây:** báo máy đang làm, tại chỗ bấm: chữ "Đang xuất…", nút khoá để không bấm hai lần.
- **Khoảng 2–10 giây:** thêm vòng xoay lặp nhỏ trong nút.
- **Từ 10 giây:** thanh phần trăm (hoặc tiến độ từng mục) + nút Huỷ; người dùng được làm việc khác trong lúc chờ.

- Phản hồi đặt **tại chỗ bấm** (trong nút, trên dòng), không phải vòng xoay giữa trang.
- Trạng thái đang làm có `aria-busy="true"` trên nút hoặc vùng, và một dòng `role="status"` ("Đang xuất báo cáo") cho trình đọc màn hình.
- Xong thì báo kết quả theo `success-fades-error-stays`.
- Tải nội dung trang hoặc một phần trang: theo `skeleton-matches-layout`.

## Vì sao
Không thấy gì thay đổi sau khi bấm, người dùng nghĩ máy chưa nhận lệnh và bấm lại hoặc bỏ đi. NN/g đặt ba mốc: 0,1 giây là cảm giác tức thì, 1 giây là giới hạn để mạch suy nghĩ không đứt, 10 giây là giới hạn giữ được sự chú ý. Qua mỗi mốc cần một mức phản hồi cao hơn: báo đang làm khi quá 1 giây, vòng xoay cho 2–10 giây, thanh phần trăm từ 10 giây.

## Sai và đúng
**Sai:** Bấm "Xuất PDF" và "Tải video lên": không có gì thay đổi. Vài giây sau mới đột ngột hiện "✓ Đã xong". Trong lúc chờ không biết máy có đang làm không.
**Đúng:** Bấm "Xuất PDF": nút đổi ngay thành vòng xoay + "Đang xuất…" và khoá lại. Bấm "Tải video lên": thanh phần trăm chạy dần kèm nút "Huỷ" (việc này ngoài đời mất hơn 10 giây).
**Tại sao khác:** Người dùng thấy máy đã nhận lệnh ngay lúc bấm, biết việc ngắn hay dài, và với việc dài thì biết còn bao lâu và có thể dừng.

## Ngoại lệ
- Thao tác cập nhật lạc quan (đánh dấu xong, thích): hiện kết quả ngay, chỉ báo khi lỗi. Xem hiệu ứng `optimistic-update`.
- Việc chạy nền rất lâu (xuất dữ liệu cả năm): cho người dùng rời trang và báo khi xong, thay vì giữ họ nhìn thanh tiến độ.

## Cách kiểm
- Bật giả lập mạng chậm (DevTools → Slow 3G), bấm từng nút: nút đổi trạng thái ngay lúc bấm.
- Việc mất 1–10 giây: thấy chữ "Đang …" (và vòng xoay nếu từ 2 giây) tại chỗ bấm; bấm lại không gửi lần hai.
- Việc từ 10 giây: thấy phần trăm tăng dần và nút Huỷ dùng được.
- Việc dưới 1 giây: không có vòng xoay nháy lên rồi tắt.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useEffect, useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { dur, ease } from "../tokens";
import { k, useReduced } from "../demo-kit";

const EXPORT_MS = 2000; // việc 1–10 giây
const UPLOAD_MS = 3800; // việc thật > 10 giây, rút ngắn cho demo
type Job = "idle" | "busy" | "done";

/** Chạy một việc giả: trả trạng thái + tiến độ 0..1; dọn timer khi demo dựng lại. */
function useJob(ms: number) {
  const [state, setState] = useState<Job>("idle");
  const [p, setP] = useState(0);
  useEffect(() => {
    if (state !== "busy") return;
    const t0 = Date.now();
    const iv = setInterval(() => setP(Math.min(1, (Date.now() - t0) / ms)), 100);
    const to = setTimeout(() => { setState("done"); setP(1); }, ms);
    return () => { clearInterval(iv); clearTimeout(to); };
  }, [state, ms]);
  return { state, p, start: () => state === "idle" && setState("busy"), cancel: () => { setState("idle"); setP(0); } };
}

const row = { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, minHeight: 36 } as const;
const btn = { background: "var(--k-fg)", padding: "7px 12px", fontSize: 13, display: "inline-flex", alignItems: "center", gap: 6 } as const;
const done = <span role="status" style={{ color: "var(--k-ok)", fontSize: 13, fontWeight: 600 }}><span aria-hidden="true">✓ </span>Đã xong</span>;

function Spinner() {
  const reduce = useReduced();
  return (
    <motion.span aria-hidden="true" style={{ width: 12, height: 12, borderRadius: "50%", border: "2px solid rgb(255 255 255 / .35)", borderTopColor: "#fff", display: "inline-block" }}
      animate={reduce ? undefined : { rotate: 360 }} transition={{ repeat: Infinity, duration: dur.xl, ease: ease.linear }} />
  );
}

function Card({ children }: { children: ReactNode }) {
  return (
    <div style={{ padding: 16, display: "grid", alignContent: "start" }}>
      <section className={k.card} aria-label="Báo cáo tháng 11" style={{ display: "grid", gap: 10 }}>
        <strong style={{ fontSize: 14 }}>Báo cáo tháng 11</strong>
        {children}
      </section>
    </div>
  );
}

/** Sai: bấm xong không có gì đổi cho tới khi việc xong. */
export function Wrong() {
  const pdf = useJob(EXPORT_MS);
  const vid = useJob(UPLOAD_MS);
  return (
    <Card>
      <div style={row}>
        <span>Bản PDF gửi đối tác</span>
        {pdf.state === "done" ? done : <button type="button" className={k.btn} style={btn} onClick={pdf.start}>Xuất PDF</button>}
      </div>
      <div style={row}>
        <span>Video tổng kết lớp</span>
        {vid.state === "done" ? done : <button type="button" className={k.btn} style={btn} onClick={vid.start}>Tải video lên</button>}
      </div>
    </Card>
  );
}

/** Đúng: 1–10 giây → vòng xoay + "Đang xuất…" trong nút, khoá nút; ≥10 giây → thanh phần trăm + Huỷ. */
export function Right() {
  const pdf = useJob(EXPORT_MS);
  const vid = useJob(UPLOAD_MS);
  const pct = Math.round(vid.p * 100);
  return (
    <Card>
      <div style={row}>
        <span>Bản PDF gửi đối tác</span>
        {pdf.state === "done" ? done : (
          <button type="button" className={k.btn} style={{ ...btn, opacity: pdf.state === "busy" ? 0.85 : 1 }} onClick={pdf.start}
            disabled={pdf.state === "busy"} aria-busy={pdf.state === "busy"}>
            {pdf.state === "busy" ? <><Spinner /> Đang xuất…</> : "Xuất PDF"}
          </button>
        )}
      </div>
      <div style={{ ...row, flexWrap: "wrap" }}>
        <span>Video tổng kết lớp</span>
        {vid.state === "done" ? done : vid.state === "idle" ? (
          <button type="button" className={k.btn} style={btn} onClick={vid.start}>Tải video lên</button>
        ) : (
          <span style={{ display: "flex", alignItems: "center", gap: 8, flex: 1, minWidth: 180 }}>
            <span role="progressbar" aria-label="Đang tải video lên" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}
              style={{ flex: 1, height: 6, borderRadius: 3, background: "var(--k-soft)", overflow: "hidden" }}>
              <span style={{ display: "block", height: "100%", background: "var(--k-fg)", transformOrigin: "left", transform: `scaleX(${vid.p})` }} />
            </span>
            <span style={{ fontSize: 12, fontVariantNumeric: "tabular-nums", width: 32, textAlign: "right" }}>{pct}%</span>
            <button type="button" className={k.btnGhost} style={{ padding: "5px 10px", fontSize: 13 }} onClick={vid.cancel}>Huỷ</button>
          </span>
        )}
      </div>
    </Card>
  );
}
```

Nguồn: [NN/g — Response Times: The 3 Important Limits](https://www.nngroup.com/articles/response-times-3-important-limits/) · [NN/g — Progress Indicators Make a Slow System Less Insufferable](https://www.nngroup.com/articles/progress-indicators/)
