# Schema một mục trong thư viện

Thư viện có hai loại mục, cùng một bộ trường chung:
- **Quy tắc UI** (`rule`): usage guidelines + UX patterns của design system.
- **Hiệu ứng** (`effect`): chuyển động UI.

Mỗi mục gồm **2 file cùng `id`**. Gallery chạy CHÍNH file demo, skill copy CHÍNH file đó, nên cái bạn duyệt = cái skill sinh ra.

| Loại | Nội dung | Demo |
|---|---|---|
| Quy tắc | `catalog/web/rules/<id>.md` | `catalog/web/rule-demos/<id>.tsx`: `Wrong` / `Right` (bỏ qua khi `demo: false`) |
| Hiệu ứng | `catalog/web/effects/<id>.md` | `catalog/web/demos/<id>.tsx`: `Plain` / `Animated` |

Giá trị hợp lệ của mọi trường liệt kê ở `catalog/web/taxonomy.yaml`; `npm run validate` kiểm tất cả.

## Trường chung

```yaml
id: red-means-danger            # kebab-case, trùng tên file, không trùng giữa hai catalog
name_vi: Đỏ chỉ cho lỗi, nguy hiểm, xoá
status: draft                   # taxonomy › status: draft | approved | rejected | changes
review_note: ""                 # ghi chú khi duyệt (gallery ghi vào)
related: [attention-is-warm]    # id quy tắc HOẶC hiệu ứng liên quan, cả hai chiều (tuỳ chọn)
sources:                        # nguồn ngoài có URL https
  - { title: "...", url: "https://..." }
components: [button, badge]     # taxonomy › components
interaction: static             # cách xem demo: taxonomy › interactions (mỗi giá trị ghi loại nào được dùng)
autoplay:                       # kịch bản tự chạy demo (tuỳ chọn; không dùng với static)
  - [click, "[role=combobox]"]
  - [wait, 1100]
```

**`status`:** `changes` nghĩa là có góp ý mở trong `catalog/web/feedback.json` (quy trình: `catalog/FEEDBACK.md`). Điều kiện vào skill ghi ở comment của `taxonomy.yaml › status`.

**`autoplay`:** mỗi bước `[verb, target, ...]`. Target là CSS selector, `text=Nhãn` (phần tử bấm được có chữ, aria-label hoặc title chứa nhãn), `drag` (phần tử kéo được của Motion) hoặc `stage` (giữa khung).

| Verb | Tham số |
|---|---|
| `click` | target, giữ bao lâu ms (tuỳ chọn) |
| `hover` / `leave` | target |
| `move` | target, đường đi `[[x, y], …]` theo tỉ lệ khung target (0..1, có thể vượt ra ngoài) |
| `focus` / `blur` | target |
| `type` | target, chữ |
| `drag` | target, dx, dy (px) |
| `scroll` | target, `end` \| `start`, ms |
| `wait` | ms |

Kịch bản chạy đồng thời trên cả hai bản demo; bản thiếu target thì bỏ qua bước đó. Nên dài 3–6 giây, kết thúc gần trạng thái ban đầu (demo được dựng lại sau mỗi vòng). Hiệu ứng hiện để kịch bản ở `gallery/autoplay.ts › SCRIPTS` (key = id hiệu ứng; validate cảnh báo key lạ); `autoplay` trong frontmatter thắng kịch bản đó.

**Khung demo** (`gallery/kit.css`): rộng 360px; cao 220px cho hiệu ứng, 260px cho quy tắc. Dùng class `k.*` của `catalog/web/demos/_kit.tsx`. Cần cuộn thì tự tạo container cuộn (`ref`) và truyền `container`/`root`.

**Demo chung:** chỉ import `react`, `motion/react`, `../tokens` và kit (`./_kit` cho hiệu ứng, `../demos/_kit` cho quy tắc). Thời lượng/easing lấy từ `tokens.ts`, không số magic. Hai bản dùng cùng markup/nội dung, chỉ khác đúng điểm cần so sánh. Phải qua `npm run lint:motion`.

## Quy tắc (`catalog/web/rules`)

