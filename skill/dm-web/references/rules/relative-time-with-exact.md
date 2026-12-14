<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# relative-time-with-exact — Thời gian tương đối kèm thời điểm chính xác
Ngôn ngữ & chữ · Nội dung & chữ (content design) · nên

> Mốc vừa xảy ra trong 7 ngày ghi tương đối ("2 giờ trước") bằng <time datetime>, rê chuột hoặc focus thì hiện thời điểm chính xác. Cũ hơn 7 ngày ghi ngày tuyệt đối theo vi-number-date-format. Lịch hẹn trong tương lai (giờ đăng bài) luôn ghi ngày giờ tuyệt đối.

- **Liên quan:** `vi-number-date-format`, `truncate-with-full-text`, `plain-words`, `keyboard-reachable`, `tooltip-delay`


- **Nằm trong quy tắc gộp:** `local-formats`

## Quy tắc
- **Việc đã xảy ra trong 7 ngày** (đăng lúc, sửa lúc, bình luận): ghi tương đối, "25 phút trước", "2 giờ trước", "Hôm qua", "3 ngày trước". Mốc 7 ngày là **tự chọn**, các nguồn không nêu số.
- **Cũ hơn 7 ngày:** ghi ngày tuyệt đối `05/11/2026` theo `vi-number-date-format`.
- **Lịch hẹn trong tương lai** (giờ đăng bài, hạn chót, giờ họp): luôn ghi tuyệt đối `02/12/2026 19:30`, không ghi "sau 2 ngày nữa".
- Mọi mốc nằm trong `<time datetime="2026-11-30T13:05+07:00">`, giá trị máy đọc có múi giờ.
- Mốc tương đối: rê chuột **và** focus bàn phím đều hiện thời điểm chính xác `30/11/2026 13:05`. Phần tử nhận focus được (`tabindex="0"`), ô hiện thời điểm nối bằng `aria-describedby` để trình đọc màn hình đọc kèm.
- Ô hiện thời điểm theo WCAG 1.4.13: rê vào không mất, Esc đóng được. Không dùng `title` thay cho ô này.
- Chữ tương đối do `Intl.RelativeTimeFormat("vi-VN", { numeric: "auto" })` tạo. Code tự chọn đơn vị (phút, giờ, ngày), vì hàm này không tự chọn.
- Trang để mở lâu: chữ tương đối tự cập nhật (mỗi phút), không đứng yên ở "Vừa xong".

## Vì sao
"2 giờ trước" cho biết ngay độ mới, nhưng khi cần đối chiếu (báo cáo, khiếu nại) người dùng phải biết đúng giờ. Ghi "3 tuần trước" bắt người đọc tự trừ ngày, còn lịch hẹn ghi "sau 2 ngày nữa" thì không biết mấy giờ đăng và sai dần nếu trang để mở lâu. MDN cho thấy `<time datetime>` mang giá trị máy đọc được bên cạnh chữ hiển thị. `Intl.RelativeTimeFormat` lo câu chữ tiếng Việt, kể cả "Hôm qua".

## Sai và đúng
**Sai:** Hoạt động của trang Lịch đăng: "2 giờ trước", "Hôm qua", "3 tuần trước", và bài hẹn giờ ghi "sau 2 ngày nữa". Rê chuột hay Tab tới đều không hiện giờ chính xác.
**Đúng:** "2 giờ trước" và "Hôm qua" rê chuột hoặc Tab tới thì hiện "30/11/2026 13:05", "29/11/2026 09:40". Mốc 3 tuần trước ghi thẳng "09/11/2026". Bài hẹn giờ ghi "02/12/2026 19:30".
**Tại sao khác:** Mốc gần vẫn đọc nhanh, mốc cũ không bắt ai tự tính, giờ đăng sắp tới chính xác tới phút. Ai cần giờ cụ thể đều xem được bằng chuột hay bàn phím.

