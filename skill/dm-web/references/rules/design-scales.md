<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# design-scales — Số đo lấy từ thang có sẵn
Bố cục, chữ & khoảng cách · Hướng dẫn sử dụng (usage guideline) · nên

> Khoảng cách, cỡ chữ, bo góc và thứ tự lớp đều lấy từ thang khai sẵn. Không viết số lẻ hay z-index 9999. Một thẻ dùng tối đa 3 cỡ chữ; khối bên trong bo nhỏ hơn hoặc bằng khung ngoài. Chưa có thang chữ thì dùng thang mặc định (app 13, trang công khai 15).

- **Liên quan:** `aligned-form-grid`, `equal-height-cards`, `control-beside-target`, `icon-near-object`, `readable-line-length`, `mostly-neutral-color`, `headings-in-order`, `sentence-case`, `gradient-for-depth`, `entry-form-in-dialog`, `detail-in-drawer`, `visible-focus`, `mobile-input-16px`


- **Code và lý do từng phần:** `references/rules/spacing-scale.md` (nên), `references/rules/limited-type-scale.md` (nên), `references/rules/radius-scale.md` (nên), `references/rules/z-index-scale.md` (nên), `references/rules/default-type-scale.md` (nên)

## Quy tắc
**1. Khoảng cách theo thang, gần nhau là liên quan** (nên)

- Khai một **thang khoảng cách** thành token và chỉ dùng các bậc trong đó (vd. thang tĩnh của GOV.UK: 0, 5, 10, 15, 20, 25, 30, 40, 50, 60 px). Không đặt số lẻ tuỳ hứng như 7, 13, 18.
- Khoảng cách theo tầng, mỗi tầng một bậc rõ rệt lớn hơn tầng trong:
  - nhãn ↔ giá trị (hoặc nhãn ↔ ô nhập): nhỏ nhất;
  - giữa các trường trong một nhóm: lớn hơn;
  - giữa các nhóm, section: lớn nhất.
- Tiêu đề nhóm gần nội dung của nó hơn nội dung nhóm phía trên.
- Màn hẹp được giảm bậc (thang co giãn), nhưng giữ thứ tự các tầng.

**2. Ít cỡ chữ, thứ bậc bằng cỡ và độ đậm** (nên)

- Dự án khai **một thang cỡ chữ** thành token. Cỡ mới phải là một bậc của thang; không đặt cỡ lẻ cho từng chỗ (GOV.UK: dùng kiểu chữ có sẵn, cần kiểu mới thì canh theo một bậc của thang).
- Trong một thẻ, dialog hay vùng màn hình: **tối đa 3 cỡ** (lớn cho tiêu đề, vừa cho nội dung, nhỏ cho nhãn và ghi chú), theo NN/g.
- Phân biệt thêm một tầng bằng **độ đậm** (thường / đậm) hoặc màu trung tính nhạt, không bằng cỡ thứ tư.
- Tiêu đề section nhỏ trong thẻ dùng cỡ nhỏ + đậm, không dùng cỡ to hơn tiêu đề thẻ.
- Không dùng màu nhấn để tạo thứ bậc chữ (xem `mostly-neutral-color`).

**3. Bo góc theo thang nhỏ, lồng thì bo nhỏ hơn** (nên)

- Khai **một thang bo góc** 2–3 bậc thành token, ví dụ `sm` 4 px, `md` 8 px, `lg` 12 px, cộng `full` (tròn hẳn) cho pill, avatar, công tắc.
- Bậc đi theo cỡ và vai trò: huy hiệu, nhãn nhỏ dùng `sm`; nút, ô nhập, khối con dùng `md`; thẻ, dialog dùng `lg`.
- Không bo lớn đồng loạt mọi thứ (16, 24 px cho cả nút, thẻ, ô nhập, huy hiệu).
- Phần tử lồng bên trong bo **nhỏ hơn hoặc bằng** khung chứa nó.
- Khi khối con nằm sát mép khung, cho hai góc đồng tâm: bo trong ≈ bo ngoài − khoảng đệm (khung 12 px, đệm 4 px thì khối con 8 px).

**4. Thứ tự lớp theo thang có tên** (nên)