```yaml
rule: "Đỏ chỉ dùng cho lỗi, cảnh báo nguy hiểm và nút xoá. Không dùng đỏ làm màu nhấn, mục đang chọn hay trạng thái chờ."  # ≤260 ký tự, một dòng trong RULES.md
group: color                    # taxonomy › rule_groups
kind: guideline                 # taxonomy › rule_kinds
strength: must                  # must | should
origin: user                    # user = người dùng đặt ra | proposed = đề xuất (cần ≥1 nguồn)
quote: "nhìn sợ quá"            # lời gốc của người dùng (tuỳ chọn, nên có khi origin: user)
demo: true                      # false CHỈ cho kind: process; quy tắc giao diện thiếu demo là lỗi validate
scope: fixed                    # tuỳ chọn. fixed = trợ năng, DESIGN.md không ghi đè được (chỉ cho strength: must); mặc định project
verified_at: 2026-12-01         # tuỳ chọn, nên có với origin: proposed: ngày mở lại nguồn để kiểm; validate nhắc khi quá 12 tháng
```

`components` có thể `[]` cho quy tắc quy trình.

**Vào skill:** `origin: user` vào ngay cả khi còn `draft` hay `changes` (người dùng đã quyết quy tắc; phần cần duyệt là câu chữ và demo). `origin: proposed` chỉ vào khi `approved`. `rejected` không bao giờ vào.

**Quy tắc gộp:** nhiều quy tắc luôn dùng cùng lúc thì gộp thành một, để thư viện và RULES.md chỉ còn một dòng. File của nó chỉ có `id`, `name_vi`, `rule`, `short`, `group`, `kind`, `status`, `review_note`, cộng:

```yaml
parts: [submit-after-required, busy-submit]   # ≥2 quy tắc bên trong; mỗi quy tắc chỉ nằm trong một quy tắc gộp
motion: [list-add-remove]                     # tuỳ chọn: hiệu ứng luôn đi kèm
```

Thân chỉ viết "Vì sao" và "Sai và đúng"; mức, nguồn, Quy tắc, Ngoại lệ, Cách kiểm lấy từ các phần. Hình Sai / Đúng của cả nhóm ở `catalog/<dir>/pictures/<id>.html`. Quy tắc bên trong giữ nguyên file, id, demo và luật lint; duyệt quy tắc gộp là duyệt cả nhóm.

Thân Markdown: đủ 5 mục, đúng tiêu đề, đúng thứ tự.

```md
## Quy tắc
## Vì sao
## Sai và đúng
**Sai:** ...
**Đúng:** ...
**Tại sao khác:** ...
## Ngoại lệ
## Cách kiểm
```

Trang duyệt tách thân bài thành từng phần (`gallery/ruleSections.ts`), nên validate kiểm:
- **Câu đầu của "Vì sao"** là lý do chính, đứng một mình được (≤ 220 ký tự). Người duyệt có thể chỉ đọc câu này.
- **"Sai và đúng"**: đúng 3 đoạn, bắt đầu dòng bằng `**Sai:**`, `**Đúng:**`, `**Tại sao khác:**`, theo thứ tự. Sai/Đúng mô tả đúng cái thấy trong demo tương ứng.
- "Quy tắc", "Ngoại lệ", "Cách kiểm": gạch đầu dòng, mỗi dòng một ý. "Cách kiểm" hiện thành checklist, nên viết thành bước làm theo được.

Demo: `export function Wrong()` (cùng nội dung, chỉ sai đúng điểm quy tắc nói tới) và `export function Right()` (snippet skill dùng).

**Viết câu quy tắc theo ý định, không theo ví dụ.** Câu `rule` nói điều phải giữ ở **mọi nơi** nó đúng; một loại trang, một nút cụ thể chỉ đứng sau "vd." hoặc nằm ở Sai/Đúng. Sai: "Form nhập liệu không nằm inline trên trang phân tích" (Claude rà trang danh sách sẽ coi là ngoài phạm vi). Đúng: "Form tạo mới hay nhập liệu mở trong dialog, drawer hoặc trang riêng; không bung tại chỗ trên trang (vd. trang phân tích, banner)". Chỉ thu hẹp khi quy tắc thật sự chỉ đúng ở đó (như `analytics-order`), và khi đó ghi rõ ở "Ngoại lệ" vì sao nơi khác không áp dụng.

