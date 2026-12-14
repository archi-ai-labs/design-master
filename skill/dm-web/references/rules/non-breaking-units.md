<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# non-breaking-units — Không ngắt dòng giữa số và đơn vị, giữa các phím tắt
Ngôn ngữ & chữ · Nội dung & chữ (content design) · nên

> Số và đơn vị đi liền một dòng ("500 MB", "10 phút", "3 bài"), các phím trong một tổ hợp phím tắt cũng vậy ("Ctrl K"). Dùng khoảng trắng không ngắt dòng (&nbsp;, U+00A0) hoặc bọc cụm đó bằng white-space: nowrap.

- **Liên quan:** `vi-number-date-format`, `readable-line-length`, `reflow-320`, `tooltip-delay-group`, `sentence-case`


- **Nằm trong quy tắc gộp:** `local-formats`

## Quy tắc
- Giữa số và đơn vị dùng khoảng trắng không ngắt dòng: `500&nbsp;MB`, `10&nbsp;phút`, `1.280&nbsp;px`, `3&nbsp;bài`. Trong chuỗi JS: `" "`.
- Tổ hợp phím tắt không bị tách: `Ctrl&nbsp;K`, `⌘&nbsp;Enter`. Nếu mỗi phím là một `<kbd>`, bọc cả tổ hợp trong một phần tử `white-space: nowrap`.
- Tiền tệ theo `vi-number-date-format` ("2.450.000 ₫", ₫ sau số, cách bằng khoảng trắng không ngắt); quy tắc này áp cho mọi đơn vị còn lại.
- Hàm định dạng số và đơn vị trả về chuỗi đã có ` `, để không ai phải nhớ chèn tay ở từng chỗ.
- Không dùng `white-space: nowrap` cho cả câu dài: chỉ bọc đúng cụm số và đơn vị, để câu vẫn xuống dòng được ở chỗ khác (`reflow-320`).

## Vì sao
"500" cuối dòng và "MB" đầu dòng sau làm người đọc khựng lại và dễ đọc nhầm giới hạn, nhất là trong cột hẹp hay trên điện thoại. Unicode UAX #14 xếp khoảng trắng không ngắt (U+00A0) vào nhóm cấm ngắt dòng ở cả hai bên, nên trình duyệt luôn giữ hai phần đi cùng nhau. Vercel yêu cầu đúng điều này cho đơn vị đo và phím tắt.

## Sai và đúng
**Sai:** Hai thẻ hẹp: "Tải video lên" ghi "Video tối đa 500 MB, dài tối đa 10 phút." và "Tìm nhanh" ghi "Tìm nhanh bằng Ctrl K ở mọi trang." Dòng đầu kết thúc bằng "500" và "Ctrl"; "MB" và "K" rơi xuống dòng sau.
**Đúng:** Cùng hai thẻ, cùng bề rộng. "500 MB" và "Ctrl K" luôn nằm trọn trên một dòng: cả cụm xuống dòng cùng nhau.
**Tại sao khác:** Người đọc thấy con số đi kèm đơn vị của nó trong một lần nhìn. Câu vẫn xuống dòng bình thường, chỉ không xuống dòng ở giữa cụm.

## Ngoại lệ
- Phần trăm và độ viết liền số, không có khoảng trắng ("30%", "25°C"), nên không cần.
- Ô bảng, nhãn ngắn đã `nowrap` sẵn: không cần thêm.

## Cách kiểm
- Tìm trong chuỗi giao diện các mẫu số + khoảng trắng + đơn vị (MB, GB, phút, giờ, px, bài, người): khoảng trắng là U+00A0.
- Tìm các phím tắt hiển thị (Ctrl, ⌘, Shift, Alt): tổ hợp không thể bị ngắt dòng.
- Thu hẹp cửa sổ dần tới 320 px: không dòng nào bắt đầu bằng một đơn vị hay phím đứng lẻ.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { k } from "../demo-kit";

const NB = " ";
const kbd = { fontFamily: "ui-monospace, monospace", fontSize: 12, padding: "0 4px", border: "1px solid var(--k-line)", borderRadius: 4, background: "var(--k-soft)" } as const;

/**
 * Thẻ hẹp có bề rộng vừa khít phần chữ tới hết con số (hoặc phím đầu), đo trên chính trình duyệt.
 * Nhờ vậy cả hai bản cùng bề rộng, và bản Sai chắc chắn đẩy đơn vị/phím sau xuống dòng.
 */
function NarrowCard({ title, measure, children }: { title: string; measure: ReactNode; children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [width, setWidth] = useState<number>();
  // offsetWidth: bề rộng bố cục, không bị transform của khung xem thu phóng
  useLayoutEffect(() => { if (ref.current) setWidth(ref.current.offsetWidth + 1); }, []);
  return (
    <div className={k.card} style={{ position: "relative", padding: "10px 12px", alignSelf: "start" }}>
      <span ref={ref} aria-hidden="true" style={{ position: "absolute", visibility: "hidden", whiteSpace: "nowrap", fontSize: 14 }}>{measure}</span>
      <p style={{ margin: "0 0 4px", fontSize: 13, fontWeight: 700 }}>{title}</p>
      <p style={{ margin: 0, fontSize: 14, lineHeight: 1.5, width }}>{children}</p>
    </div>
  );
}

function Cards({ keepTogether }: { keepTogether: boolean }) {
  const sp = keepTogether ? NB : " ";
  return (
    <div style={{ padding: 16, display: "flex", gap: 10, alignItems: "flex-start" }}>
      <NarrowCard title="Tải video lên" measure="Video tối đa 500">
        Video tối đa 500{sp}MB, dài tối đa 10{sp}phút.
      </NarrowCard>
      <NarrowCard title="Tìm nhanh" measure={<>Tìm nhanh bằng <kbd style={kbd}>Ctrl</kbd></>}>
        Tìm nhanh bằng{" "}
        {keepTogether ? (
          <span style={{ whiteSpace: "nowrap" }}><kbd style={kbd}>Ctrl</kbd>{NB}<kbd style={kbd}>K</kbd></span>
        ) : (
          <><kbd style={kbd}>Ctrl</kbd> <kbd style={kbd}>K</kbd></>
        )}{" "}
        ở mọi trang.
      </NarrowCard>
    </div>
  );
}

/** Sai: khoảng trắng thường — "500" / "MB" và "Ctrl" / "K" bị tách hai dòng. */
export function Wrong() {
  return <Cards keepTogether={false} />;
}

/** Đúng: &nbsp; giữa số và đơn vị, tổ hợp phím bọc nowrap — cụm luôn đi cùng nhau. */
export function Right() {
  return <Cards keepTogether />;
}
```

Nguồn: [Vercel Web Interface Guidelines (commit 434b7f9)](https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/AGENTS.md) · [Unicode UAX #14 — Line Breaking Algorithm (class GL: NO-BREAK SPACE)](https://www.unicode.org/reports/tr14/)