- Khai **một thang lớp** thành token có tên, theo thứ tự từ thấp lên cao, ví dụ:
  - `base` 0: nội dung thường;
  - `dropdown` 100: dropdown, popover gắn với nút;
  - `sticky` 200: header, thanh công cụ dính;
  - `overlay` 300: nền tối sau dialog, drawer;
  - `modal` 400: dialog, drawer;
  - `toast` 500: thông báo nổi.
- Code chỉ viết `z-index: var(--z-modal)` hay `Z.modal`, không viết số trực tiếp.
- Không dùng 999, 9999, 99999 để "đè cho chắc". Lớp bị che thì kiểm lại stacking context, không tăng số.
- Lớp phủ và dialog luôn cao hơn mọi thứ dính trên trang, để nền tối che được cả header.

**5. Thang cỡ chữ mặc định khi dự án chưa có thang riêng** (nên)

- DESIGN.md của dự án đã khai thang cỡ chữ: dùng thang đó. Thang dưới đây là điểm bắt đầu cho mọi dự án chưa có thang riêng.
- **Trang công khai** (landing, blog, trang giới thiệu, bảng giá): phụ 13, thường 15, dẫn 16, tiêu đề 19 / 24 / 34, hero 48 px.
- **App đã đăng nhập** (khu thành viên, quản trị, dashboard): phụ 12, thường 13 (điện thoại 14), dẫn 15, tiêu đề 16 / 20 / 26 px.
- Ô nhập trên điện thoại luôn 16 px, ở cả hai loại trang, theo `mobile-input-16px`.
- Khai thành token đặt tên theo vai (`small`, `body`, `lead`, `h3`, `h2`, `h1`, `hero`), không đặt tên theo số; đổi thang chỉ cần đổi một chỗ.
- Mỗi thẻ hay vùng màn hình vẫn dùng tối đa 3 cỡ của thang theo `limited-type-scale`: thang này cho giá trị, phần kia giới hạn số cỡ dùng cùng lúc.
- Viết cỡ chữ bằng `rem` để chữ to lên theo cài đặt cỡ chữ của trình duyệt.

## Vì sao
Số đo chọn tuỳ hứng làm mỗi màn hình lệch nhau một chút, cộng lại thì cả sản phẩm trông ẩu.

## Sai và đúng
**Sai:** Thẻ hoá đơn có năm cỡ chữ, khoảng cách mỗi chỗ một kiểu, bo tròn 28 px. Menu thả xuống bị thanh đầu trang che mất.
**Đúng:** Thẻ có hai cỡ chữ, khoảng cách đều, bo 12 px và nút bo 8 px. Menu nằm trên thanh đầu trang.
**Tại sao khác:** Không ai phải nhớ số: chọn một bậc trong thang là mọi màn hình khớp nhau.

## Ngoại lệ
**1. Khoảng cách theo thang, gần nhau là liên quan** (nên)

- Căn chỉnh quang học (icon cần dịch 1–2 px cho cân) được lệch khỏi thang, ghi chú lý do trong code.
- Khoảng cách bên trong component có sẵn của thư viện: theo thư viện đó, miễn khoảng cách giữa các component vẫn theo thang.

**2. Ít cỡ chữ, thứ bậc bằng cỡ và độ đậm** (nên)

- Số liệu chính trên trang phân tích (một con số lớn) được dùng một bậc lớn của thang ngoài 3 cỡ của thẻ.
- Tiêu đề trang, banner đầu trang: là vùng riêng, có cỡ riêng trong thang.

**3. Bo góc theo thang nhỏ, lồng thì bo nhỏ hơn** (nên)

- Thương hiệu chọn phong cách góc vuông hoặc rất tròn có chủ đích: ghi trong DESIGN.md, vẫn giữ thang và quy tắc lồng.
- Phần tử tròn theo bản chất (avatar, công tắc, thanh tiến độ, chấm trạng thái) dùng `full`, không tính là bậc của thang.
- Ảnh hay khối chạm sát mép thẻ (không có đệm) dùng đúng bo của thẻ ở hai góc chạm, góc còn lại vuông.

**4. Thứ tự lớp theo thang có tên** (nên)

- Thứ tự trong một component (icon đè lên ảnh, nhãn đè lên thanh tiến độ) dùng số nhỏ cục bộ như 1, 2 bên trong một stacking context riêng (`isolation: isolate`), không cần token.
- Phần tử dùng top layer của trình duyệt (`<dialog>` mở bằng `showModal()`, `popover`) không cần z-index; vẫn giữ thang cho phần còn lại.