**Định danh trong demo và ví dụ viết tiếng Anh** (`name="title"`, `#update-metrics`, `/campaigns`), tiếng Việt có dấu chỉ cho chữ hiển thị. Không dùng tiếng Việt bỏ dấu (`tieu-de`, `kenh`, `#chien-dich`): skill dạy theo demo, dự án sẽ chép theo. `validate` báo lỗi khi gặp.

## Sản phẩm khác web (`catalog/<dir>/`, vd. `catalog/video/`)

Sản phẩm `live` trong `catalog/products.yaml` (live = đã có thư viện, kể cả khi mọi mục còn `draft`) có thư mục riêng:

| File | Nội dung |
|---|---|
| `catalog/<dir>/taxonomy.yaml` | từ vựng riêng: `status`, `interactions`, `components`, `rule_groups`, `chapters` (mỗi nhóm đúng một chương), `rule_kinds`, `strength`, `origin` |
| `catalog/<dir>/rules/<id>.md` | quy tắc, cùng frontmatter và 5 mục thân như quy tắc web |
| `catalog/<dir>/feedback.json` | góp ý "Cần sửa" của sản phẩm đó (`{ "items": [] }`) |

- `id` không trùng với quy tắc hay hiệu ứng của web; `related` chỉ trỏ tới quy tắc cùng sản phẩm.
- `products.yaml › <sản phẩm> › rule_demos: false`: sản phẩm chưa có khung demo; mọi quy tắc khai `demo: false` và được duyệt bằng câu chữ cùng ví dụ Sai/Đúng (viết bằng chữ, mô tả đúng thứ người xem thấy).
- Video: `components` là kiểu cảnh của engine video-master (`title`, `text`, `bullets`, `image`, `quote`, `outro`, `chapter`, `clip`, `screen`) cộng `narration`, `captions`. Ví dụ và định danh viết tiếng Anh như web.
- Skill sinh ở `skill/<skill>/references/RULES.md` + `rules/`; `SKILL.md` viết tay.
- Gallery: thẻ sản phẩm ở trang chủ mở `?p=<key>`; Thư viện và Góp ý đọc dữ liệu của sản phẩm đó. Tab Skill và Tham khảo chỉ có ở web (phần chuyển động). `products.yaml › task` là chữ "Dòng skill đọc mỗi lần <task>".

## Hiệu ứng (`catalog/web/effects`)

```yaml
name: Press scale               # tên tiếng Anh (thuật ngữ)
category: feedback              # taxonomy › categories
purpose: [feedback]             # ≥1, taxonomy › purposes
platforms: [web-desktop, web-mobile, ios, android]
intensity: subtle               # subtle | moderate | expressive
cost: low                       # low | medium | high
a11y_risk: low                  # low | medium | high
systems:                        # BẮT BUỘC đủ 4 hệ thống
  saas:      { fit: recommended, note: "..." }   # recommended | restrained | avoid
  marketing: { fit: recommended, note: "..." }
  ecommerce: { fit: recommended, note: "..." }
  fintech:   { fit: restrained,  note: "..." }
params:                         # thông số, tham chiếu tokens.ts khi có thể
  duration: "dur.xs (100ms)"
  easing: "spring.snappy"
  other: "scale 0.97"
reduced_motion: "Giữ đổi màu, bỏ scale"   # fallback khi prefers-reduced-motion
```

`components` ≥1; `sources` ≥1.

**Vào skill:** `approved`; `changes` vẫn được liệt kê kèm ⚠ trích góp ý mở. `draft` chỉ vào bản xem trước (`npm run skill:drafts`).

Thân Markdown: đủ 6 mục, đúng tiêu đề, đúng thứ tự.

```md
## Là gì
## So với bản thuần
**Bản thuần:** ...  (không hiệu ứng / đổi tức thì / animation thô kiểu linear)
**Có hiệu ứng:** ...
**Tại sao khác:** ...  (cơ chế nhận thức: định hướng, nhân quả, liên tục, cảm nhận tốc độ...)
**Khi bản thuần tốt hơn:** ...
## Khi dùng / khi tránh
## Thông số
## Lỗi thường gặp
## Ghi chú nền tảng
```

Demo: `export function Plain()` (CÙNG giao diện, KHÔNG chuyển động) và `export function Animated()` (snippet skill dùng).
