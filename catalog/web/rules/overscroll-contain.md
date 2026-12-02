---
id: overscroll-contain
name_vi: Cuộn trong dialog, drawer không kéo trang phía sau
rule: "Vùng cuộn bên trong dialog, drawer, bottom sheet, menu thả xuống đặt overscroll-behavior: contain, để cuộn tới cuối vùng đó không làm trang phía sau cuộn theo."
short: "Vùng cuộn trong dialog, drawer, bottom sheet, menu thả xuống đặt `overscroll-behavior: contain`."
group: mobile
kind: guideline
strength: should
origin: proposed
components: [modal, sheet, popover, list]
interaction: tap
related: [detail-in-drawer, entry-form-in-dialog, custom-dropdown, long-list-keeps-place, bottom-sheet-drag, drawer-slide, pull-to-refresh]
autoplay:
  - [wait, 500]
  - [scroll, "[data-sheet-list]", "end", 1000]
  - [wait, 1600]
  - [scroll, "[data-sheet-list]", "start", 600]
  - [wait, 500]
status: approved
review_note: ""
verified_at: 2026-12-01
sources:
  - { title: "Vercel Web Interface Guidelines (commit 434b7f9)", url: "https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/AGENTS.md" }
  - { title: "MDN — overscroll-behavior", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overscroll-behavior" }
---
## Quy tắc
- Phần tử cuộn bên trong lớp phủ (dialog, drawer, bottom sheet, menu dropdown dài, danh sách gợi ý) đặt `overscroll-behavior: contain`.
- Đặt trên chính phần tử có `overflow: auto` của lớp phủ, không đặt trên `html` hay `body` của trang.
- Quy tắc này chỉ chặn cuộn **lan ra** khi chạm cuối vùng; không khoá cuộn của trang. Drawer không modal theo `detail-in-drawer` vẫn để danh sách phía sau cuộn được khi con trỏ ở danh sách.
- Danh sách tự viết kéo để tải lại (`pull-to-refresh`) cũng dùng `overscroll-behavior-y: contain` để tắt kéo tải lại của trình duyệt.
- Không dùng `none` khi chỉ cần chặn lan: `contain` vẫn giữ hiệu ứng nảy quen thuộc ở mép.

## Vì sao
Cuộn hết danh sách trong drawer rồi cuộn tiếp thì trang phía sau trượt đi, nên đóng drawer xong người dùng mất chỗ đang xem. MDN gọi hiện tượng này là cuộn lan (scroll chaining): vùng cuộn trong dialog chạm mép thì trang bên dưới bắt đầu cuộn. Với `contain`, cuộn dừng ở mép vùng đó, trang phía sau đứng yên.

## Sai và đúng
**Sai:** Trang "Lịch đăng" mở bottom sheet "Chọn lớp học" có danh sách 8 lớp. Cuộn danh sách tới lớp cuối rồi cuộn tiếp: danh sách bài phía sau trượt theo, dòng "Trang phía sau đã cuộn theo" hiện ra.
**Đúng:** Cùng sheet, danh sách đặt `overscroll-behavior: contain`. Cuộn tới lớp cuối rồi cuộn tiếp: chỉ danh sách lớp dừng ở cuối, danh sách bài phía sau đứng yên.
**Tại sao khác:** Đóng sheet là thấy lại đúng chỗ đang xem. Bản Sai trong demo mô phỏng cuộn lan khi danh sách chạm cuối; cuộn bằng chuột hay ngón tay thật cho cùng kết quả.

## Ngoại lệ
- Vùng cuộn nằm giữa trang mà người dùng muốn cuộn liền mạch (bảng dài có thanh cuộn ngang): giữ mặc định.

## Cách kiểm
- Mở từng dialog, drawer, sheet, menu dài; cuộn tới cuối danh sách bên trong rồi cuộn tiếp: trang phía sau không nhúc nhích.
- Làm lại trên điện thoại thật bằng ngón tay: không bị tải lại trang khi kéo xuống ở đầu danh sách.
- DevTools: phần tử cuộn của lớp phủ có `overscroll-behavior: contain`.
- Đóng lớp phủ: trang phía sau ở đúng vị trí như trước khi mở.