## Ngoại lệ
- Bảng cần sắp xếp hoặc so sánh nhiều mốc (nhật ký thay đổi, đối soát): ghi tuyệt đối cho mọi dòng, có thể thêm tương đối ở dòng phụ.
- Màn hình in, xuất tệp, gửi email: luôn tuyệt đối, vì người đọc mở ra vào lúc khác.
- Mốc trong cùng ngày có thể ghi giờ trần "13:05" thay cho "2 giờ trước" nếu cả trang đều làm vậy.

## Cách kiểm
- Mở danh sách hoạt động: mốc dưới 7 ngày ghi tương đối, mốc cũ hơn ghi `dd/mm/yyyy`.
- Rê chuột vào một mốc tương đối: hiện ngày giờ đầy đủ. Tab tới nó: cũng hiện. Esc: ô đóng.
- Xem bài đã hẹn giờ: ghi `dd/mm/yyyy hh:mm`, không có "sau …", "ngày mai".
- Kiểm tra mã: mỗi mốc là `<time datetime>` có múi giờ.
- Để trang mở 2 phút: "Vừa xong" đổi thành "2 phút trước".

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useEffect, useId, useState, type ReactElement } from "react";
import { k } from "../demo-kit";

/** "Bây giờ" cố định để demo luôn ra cùng chữ. */
const NOW = new Date("2026-11-30T15:05:00+07:00").getTime();
const TZ = "Asia/Ho_Chi_Minh";
const MIN = 60_000, HOUR = 60 * MIN, DAY = 24 * HOUR;
/** Quá 7 ngày thì ghi ngày tuyệt đối. Mốc tự chọn, nguồn không nêu số. */
const RELATIVE_FOR = 7 * DAY;

const ITEMS = [
  { key: "a", text: "Đã đăng \"Mẹo Canva cho giáo viên\" lên Facebook", at: "2026-11-30T13:05:00+07:00" },
  { key: "b", text: "Lan sửa bài \"Lịch khai giảng tháng 12\"", at: "2026-11-29T09:40:00+07:00" },
  { key: "c", text: "Đã đăng \"Tổng kết học kỳ I\" lên Zalo", at: "2026-11-09T10:15:00+07:00" },
  { key: "d", text: "Hẹn đăng \"Ưu đãi Black Friday\" lên TikTok", at: "2026-12-02T19:30:00+07:00", future: true },
];

const rtfAuto = new Intl.RelativeTimeFormat("vi-VN", { numeric: "auto" });
const rtf = new Intl.RelativeTimeFormat("vi-VN");
const dateFmt = new Intl.DateTimeFormat("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric", timeZone: TZ });
const timeFmt = new Intl.DateTimeFormat("vi-VN", { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: TZ });
/** Ngày trước giờ: "02/12/2026 19:30" (định dạng gộp của vi-VN đặt giờ trước nên ghép hai phần). */
const exact = (t: number) => `${dateFmt.format(t)} ${timeFmt.format(t)}`;

/** Số thứ tự ngày lịch theo múi giờ, để "Hôm qua" là đúng ngày hôm qua, không phải "đã qua 24 giờ". */
const dayNo = (t: number) => {
  const p = Object.fromEntries(dateFmt.formatToParts(t).map((x) => [x.type, x.value]));
  return Date.UTC(+p.year, +p.month - 1, +p.day) / DAY;
};

/** Tự chọn đơn vị: Intl.RelativeTimeFormat không tự chọn. Dưới 1 ngày tính phút/giờ, từ đó tính theo ngày lịch. */
function relative(t: number, fmt: Intl.RelativeTimeFormat) {
  const diff = t - NOW, a = Math.abs(diff), sign = Math.sign(diff);
  if (a < HOUR) return fmt.format(sign * Math.max(1, Math.floor(a / MIN)), "minute");
  if (a < DAY) return fmt.format(sign * Math.floor(a / HOUR), "hour");
  const days = dayNo(t) - dayNo(NOW);
  if (Math.abs(days) < 7) return fmt.format(days, "day");
  return fmt.format(Math.trunc(days / 7), "week");
}