**5. Thang cỡ chữ mặc định khi dự án chưa có thang riêng** (nên)

- Người đọc khó (người lớn tuổi, thị lực kém): nâng chữ thường lên một bậc; ghi vào DESIGN.md.
- DESIGN.md của dự án khai thang khác: thang đó thắng thang mặc định.

## Cách kiểm
**1. Khoảng cách theo thang, gần nhau là liên quan** (nên)

- Tìm trong CSS các giá trị `margin`, `padding`, `gap` bằng px: mọi số phải là token của thang.
- Chụp màn hình, làm mờ chữ: vẫn đếm đúng số nhóm và số trường mỗi nhóm.
- Đo khoảng cách nhãn → giá trị của nó và nhãn → mục phía trên: khoảng đầu phải nhỏ hơn.

**2. Ít cỡ chữ, thứ bậc bằng cỡ và độ đậm** (nên)

- Tìm `font-size` trong CSS: mọi giá trị là token của thang, không có số lẻ.
- Chọn một thẻ hoặc dialog bất kỳ, liệt kê cỡ chữ đang dùng: không quá 3.
- Nheo mắt nhìn màn hình: thấy rõ đâu là tiêu đề, đâu là nội dung, đâu là nhãn.

**3. Bo góc theo thang nhỏ, lồng thì bo nhỏ hơn** (nên)

- Tìm `border-radius` và `rounded-` trong code: mọi giá trị là token của thang hoặc `full`.
- Đếm số bậc bo góc đang dùng (không tính `full`): tối đa 3.
- Với mỗi khối lồng sát mép: bo trong ≤ bo ngoài, và khoảng hở ở góc nhìn đều như ở cạnh.
- Nhìn một thẻ: thẻ bo lớn nhất, nút nhỏ hơn, nhãn nhỏ nhất.

**4. Thứ tự lớp theo thang có tên** (nên)

- Tìm `z-index` và `z-[` trong code: mọi giá trị là token của thang, hoặc số nhỏ cục bộ trong một component.
- Tìm 999, 9999: không còn.
- Mở dialog trên trang có header dính: nền tối che cả header, không bấm được gì phía sau.
- Mở dropdown ngay dưới header dính, rồi mở toast khi dialog đang mở: mỗi lớp nằm đúng thứ tự của thang.

**5. Thang cỡ chữ mặc định khi dự án chưa có thang riêng** (nên)

- Mở DESIGN.md: đã có thang cỡ chữ thì kiểm theo thang đó; chưa có thì kiểm theo thang mặc định.
- Tìm `font-size` trong code: mọi giá trị là một bậc của thang đúng loại trang (công khai hay app đã đăng nhập).
- Trong app đã đăng nhập, chữ thường là 13 px (14 px ở điện thoại); trên trang công khai là 15 px.
- Mở trên điện thoại, chạm vào từng ô nhập: chữ trong ô 16 px, trang không tự phóng to.

Nguồn: [NN/g — Proximity Principle in Visual Design](https://www.nngroup.com/articles/gestalt-proximity/) · [GOV.UK Design System — Spacing](https://design-system.service.gov.uk/styles/spacing/) · [NN/g — Visual Hierarchy in UX: Definition](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/) · [GOV.UK Design System — Type scale](https://design-system.service.gov.uk/styles/type-scale/) · [Vercel — Web Interface Guidelines (Design: nested radii)](https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/AGENTS.md) · [Android Developers — Material 3 Shapes (shape scale)](https://developer.android.com/reference/kotlin/androidx/compose/material3/Shapes) · [Anthropic skills — frontend-design (một bo góc cho mọi thứ)](https://github.com/anthropics/skills/blob/e4bb5d960d87126ff3b3a8af1a104b7db67560ba/skills/frontend-design/SKILL.md) · [ibelick/skills — baseline-ui (Layout: fixed z-index scale)](https://github.com/ibelick/skills/blob/d6b14c379c5b5450d2a2584e27ee722a799d30fb/skills/baseline-ui/SKILL.md) · [Bootstrap 5.3 — Z-index](https://getbootstrap.com/docs/5.3/layout/z-index/) · [MDN — Stacking context](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_positioned_layout/Stacking_context)
