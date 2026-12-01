# Direction của chính Design Master

Chọn từ 3 hướng thăm dò (`explore.html`, `gallery/explore/`). Người dùng chọn **B. Sách mẫu**. Sửa giao diện thì đọc file này trước.

## Bối cảnh
- **Người dùng:** người duyệt thư viện. Xem từng hiệu ứng, so bản thuần với bản có hiệu ứng, đọc lý do theo từng hệ thống, rồi duyệt hoặc loại.
- **Việc chính:** duyệt kỹ **từng** hiệu ứng. Vì vậy mỗi hiệu ứng là một trang, không phải một thẻ trong lưới.

## Một thư viện (2026-11-30)
Quy tắc giao diện và hiệu ứng chuyển động là MỘT thứ: cách làm giao diện cho đúng. Gallery chỉ có ba khu: **Thư viện · Góp ý · Tham khảo** (Ma trận, Nền tảng, Tokens).
- Thư viện là một cuốn sách 14 chương theo chủ đề (`catalog/web/taxonomy.yaml` → `chapters`, `chapter_of`). Trong chương, quy tắc (khi nào, vì sao) đứng trước, hiệu ứng (chuyển động ra sao) đứng sau.
- Khung chung ở `Library.tsx`. Thanh lọc MỘT hàng (người dùng chọn phương án A, xem `bar-options.html`): nút gạt đặc Tất cả/Quy tắc/Hiệu ứng (khối đen trượt), dropdown ◷ Trạng thái, ✦ Nguồn (chỉ khi có quy tắc), ▣ Hệ thống (chỉ khi có hiệu ứng), số mục, ô tìm ⌘K thay nút Mục lục, menu ⚙ Hiển thị (tự chạy demo, xem như giảm chuyển động). Bộ lọc đang bật thành chip gỡ được + "Xoá bộ lọc". Dropdown theo select-only combobox (`FilterMenu.tsx`).
- Bản trước (4 hàng chữ trơn, hàng lọc mờ khi không áp dụng, cột chương chữ dọc) bị chê "chán": không lặp lại. Bài học thành quy tắc `settings-apart-from-filters`, `hide-inapplicable-filters`, `no-vertical-text-labels`.
- Cột chương bên phải rộng 104px, chữ ngang, chương đang đọc khối đen; điện thoại ẩn, đi chương bằng ô tìm.
- Thân trang theo loại: `RulePage` (RuleBook.tsx), `EffectPage` (Book.tsx). Cả hai cùng lưới cột chữ + cột phụ `PageAside` (Trên trang này, Liên quan hai chiều, Nguồn).
- Từ vựng chung (nhãn trạng thái, ký hiệu, mức phù hợp, `isDecided`) chỉ ở `data.ts`. "Cần sửa" chưa phải đã quyết.
- Nguyên tắc nội dung: quy tắc nắm *khi nào/ngưỡng/aria/màu*; hiệu ứng chỉ nắm thời lượng, easing, giảm chuyển động, và trỏ về quy tắc.

## Ẩn dụ: sách mẫu của xưởng chữ
| Sách mẫu | Giao diện |
|---|---|
| Mỗi trang một mẫu | Mỗi hiệu ứng một trang, lật bằng phím ← → hoặc nút Trang trước / Trang sau |
| Tên mẫu in lớn | Tiêu đề Archivo 700, độ rộng 90 |
| Tab cắt mép như từ điển | Nhóm hiệu ứng là các tab đen ở mép phải. **Vị trí** tab mã hoá nhóm, không dùng màu |
| Mục lục | Nút Mục lục: cả thư viện theo nhóm, có tìm kiếm |
| Giấy trắng, mực đen | Đen trắng tuyệt đối. Mức phù hợp là ký hiệu ● ◐ ○, không phải màu |

## Demo tự chạy
- Mỗi demo có kịch bản thao tác thật ở `gallery/autoplay.ts`: bấm, rê, kéo, cuộn, gõ.
- Kịch bản chạy đồng thời trên bản thuần và bản có hiệu ứng, kèm con trỏ ảo, để người xem biết hiệu ứng do thao tác nào gây ra.
- Người xem bấm vào khung (hoặc rê chuột với demo hover) thì tự chạy nhường quyền điều khiển. Nút "Tự chạy tiếp" để bật lại.
- Có công tắc "Tự chạy demo". Mặc định tắt khi hệ điều hành bật Reduce Motion (WCAG 2.2.2).
- Demo chỉ chạy khi khung đang nằm trong màn hình.
- Thêm hoặc sửa demo thì phải sửa kịch bản. Kịch bản không tìm thấy target sẽ ghi `console.warn("[autoplay] …")`.

