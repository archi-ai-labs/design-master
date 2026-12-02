---
id: current-location-visible
name_vi: Menu luôn cho biết mình đang ở đâu
rule: "Ở mọi trang, kể cả trang con và trang chi tiết, menu điều hướng đánh dấu đúng một mục: mục của trang này hoặc mục cha chứa nó. Đánh dấu bằng hình (theo selected-is-neutral) và aria-current."
short: "Mọi trang, kể cả trang con/chi tiết, menu đánh dấu đúng một mục (của trang hoặc mục cha) bằng hình và `aria-current`."
group: hierarchy
kind: pattern
strength: should
origin: proposed
components: [navigation, page]
interaction: static
related: [selected-is-neutral, home-link-distinct, clear-breadcrumb, page-title-matches-nav, tab-indicator-shared]
status: approved
review_note: ""
sources:
  - { title: "NN/g — Navigation: You Are Here", url: "https://www.nngroup.com/articles/navigation-you-are-here/" }
  - { title: "W3C WAI Tutorials — Menu Structure: indicate the current item", url: "https://www.w3.org/WAI/tutorials/menus/structure/" }
  - { title: "MDN — aria-current", url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-current" }
---
## Quy tắc
- Mọi trang có đúng **một** mục menu được đánh dấu "đang ở đây", ở mỗi cấp menu.
- Trang khớp đúng một mục menu: mục đó có `aria-current="page"`.
- Trang con, trang chi tiết (vd. `/campaigns/lunar-new-year-2026`): đánh dấu mục cha "Chiến dịch" với `aria-current="true"`. So khớp theo tiền tố đường dẫn, không so khớp tuyệt đối.
- Cách nhấn mạnh (nền, độ đậm, màu) theo `selected-is-neutral`; quy tắc này chỉ yêu cầu dấu đó luôn có mặt.
- Mục đang chọn vẫn là link bấm được (về trang gốc của mục đó).

## Vì sao
Người dùng hay vào thẳng trang con từ link chia sẻ, thông báo hay kết quả tìm kiếm, và việc đầu tiên họ cần là biết mình đang ở khu nào. Menu không sáng mục nào ở trang chi tiết làm họ mất phương hướng, chính lúc họ ở sâu nhất. Trình đọc màn hình chỉ biết mục hiện tại khi có `aria-current`.

## Sai và đúng
**Sai:** Đang xem trang con "Chiến dịch Tết 2026". Code chỉ đánh dấu khi đường dẫn khớp tuyệt đối, nên sidebar không có mục nào được nhấn.
**Đúng:** Cùng trang. Mục "Chiến dịch" có nền xám đậm hơn một bậc, icon và chữ đậm, mang `aria-current="true"`.
**Tại sao khác:** Nhìn sidebar là biết ngay mình đang trong khu Chiến dịch, và bấm vào đó là về danh sách chiến dịch. Bản Sai bỏ người dùng lơ lửng ở đúng trang sâu nhất.

## Ngoại lệ
- Trang không thuộc mục menu nào (trang lỗi, trang đăng nhập): không đánh dấu mục nào là đúng.
- Link về trang chủ / workspace cấp cao nhất theo `home-link-distinct`, không tính là một mục menu thường.
- Tab trong trang dùng `aria-selected`, không dùng `aria-current`.

## Cách kiểm
- Mở từng mục menu: mục đó được nhấn, có `aria-current="page"`.
- Mở một trang chi tiết bằng cách dán thẳng URL: mục cha vẫn được nhấn, có `aria-current="true"`.
- Trên mỗi trang, đếm mục có `aria-current` trong mỗi menu: đúng một.