const row = { display: "flex", alignItems: "baseline", gap: 10, padding: "8px 12px", borderBottom: "1px solid var(--k-line)", fontSize: 13 } as const;
const when = { marginLeft: "auto", flex: "none", fontSize: 12, color: "var(--k-muted)", fontVariantNumeric: "tabular-nums" } as const;

function List({ Time }: { Time: (p: { item: (typeof ITEMS)[number] }) => ReactElement }) {
  return (
    <div style={{ padding: 12 }}>
      <div className={k.card} style={{ padding: 0 }}>
        <p style={{ margin: 0, padding: "8px 12px", fontSize: 12, fontWeight: 600, color: "var(--k-muted)", borderBottom: "1px solid var(--k-line)" }}>Hoạt động gần đây</p>
        <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {ITEMS.map((it) => (
            <li key={it.key} style={row}><span style={{ minWidth: 0 }}>{it.text}</span><Time item={it} /></li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Sai: mọi mốc đều tương đối, kể cả mốc cũ và lịch hẹn tương lai; không xem được giờ chính xác. */
function WrongTime({ item }: { item: (typeof ITEMS)[number] }) {
  const t = new Date(item.at).getTime();
  return <span data-when={item.key} style={when}>{relative(t, item.future ? rtf : rtfAuto)}</span>;
}
export function Wrong() {
  return <List Time={WrongTime} />;
}

/** Đúng: <time datetime>; gần đây ghi tương đối kèm giờ chính xác khi rê/focus; cũ ghi ngày; tương lai ghi ngày giờ. */
function RightTime({ item }: { item: (typeof ITEMS)[number] }) {
  const id = useId();
  const t = new Date(item.at).getTime();
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const open = (hover || focus) && !dismissed;
  // WCAG 1.4.13: Esc đóng được cả khi đang rê chuột
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setDismissed(true); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  if (item.future) return <time dateTime={item.at} data-when={item.key} style={when}>{exact(t)}</time>;
  if (NOW - t > RELATIVE_FOR) return <time dateTime={item.at} data-when={item.key} style={when}>{dateFmt.format(t)}</time>;

  return (
    <span style={{ ...when, position: "relative" }}
      onMouseEnter={() => { setHover(true); setDismissed(false); }} onMouseLeave={() => setHover(false)}>
      <time dateTime={item.at} data-when={item.key} tabIndex={0} aria-describedby={id}
        onFocus={() => { setFocus(true); setDismissed(false); }} onBlur={() => setFocus(false)}
        style={{ borderBottom: "1px dotted currentColor", cursor: "default", borderRadius: 2 }}>
        {relative(t, rtfAuto)}
      </time>
      {/* Luôn có trong DOM để aria-describedby đọc được; chỉ hiện khi rê chuột hoặc focus.
          padding-top là cầu nối để rê chuột từ mốc xuống ô không đi qua khoảng trống. */}
      <span style={{ display: open ? "block" : "none", position: "absolute", right: 0, top: "100%", paddingTop: 6, zIndex: 3 }}>
        <span id={id} role="tooltip" style={{ display: "block", whiteSpace: "nowrap", background: "var(--k-fg)", color: "#fff", fontSize: 12, padding: "6px 9px", borderRadius: 8, boxShadow: "0 6px 18px rgb(16 24 40 / .25)" }}>
          {exact(t)}
        </span>
      </span>
    </span>
  );
}
export function Right() {
  return <List Time={RightTime} />;
}
```

Nguồn: [MDN — <time>: The (Date) Time element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/time) · [MDN — Intl.RelativeTimeFormat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/RelativeTimeFormat) · [WCAG 2.2 Understanding 1.4.13 Content on Hover or Focus](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html)
