---
id: sidebar-app-nav
name_vi: Menu chính của app nằm dọc bên trái
rule: "App đã đăng nhập: menu chính dọc bên trái trên máy tính; màn vừa thu thành cột hẹp, icon trên, nhãn ngắn dưới. Điện thoại dùng thanh dưới đáy tối đa 5 mục, mục còn lại vào ô Thêm. Không dàn menu thành hàng chữ ngang trên đầu."
short: "App đã đăng nhập: menu dọc bên trái, màn vừa là cột icon hẹp; điện thoại: thanh đáy tối đa 5 mục + Thêm."
group: hierarchy
kind: pattern
strength: must
origin: user
quote: "Tại sao bạn cứ thích để menu dạng liệt kê ngang như thế"
components: [navigation, page]
interaction: static
related: [clear-page-regions, no-vertical-text-labels, current-location-visible, consistent-placement, icon-first, touch-target-size]
status: approved
review_note: ""
---
## Quy tắc
- Menu chính (các khu của app) là một cột bên trái, mỗi mục một dòng: icon rồi tới chữ.
- Màn vừa (máy tính bảng, cửa sổ hẹp): cột hẹp, icon ở trên, nhãn ngắn nằm ngang bên dưới.
- Điện thoại: ẩn cột, dùng **thanh dưới đáy**: tối đa 5 ô, mỗi ô icon kèm tên ngắn. Có hơn 5 mục thì 4 mục đầu nằm trên thanh, ô thứ năm là "Thêm", mở danh sách dọc các mục còn lại trượt từ đáy lên.
- Phần mở thêm ("Thêm", hay khung menu thả xuống nếu một màn cần) là khung nhỏ cạnh nút bấm hoặc trượt từ đáy lên, không phủ kín màn hình.
- Thứ tự và tên mục giống nhau ở mọi cỡ màn (`consistent-placement`): thanh đáy giữ đúng thứ tự của cột, chỉ dồn các mục cuối vào "Thêm".
- Tab cấp hai bên trong một trang (vd. Hồ sơ, Bảo mật) vẫn được nằm ngang.

## Vì sao
Hàng chữ ngang trên đầu chỉ chứa được vài mục: thêm mục hoặc màn hẹp lại là tràn, xuống dòng hay phải giấu bớt, và người dùng mất chỗ quen. Cột dọc thêm mục không vỡ và đọc lướt từ trên xuống được. Trên điện thoại, ngón cái với tới đáy màn dễ hơn đầu màn, và thanh đáy có số ô cố định nên không tràn: mục thứ sáu trở đi vào "Thêm" thay vì làm vỡ hàng.

## Sai và đúng
**Sai:** Khu thành viên dàn năm mục menu thành một hàng ngang trên đầu. Hàng tràn xuống dòng thứ hai và đẩy nội dung xuống.
**Đúng:** Cùng năm mục đó xếp thành cột hẹp bên trái, icon trên, nhãn ngắn dưới. Nội dung bắt đầu ngay từ đầu trang.
**Tại sao khác:** Menu không còn tranh chỗ theo chiều cao với nội dung, và thêm mục chỉ làm cột dài ra.

## Ngoại lệ
- Trang công khai (trang giới thiệu, blog, landing): menu ngang trên đầu là bình thường.
- Tab cấp hai trong một trang không phải menu chính, theo `no-vertical-text-labels`.

## Cách kiểm
- Mở app ở 1440 và 768 px: menu chính xếp dọc bên trái. Ở 390 px: thanh dưới đáy, không quá 5 ô, mỗi ô có icon và tên.
- Thêm thử hai mục menu: cột dọc chỉ dài ra; trên điện thoại hai mục mới vào "Thêm", không mục nào biến mất.
- Mở "Thêm": khung mở ra không phủ kín màn hình, Esc hoặc bấm ra ngoài thì đóng, focus về nút vừa bấm.
- So thứ tự và tên mục ở ba cỡ màn: giống nhau.
