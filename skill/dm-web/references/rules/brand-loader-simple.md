<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# brand-loader-simple — Chỉ báo tải mang thương hiệu: một icon, một chuyển động
Phản hồi & trạng thái · Mẫu giải pháp UX (pattern) · nên

> Chỉ báo tải mang thương hiệu (chờ cả vùng, vd. fallback khi chuyển trang) là MỘT icon nhỏ nét sạch, ưu tiên logo, khoảng 48 px, với MỘT chuyển động lặp và chữ “Đang tải…”. Không tranh minh hoạ, linh vật hay nhiều phần tử cùng chuyển động.

Người dùng: “Đều không ưng làm đơn giản hơn”

- **Liên quan:** `skeleton-matches-layout`, `min-loading-duration`, `response-time-feedback`, `svg-path-draw`, `progress-indicator`, `illustration-plays-once`


- **Nằm trong quy tắc gộp:** `loading-feedback`

## Quy tắc
- Dùng khi chờ cả một vùng mà **chưa biết hình nội dung**: fallback khi chuyển trang (Suspense), màn mở app lần đầu, khu thành viên đang kiểm quyền.
- Biết hình nội dung thì dùng skeleton theo `skeleton-matches-layout`; nút đang gửi theo `response-time-feedback`. Chỉ báo này không thay hai thứ đó.
- Chỉ báo nằm trong vùng đang tải. Thanh đầu trang, điều hướng đã có vẫn hiện và dùng được; không phủ lớp mờ lên cả trang.
- Hình: **một** icon nét sạch, ưu tiên logo hoặc một nét của logo, khoảng **48 px**, một màu (màu thương hiệu hoặc màu chữ).
- Chuyển động: **một** chuyển động lặp đều trên icon đó, vd. nét logo tự vẽ rồi lặp, hoặc xoay. Mỗi vòng khoảng 1–1,5 giây.
- Logo tự vẽ: dùng kỹ thuật của hiệu ứng `svg-path-draw` (`pathLength` 0 → 1, path dạng nét, đầu nét tròn). Hiệu ứng đó viết cho hình chạy một lần; ở đây nó lặp vì là chỉ báo chờ.
- Luôn kèm chữ "Đang tải…" ngay dưới icon. Vùng có `aria-busy="true"`, chữ nằm trong `role="status"`, icon `aria-hidden`.
- Không tranh minh hoạ, linh vật, cảnh nhiều chi tiết; không ghép nhiều phần tử cùng chuyển động (nảy, bay, quay lần lượt).
- Hiện và tắt theo mốc của `min-loading-duration`: chỉ hiện sau 300 ms, đã hiện thì giữ ít nhất 300 ms.
- Giảm chuyển động: không lặp, icon đứng yên đủ nét, chữ "Đang tải…" giữ nguyên.

## Vì sao
Chỉ báo tải chỉ cần nói một điều là máy đang làm; mỗi chi tiết hay phần tử chuyển động thêm vào là thứ mắt phải nhìn mà không nói thêm gì. Người dùng đã chê lần lượt tranh linh vật vỗ cánh và ba bản nhiều chi tiết hơn, rồi chọn bản đơn giản nhất: logo 48 px với một nét tự vẽ, kèm chữ. Logo một màu, một chuyển động hợp với mọi trang, và vẫn đọc được khi chỉ hiện trong nửa giây.

## Sai và đúng
**Sai:** Vùng "Lớp của tôi" đang tải: thanh đầu trang vẫn ở trên, giữa vùng là ba hình nhỏ khác màu (lục giác, giọt, tròn) nảy lên xuống lần lượt, dưới là "Đang tải…".
**Đúng:** Cùng vùng, cùng chữ "Đang tải…". Giữa vùng là một logo hình chữ C cỡ 48 px, một màu, nét tự vẽ rồi lặp. Bật giảm chuyển động thì logo đứng yên đủ nét.
**Tại sao khác:** Mắt chỉ có một thứ để nhìn và nó là logo của sản phẩm. Không phần nào tranh nhau chuyển động, nên chờ lâu cũng không thấy rối.

## Ngoại lệ
- Màn chào lần đầu của app tiêu dùng có minh hoạ thương hiệu: minh hoạ chạy một lần theo `illustration-plays-once`, không lặp, và không dùng làm chỉ báo tải.
- Sản phẩm chưa có logo dạng nét: dùng một vòng tròn xoay một màu.
- Chờ có tiến độ đo được, hoặc từ 10 giây: thanh phần trăm theo `response-time-feedback`.

