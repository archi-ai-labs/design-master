---
name: dm-web
description: Quy tắc giao diện của người dùng + chuyển động đã duyệt, cho mọi dự án. Mặc định làm thẳng; "/dm-web review <việc>" thì tư vấn trước: khảo sát giao diện có sẵn, xuất trang HTML hiện tại cạnh đề xuất để người dùng duyệt rồi mới sửa. Dùng khi dựng, sửa, review bất kỳ màn hình, form, dropdown, dialog, bộ lọc, banner, nút, icon, điều hướng; và khi cần animation, transition, microinteraction, chuyển trang (React + motion/react) hoặc người dùng nói "hiệu ứng", "motion", "mượt hơn". Gồm ý nghĩa màu (đỏ chỉ cho lỗi/xoá, cam cho chờ), dropdown tự vẽ, icon thay chữ, form, xác nhận xoá/sửa; chọn hiệu ứng theo loại hệ thống, Motion brief, motion-lint.
argument-hint: "[review] <việc cần làm>"
---

# DM web: quy tắc giao diện + chuyển động (Design Master)

Một thư viện thiết kế của người dùng, dùng lại cho mọi dự án: **quy tắc UI** (màu, điều khiển, form, xác nhận, bộ lọc, trang…) và **chuyển động** đã duyệt. Dự án có thể có `DESIGN.md` ở gốc repo ghi token, component và ngoại lệ riêng. **Hai bên lệch nhau thì ngoại lệ trong DESIGN.md thắng; mọi thứ khác theo skill này.**

## Quy trình

### 0. Chọn chế độ: làm luôn (mặc định) hay tư vấn
Tham số khi gọi: `$ARGUMENTS`. Nếu từ đầu tiên là `review` thì chạy tư vấn, phần còn lại là việc cần làm (vd. `/dm-web review trang cài đặt`); không có thì cả tham số là việc cần làm.

Xét theo thứ tự, cái đầu tiên có thì thắng; chạy tư vấn thì **nói rõ ở câu trả lời đầu** vì sao:
1. **Tham số** `review` → tư vấn.
2. **Lời người dùng** có "tư vấn", "khảo sát", "review" → tư vấn; "làm luôn", "sửa luôn", "không cần duyệt" → làm luôn.
3. **`DESIGN.md` của dự án** có dòng `Chế độ mặc định: tư vấn` → tư vấn (dự án cần duyệt mọi thay đổi).
4. **Mặc định:** làm luôn.

**Tư vấn** (quy tắc `consult-before-changing`). Chưa sửa code.
1. Xác định phạm vi (màn hình, trang, component); không rõ thì hỏi một câu gộp.
2. Đối chiếu từng màn hình với quy tắc ở bước 1 (và bước 2 nếu có chuyển động): chạy app và chụp nếu được, không thì đọc code. Mỗi chỗ lệch, kể cả lỗi rõ ràng, là **một mục**; không gộp nhiều thay đổi vào một mục để người dùng bỏ được từng cái.
3. Chép `references/templates/consult-report.html` vào dự án (vd. `design-review/2026-12-01-settings.html`, ảnh ở `design-review/shots/`), **chỉ điền khối JSON `report`**: mỗi mục có chỗ nằm, file:dòng, id + câu quy tắc, mức (`must` | `should` | `bug`), đang sai gì, đề xuất, hiện tại và đề xuất (ảnh, bản dựng nhỏ hoặc mô tả).
4. Gửi đường dẫn kèm tóm tắt một dòng rồi **dừng**.
5. Người dùng dán lại "Kết quả khảo sát": **Duyệt** thì sửa theo bước 1–3 (ghi chú của người dùng thắng đề xuất); **Bỏ** thì không đụng; **Cần bàn** thì mock 2–3 phương án; **Chưa quyết** thì hỏi lại.

**Làm luôn.** Sửa thẳng theo bước 1–3; xong liệt kê những gì đã đổi kèm id quy tắc.