## Chữ
- **Archivo, hẹp lại.** Chữ thường đặt trục độ rộng `wdth` 92, tiêu đề `wdth` 90. Người dùng chọn phương án này từ 3 phương án đặt cạnh nhau (`fonts.html`). Ban đầu họ nghiêng về Be Vietnam Pro, sau đó đổi sang Archivo hẹp.
- **Không bao giờ kéo độ rộng lên trên 100.** Trước đây trục này đặt 104–125, chữ trông bẹt; dấu tiếng Việt chồng lên làm mỗi dòng thấp và nặng. Người dùng đã phàn nàn hai lần: lần đầu "khó đọc", lần sau "bẹt bẹt".
- Tiêu đề: 700, wdth 90, giãn chữ −0.01em, dòng 1.12. Con số thời lượng: 800. Nhãn, nút: 700–800, cùng wdth 92 với chữ thường.
- `font-variation-settings` đặt một lần ở `:root`, các thành phần tự kế thừa. Riêng tiêu đề trang được ghi đè.

## Duyệt
- Thanh duyệt (`gallery/ReviewBar.tsx`) cố định ở đáy, dùng chung cho hiệu ứng và quy tắc. Người duyệt không phải cuộn tới cuối trang để tìm nút.
- Ba lựa chọn ngang hàng, cao 52px, chữ 17px đậm (phương án B người dùng chọn từ `feedback.html`):
  - **Loại** (L);
  - **Cần sửa** (S): màu cam, mở bảng có lý do bấm nhanh, chọn phần, gõ thêm nếu muốn;
  - **Duyệt** (D).
- U hoàn tác.
- Góp ý ghi vào `catalog/web/feedback.json`. Tab **Góp ý** gom lại. Quy trình Claude sửa nằm ở `catalog/FEEDBACK.md`.
- Quyết xong thì tự sang mục chưa quyết kế tiếp, kèm dòng "Hoàn tác". Có tiến độ "x / y đã quyết".
- Dev server sinh lại skill sau mỗi lần ghi.

## Trang quy tắc
Trình bày để lướt được hàng trăm quy tắc, không phải đọc văn xuôi:
- Câu quy tắc có vạch đen bên trái.
- **Sai / Đúng** nằm ngay dưới khung demo tương ứng, có vạch màu và ký hiệu ✕ / ✓.
- "Khác ở đâu" in đảo màu (nền đen chữ trắng).
- Các mục còn lại đi theo cột nhãn | nội dung:
  - câu đầu "Vì sao" in đậm lớn;
  - chi tiết đánh số ô đen;
  - "Cách kiểm" là ô vuông checklist.
- Thân bài được tách bằng `gallery/ruleSections.ts`. `scripts/validate.ts` kiểm định dạng file cần có.

## Màu mang nghĩa (ngoại lệ duy nhất của "đen trắng tuyệt đối")
Chỉ dùng ở trang quy tắc và thanh duyệt, theo đúng quy tắc của người dùng:
- đỏ `--bad` = Sai, Đã loại;
- xanh `--good` = Đúng, Đã duyệt;
- cam `--warn` = Chờ duyệt.

Không dùng màu cho bất cứ thứ gì khác.

## Chuyển động của chrome
Không có. Chỉ demo chuyển động. Con trỏ ảo đi bằng CSS transition và tắt transition khi bật reduced motion.

## Không bao giờ
- Màu trang trí, gradient. Bóng đổ chỉ có một chỗ: mép trên thanh duyệt, để tách nó khỏi nội dung cuộn bên dưới.
- Chữ in hoa giãn làm nhãn.
- Card bo góc cho nội dung trang.

## Tự áp quy tắc UI vào gallery (2026-11-30)
- Địa chỉ: mỗi trang có `#<id>`, tab có `#<tab>`; Back quay đúng trang trước, link chép ra mở đúng trang (`url-keeps-state`). Logic ở `persist.ts` (`syncHash`) và `App.tsx` (`fromHash` đọc trước lần vẽ đầu).
- Trang quy tắc màn ≥1400px: cột chữ 1040px + cột phụ dính "Trên trang này / Liên quan / Nguồn" (`readable-line-length`, phương án 2A). Màn hẹp thì cột phụ xuống dưới.
- Bảng góp ý: nút "Gửi góp ý" luôn hiện, khoá kèm bong bóng nói thiếu gì (1A); bộ đếm ký tự từ 750/1000; đóng khi đang viết dở thì hỏi; báo xong tự tắt sau 8 giây, báo lỗi ở lại kèm "Thử lại"; nút đang ghi hiện "Đang ghi…".
- 320px: không cuộn ngang; khung demo thu 0.7, thanh duyệt bỏ phím tắt.