## Cách kiểm
- Bật giả lập mạng chậm, chuyển sang một trang chưa biết hình nội dung: thấy đúng một icon khoảng 48 px, một chuyển động, chữ "Đang tải…".
- Đếm phần tử đang chuyển động trong chỉ báo: một.
- Thanh đầu trang và điều hướng vẫn bấm được trong lúc chờ.
- Trang biết trước hình nội dung (danh sách, bảng, thẻ): dùng skeleton, không dùng chỉ báo này.
- Bật giảm chuyển động: icon đứng yên, chữ vẫn hiện.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import type { ReactNode } from "react";
import { motion } from "motion/react";
import { distance, dur, ease, staggerStep } from "../tokens";
import { k, useReduced } from "../demo-kit";

/**
 * Vùng nội dung của khu thành viên đang chờ tải trang (fallback khi chuyển trang). Thanh đầu trang vẫn ở nguyên.
 * Hai bản cùng chữ "Đang tải…" và cùng chỗ; chỉ khác hình chờ: nhiều hình nảy lần lượt (Sai) hay một logo tự vẽ nét (Đúng).
 */

/** Một vòng vẽ logo: nét chạy hết rồi mờ đi, lặp lại. Chỉ báo chờ lặp đều, không phải transition UI nên dài hơn dur.xl là chủ ý. */
const DRAW_CYCLE = dur.xl * 2;
/** Nhịp nảy của bản Sai */
const BOUNCE = dur.xl;

function Frame({ children }: { children: ReactNode }) {
  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 14px", background: "var(--k-bg)", borderBottom: "1px solid var(--k-line)" }}>
        <strong style={{ fontSize: 14 }}>Khu thành viên</strong>
        <span className={k.muted} style={{ margin: 0, marginLeft: "auto" }}>Lớp của tôi</span>
      </div>
      <section aria-label="Lớp của tôi" aria-busy="true" style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12 }}>
        {children}
        <p role="status" style={{ margin: 0, fontSize: 13, color: "var(--k-muted)" }}>Đang tải…</p>
      </section>
    </div>
  );
}

/** Sai: ba hình khác màu (lục giác, giọt, tròn) nảy lên xuống lần lượt. */
const PIECES = [
  { color: "var(--k-accent)", d: "M10 1 L18 5.5 L18 14.5 L10 19 L2 14.5 L2 5.5 Z" },
  { color: "var(--k-warn)", d: "M10 1 C10 1 17 9 17 13 A7 7 0 0 1 3 13 C3 9 10 1 10 1 Z" },
  { color: "var(--k-ok)", d: "M10 2 A8 8 0 1 1 9.99 2 Z" },
];

export function Wrong() {
  const reduce = useReduced();
  return (
    <Frame>
      <div aria-hidden="true" style={{ display: "flex", gap: 10, height: 48, alignItems: "flex-end" }}>
        {PIECES.map((p, i) => (
          <motion.svg key={i} viewBox="0 0 20 20" width={20} height={20}
            animate={reduce ? undefined : { y: [0, -distance.md, 0], rotate: [0, i % 2 ? -12 : 12, 0] }}
            transition={reduce ? undefined : { duration: BOUNCE, ease: ease.standard, delay: i * staggerStep.loose, repeat: Infinity }}>
            <path d={p.d} fill={p.color} />
          </motion.svg>
        ))}
      </div>
    </Frame>
  );
}

/** Đúng: một logo 48 px, nét chữ C tự vẽ rồi lặp. Reduced motion: logo đứng yên, đủ nét. */
export function Right() {
  const reduce = useReduced();
  // Logo mẫu: vòng chữ C hở bên phải. Dự án thật dùng đúng nét logo của mình (dạng stroke, không phải outline).
  const arc = "M33.9 14.1 A13 13 0 1 0 33.9 33.9";
  return (
    <Frame>
      <svg viewBox="0 0 48 48" width={48} height={48} aria-hidden="true">
        <path d={arc} fill="none" stroke="var(--k-line)" strokeWidth={4} strokeLinecap="round" />
        {reduce ? (
          <path d={arc} fill="none" stroke="var(--k-accent)" strokeWidth={4} strokeLinecap="round" />
        ) : (
          <motion.path d={arc} fill="none" stroke="var(--k-accent)" strokeWidth={4} strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 1 }}
            animate={{ pathLength: [0, 1, 1], opacity: [1, 1, 0] }}
            transition={{ duration: DRAW_CYCLE, times: [0, 0.75, 1], ease: ease.standard, repeat: Infinity }} />
        )}
      </svg>
    </Frame>
  );
}
```