### 1. Quy tắc UI (luôn làm, với mọi việc UI)
1. **Đọc hết `references/RULES.md`** mỗi lần dựng, sửa hoặc review UI. Mỗi dòng là một quy tắc, nhóm theo chủ đề. `[bắt buộc]` không được bỏ qua nếu DESIGN.md không ghi ngoại lệ; `[nên]` lệch được khi có lý do, và phải nói lý do.
2. **Mở `references/rules/<id>.md`** cho các quy tắc chạm tới thứ đang làm (dựng form thì mở nhóm Form, dropdown thì `custom-dropdown`…): quy tắc đầy đủ, vì sao, Sai/Đúng, ngoại lệ, cách kiểm, code demo `Wrong`/`Right`. Code demo dùng `references/demo-kit.tsx` và `references/tokens.ts`; trong dự án thật thay bằng token của DESIGN.md.
3. Dòng ghi _(câu chữ chưa duyệt)_ vẫn là quy tắc người dùng đặt ra, vẫn phải theo. Dòng có **⚠ Người dùng đang yêu cầu sửa…**: góp ý trích kèm thắng câu cũ.

### 2. Chuyển động (chỉ khi việc có animation, transition, microinteraction, loading, chuyển trang)
Nguyên tắc của người dùng: app phải sống động (vào trang, hover, đếm số, vẽ biểu đồ, đổi trạng thái), nhưng minh hoạ chỉ chạy một lần rồi dừng (`illustration-plays-once`) và luôn tôn trọng `prefers-reduced-motion`.
1. **Bối cảnh.** Đọc code/yêu cầu; không rõ thì hỏi một câu gộp:
   - **system**: `saas` | `marketing` | `ecommerce` | `fintech` (`references/foundations/03-system-profiles.md`)
   - **platform**: `web-desktop` | `web-mobile` | `ios` | `android` (hover chỉ có trên web-desktop)
   - **personality**: `precise` (saas, fintech) | `expressive` (marketing) | `tactile` (ecommerce). Dự án đã có motion tokens thì theo dự án.
2. **Direction (chống na ná).** Đọc `references/foundations/02-direction-depth-anti-slop.md`. Chốt ẩn dụ vật liệu, **một** chữ ký chuyển động, ngân sách (tối đa 1 hiệu ứng expressive/màn hình; saas/fintech = 0), danh sách "không bao giờ".
3. **Chọn hiệu ứng.** Mở `references/MOTION.md`, lọc theo system (bỏ mọi ○), platform, component, purpose. Ưu tiên ●; ◐ chỉ khi có lý do, ít chỗ, cường độ thấp. Mở `references/effects/<id>.md` của từng ứng viên, đọc **Khi bản thuần tốt hơn** và **Lỗi thường gặp**: bản thuần tốt hơn thì không dùng. Chỉ dùng id có trong MOTION.md; cần thứ ngoài thư viện thì nói rõ và ghi vào `outside_library`.
4. **Motion brief TRƯỚC khi code**, và lặp lại nguyên block trong câu trả lời cuối:
   ```motion-brief
   system: saas
   platform: [web-desktop]
   personality: precise
   material: "giấy phẳng, chính xác"
   signature: "dialog nổi lên 0.96→1 + nền tối, mọi overlay dùng chung"
   budget: "0 hiệu ứng expressive"
   never: ["không nảy", "không reveal khi cuộn trong app"]
   effects:
     - { id: press-scale, where: "nút Lưu, nút icon toolbar", why: "phản hồi <100ms" }
   rejected:
     - { id: scroll-reveal, why: "saas: nội dung phải có sẵn" }
   outside_library: []
   ```
5. **Code.** Dự án chưa có tokens thì copy `references/tokens.ts` vào (vd `src/lib/motion-tokens.ts`); mọi duration/ease/spring lấy từ tokens. Lấy function `Animated` của hiệu ứng, đổi markup/class theo dự án, giữ easing, xử lý reduced motion và comment lý do. `precise` → spring.snappy cho tương tác tại chỗ (chỉ giữ spring.smooth cho vật bị kéo bằng tay như sheet/swipe), không bao giờ spring.bouncy. Class `k.*` trong mẫu là của demo, thay bằng style của dự án. Root có `<MotionConfig reducedMotion="user">`; lặp vô hạn hoặc gắn cuộn thì thêm `useReducedMotion()`. Import từ `motion/react` (không phải `framer-motion`); package `motion`. Chỉ animate transform/opacity; đổi kích thước dùng `layout`. Vào `ease.enter`, ra `ease.exit` và nhanh hơn vào. Thứ kéo/chạm/có thể bị ngắt dùng spring.
6. **Lint:** `npx tsx <đường-dẫn-skill>/scripts/lint-motion.ts <các file vừa sửa>`. Sửa hết `error`; mỗi `warn` còn lại cần `// motion-lint-allow <rule>` kèm lý do.

