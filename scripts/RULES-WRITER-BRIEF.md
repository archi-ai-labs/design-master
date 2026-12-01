# Brief cho agent viết quy tắc UI

Bạn viết một nhóm quy tắc UI cho thư viện design-master: `/Users/apple/Projects/archi-ai-labs/design-master`.

## Đọc trước (bắt buộc)
1. `catalog/SCHEMA.md` (phần chung + phần Quy tắc): schema frontmatter, 5 mục thân, quy ước demo, kịch bản autoplay.
2. Ba quy tắc mẫu. Bắt chước chất lượng và giọng văn của chúng:
   - `catalog/web/rules/red-means-danger.md` + `catalog/web/rule-demos/red-means-danger.tsx` (tĩnh)
   - `catalog/web/rules/custom-dropdown.md` + `.tsx` (tương tác, có autoplay)
   - `catalog/web/rules/confirm-delete-and-edit.md` + `.tsx` (tương tác, có autoplay)
3. `.backup/skill-legacy/ui-rules/SKILL.md`: **nguồn nội dung**. Đây là quy tắc chính người dùng đặt ra. Giữ đúng ý, không thêm, không làm mềm. Đoạn nào là lời người dùng trích nguyên văn (trong ngoặc kép) thì đưa vào `quote`.
4. `/Users/apple/Projects/archi-ai-labs/marketing-agents/DESIGN.md`: ví dụ thực tế quy tắc được áp dụng. Chỉ đọc, không sửa.
5. `catalog/web/demos/_kit.tsx` và `gallery/kit.css`: class `k.*` và biến màu dùng được (`--k-fg`, `--k-muted`, `--k-line`, `--k-soft`, `--k-accent`, `--k-danger`, `--k-ok`, `--k-warn`, `--k-warn-soft`).
6. `catalog/web/taxonomy.yaml`: giá trị hợp lệ cho `group`, `kind`, `components`, `strength`, `origin`.

## Viết gì
Với mỗi id được giao:
- `catalog/web/rules/<id>.md`
- `catalog/web/rule-demos/<id>.tsx`, trừ quy tắc quy trình có `demo: false`

Đặt `origin: user` cho mọi quy tắc lấy từ SKILL.md. Đặt `status: draft`, `review_note: ""`.

## Yêu cầu demo (quan trọng nhất)
- Khung 360×260. **Sai** và **Đúng** dùng CÙNG nội dung, chỉ khác đúng điểm quy tắc nói tới, để người duyệt thấy ngay khác biệt.
- Nội dung thực tế, tiếng Việt: lịch đăng bài, kênh, hoá đơn, dự án. Không lorem ipsum.
- Demo phải đọc được ở cỡ 360×260: ít phần tử, chữ ≥ 12px.
- Bản Đúng phải đúng về accessibility: nhãn, `aria-label` cho nút chỉ có icon, vai trò ARIA đúng, focus được bằng bàn phím.
- Icon: dùng ký tự Unicode đơn giản hoặc SVG inline nhỏ. Không thêm thư viện. Logo nền tảng làm bằng ô màu + chữ cái như `Mark` trong `custom-dropdown.tsx`.
- Không dùng `<select>` gốc trong bản Đúng; không dùng `confirm()`.
- Có tương tác thì `interaction: tap` (hoặc `focus`) và khai `autoplay` trong frontmatter. Kịch bản 3–6 giây.
- Chỉ import `react`, `motion/react`, `../tokens`, `../demos/_kit`. Không cần chuyển động thì đừng dùng motion.
- `focus()` trong demo phải có `{ preventScroll: true }`.

## Không được
- Không sửa file nào ngoài các file của id được giao. Riêng `.backup/skill-legacy/ui-rules/SKILL.md`, `gallery/*`, `scripts/*`, taxonomy: chỉ đọc.
- Không đổi id đã giao. `related` chỉ trỏ tới id có trong danh sách đầy đủ bên dưới, hoặc id hiệu ứng có trong `catalog/web/effects/`.

## Danh sách đầy đủ 32 id (để điền `related`)
color: red-means-danger, attention-is-warm, selected-is-neutral, home-link-distinct, mostly-neutral-color
controls: custom-dropdown, recognizable-icons, no-extra-control-row, control-beside-target
icons: icon-first, icon-near-object, real-brand-logos
hierarchy: clear-breadcrumb, key-control-prominent
content: one-ui-language, example-placeholder
form: aligned-form-grid, required-mark-warm, submit-after-required
confirm: confirm-delete-and-edit, delete-on-item
filter: compact-filter-bar
page: tab-own-content, entry-form-in-dialog, hide-empty-sections, analytics-order
layout: equal-height-cards
illustration: page-banner-always, illustration-beside-text, no-fake-numbers, illustration-plays-once
process: mock-options-on-reject

## Kiểm trước khi báo xong
```bash
cd /Users/apple/Projects/archi-ai-labs/design-master
npx tsx scripts/validate.ts          # lỗi "related ... không phải quy tắc" do agent khác chưa viết xong thì bỏ qua; lỗi khác phải sửa hết
npx tsc --noEmit -p .
npx tsx scripts/lint-motion.ts catalog/web/rule-demos
```
Báo lại: danh sách file đã tạo, quy tắc nào bạn phải tự diễn giải vì SKILL.md nói chưa rõ, và kết quả 3 lệnh kiểm.
