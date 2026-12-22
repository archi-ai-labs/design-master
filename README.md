# Design Master — thư viện thiết kế UI + Claude Code skill

Mỗi sản phẩm thiết kế (web, video, sau này game) là một skill riêng. Sản phẩm Web UI có hai loại mục: **quy tắc UI** (màu, điều khiển, form, xác nhận, bộ lọc, trang…) và **hiệu ứng chuyển động**. Mỗi mục có demo sống so sánh (quy tắc: Sai/Đúng; hiệu ứng: bản thuần/có hiệu ứng), nguồn, và code React + Motion. Bạn duyệt trong gallery; skill sinh từ đúng các mục đó.

```
catalog/                 ← NGUỒN DUY NHẤT (sửa ở đây)
  products.yaml          sản phẩm thiết kế: web, video (live), game (planned); mỗi sản phẩm một skill
  SCHEMA.md · FEEDBACK.md  schema và quy trình góp ý, chung cho mọi sản phẩm
  feedback-channel.json  repo GitHub nhận góp ý từ máy khác
  web/                   dữ liệu sản phẩm Web UI (skill dm-web)
    taxonomy.yaml        từ vựng: status, interactions, components, chương, hệ thống…
    feedback.json        góp ý "Cần sửa" (bấm trong gallery)
    reports.jsonl        góp ý từ các dự án, mọi máy (scripts/report.mjs ghi; chỉ nối thêm)
    reports-state.json   nhận xử lý / bỏ qua / đã xử lý cho từng góp ý trên
    rules/<id>.md        quy tắc       rule-demos/<id>.tsx   Wrong + Right
    effects/<id>.md      hiệu ứng      demos/<id>.tsx        Plain + Animated
    tokens.ts · foundations/
  video/                 quy tắc dựng video (skill dm-video): taxonomy.yaml, feedback.json, rules/<id>.md; chưa có demo (products.yaml › rule_demos: false)
gallery/                 app Vite: trang chủ Sản phẩm; trong sản phẩm (?p=<key>) có Thư viện, Góp ý; web thêm Skill, Tham khảo
  skill-sizes.json       SINH TỰ ĐỘNG bởi build-skill: độ dài skill, đã cài chưa (tab Skill)
skill/dm-web/            skill của sản phẩm Web UI (SKILL.md viết tay; references/ SINH TỰ ĐỘNG)
skill/dm-video/          skill của sản phẩm Video (như trên)
agents/                  agent đi kèm skill: design-researcher (tìm thiết kế tương tự làm mẫu, cho `/dm-web ideas`)
scripts/                 validate · lint-ui · lint-motion · build-skill · feedback · report · nudge (hook) · check-sources
evals/                   kịch bản + runner so sánh có/không skill (phần chuyển động)
```

## Lệnh

```bash
npm install
npm run dev            # http://localhost:5178 — gallery; Duyệt/Loại/Cần sửa ghi thẳng vào catalog/ và sinh lại skill
npm run check          # validate + tsc + motion-lint demo + build skill. Phải 0 lỗi trước khi xong việc
npm run feedback       # góp ý "Cần sửa" còn mở, kèm file cần sửa
npm run reports        # góp ý từ các dự án chưa xử lý, gom theo quy tắc
npm run lint:ui -- <thư mục>   # kiểm bằng máy các quy tắc UI dò được trong code (dropdown gốc, mất vòng focus, div bấm được…)
npm run eval:process -- --dry  # kịch bản kiểm quy trình skill (gọi skill, ghi góp ý, tư vấn không sửa code); bỏ --dry là chạy thật, tốn phí
npm run reports:pull   # kéo góp ý từ GitHub Issues về (gallery tự chạy khi mở)
npm run sources        # kiểm mọi URL nguồn còn sống
npm run skill:drafts   # build skill gồm cả draft (xem trước)
npm run eval -- --only fintech-transfer --drafts --model sonnet   # chạy thử 1 kịch bản (tốn phí)
```

## Skill

`npm run skill` sinh skill `dm-web` từ catalog:
- `skill/dm-web`: `references/RULES.md` (mọi quy tắc, đọc mỗi lần làm UI), `MOTION.md` (bảng lọc hiệu ứng, chỉ đọc khi có chuyển động), `rules/`, `effects/`, `foundations/`, `tokens.ts`, `demo-kit.tsx`; `scripts/lint-motion.ts`, `scripts/report.mjs` (ghi góp ý) + `report.config.json`.

Vào skill: quy tắc người dùng đặt ra (trừ `rejected`) và quy tắc đề xuất đã duyệt; hiệu ứng `approved`. Mục đang "Cần sửa" kèm ⚠ trích góp ý.

Cài = symlink vào `~/.claude/skills` (đã cài trên máy này; sửa catalog rồi `npm run check` là skill cập nhật luôn):

```bash
npm run check
ln -s "$PWD/skill/dm-web" ~/.claude/skills/dm-web
```

## Cài skill dm-web cho Claude Code

```bash
git clone https://github.com/archi-ai-labs/design-master ~/design-master
ln -s ~/design-master/skill/dm-web ~/.claude/skills/dm-web
mkdir -p ~/.claude/agents && ln -s ~/design-master/agents/design-researcher.md ~/.claude/agents/design-researcher.md
```

Không cần `npm install`: skill đã sinh sẵn trong repo. Cập nhật quy tắc mới: `git -C ~/design-master pull`.

Góp ý chạy thế nào (quy tắc `report-feedback-to-library`):
- Dùng `/dm-web` ở bất kỳ dự án nào; người dùng sửa lại thứ làm theo quy tắc hoặc nêu sở thích mới thì Claude chạy `scripts/report.mjs add`.
- **Máy chủ thư viện** (máy có file `.dm-owner` ở gốc repo, không commit): ghi thẳng vào `catalog/web/reports.jsonl`.
- **Máy khác**: mở một issue tiêu đề `[dm-report] …` ở repo trên, có khối JSON (cần `gh` đã đăng nhập). gh lỗi hay mất mạng thì giữ ở `~/.claude/dm-reports.jsonl`; `node ~/design-master/scripts/report.mjs send` để gửi lại.
- Máy chủ: mở gallery (`npm run dev`) là tự kéo issue về tab Góp ý rồi đóng issue; hoặc `npm run reports:pull`. Nhận xử lý ở gallery, rồi nói với Claude "Xử lý góp ý từ dự án trong design-master" (catalog/FEEDBACK.md).
- Sửa quy tắc xong, commit và push để máy khác `git pull` được bản mới.

Repo public: issue góp ý và `reports.jsonl` (có trích lời người dùng, tên dự án) ai cũng đọc được. Đừng ghi thông tin riêng của khách hàng vào góp ý.

## Đóng góp

Góp ý quy tắc hay hiệu ứng: mở issue, chọn form **Góp ý quy tắc / hiệu ứng**. Cách góp ý, điều gì xảy ra sau khi gửi, và cách mở PR: [CONTRIBUTING.md](CONTRIBUTING.md).

## Giấy phép

[MIT](LICENSE) © 2026 Archi AI Labs. Dùng, sửa, phân phối lại tự do, giữ dòng bản quyền và giấy phép.