Luật cứng: không dùng hiệu ứng ○ cho system đang làm. fintech: không bounce, không number ticker cho số dư/số tiền, không optimistic update cho chuyển tiền. saas: không scroll-reveal, parallax, cursor effect, confetti trong app. Một sản phẩm = một personality, không trộn easing/spring giữa các màn hình. "Thêm cho sinh động" không phải lý do: mỗi hiệu ứng phải có `why` gắn với một mục đích (feedback, orientation, continuity, status, attention, hierarchy, comprehension, delight).

### 3. Trước khi đưa người dùng xem
Đi qua mục "Cách kiểm" của từng quy tắc đã mở, và báo kết quả lint nếu có chuyển động. Chỗ nào cố ý lệch thì nói ra, kèm id.

## Góp ý ngược về thư viện (quy tắc `report-feedback-to-library`)
Thư viện lớn dần nhờ lời sửa của người dùng ở mọi dự án. Khi người dùng **sửa lại thứ làm theo quy tắc**, **nêu sở thích chưa có quy tắc**, hoặc Claude gặp quy tắc **mơ hồ / chọi nhau**: vẫn làm theo lời họ ngay, rồi ghi một góp ý và báo một dòng "Đã ghi góp ý về thư viện: …".
```bash
node <đường-dẫn-skill>/scripts/report.mjs add <<'EOF'
{"kind":"change|new|conflict|unclear","target":"<id quy tắc hoặc null>","quote":"<nguyên lời người dùng>","context":"<đang làm gì, ở đâu>","suggestion":"<thư viện nên đổi gì>"}
EOF
```
Mỗi tín hiệu một góp ý; lỗi kỹ thuật không liên quan quy tắc thì không ghi; script lỗi thì báo một dòng rồi làm tiếp. Người dùng xem và nhận xử lý ở tab Góp ý của gallery.

## Khi người dùng đưa quy tắc hoặc hiệu ứng mới
**Không sửa file này, không sửa `references/`**: skill sinh từ repo design-master (`node <đường-dẫn-skill>/scripts/report.mjs root` in đường dẫn repo).
1. Quy tắc: viết `design-master/catalog/web/rules/<id>.md` theo `design-master/catalog/SCHEMA.md`, `origin: user`, `status: draft`, giữ nguyên lời người dùng trong `quote`. Có demo thì thêm `catalog/web/rule-demos/<id>.tsx` (export `Wrong`, `Right`).
2. Hiệu ứng: viết `catalog/web/effects/<id>.md` + `catalog/web/demos/<id>.tsx` (export `Plain`, `Animated`) theo cùng SCHEMA.md, `status: draft`.
3. Chạy `npm run check` trong `design-master/`: kiểm schema, lint demo, sinh lại skill. Quy tắc của người dùng vào skill ngay; hiệu ứng vào sau khi được duyệt.
4. Báo người dùng xem và duyệt ở tab "Thư viện" của gallery (`npm run dev` trong `design-master/`).

Chỉ sửa một màn hình theo ý người dùng mà không ghi vào thư viện là sai: lần sau sẽ lặp lại lỗi cũ.

## Tham chiếu
- `references/RULES.md` — mọi quy tắc, một dòng mỗi quy tắc; `references/rules/<id>.md` — chi tiết + demo
- `references/templates/consult-report.html` — mẫu trang khảo sát: hiện tại và đề xuất cạnh nhau, người dùng duyệt từng mục
- `references/MOTION.md` — bảng lọc hiệu ứng; `references/effects/<id>.md` — chi tiết, so với bản thuần, code
- `references/foundations/` — vì sao có chuyển động; direction, chống slop; hồ sơ hệ thống; a11y và hiệu năng
- `references/tokens.ts`, `references/demo-kit.tsx` — tokens + personalities, class `k.*` của demo
- `scripts/lint-motion.ts` — motion-lint
- `scripts/report.mjs` — ghi góp ý về thư viện (`add`), xem góp ý (`list`), đường dẫn repo (`root`)
