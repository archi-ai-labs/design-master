---
id: separate-staff-login
name_vi: Nhân sự và khách đăng nhập ở hai cổng riêng
rule: "Sản phẩm có cả nhân sự (quản trị, nhân viên) và khách thì mỗi bên một trang đăng nhập và một phiên riêng (vd. /login, /admin/login); trang công khai không có link sang cổng nhân sự. Hỏi ngay từ đầu ai tạo tài khoản quản trị đầu tiên."
short: "Nhân sự, khách: hai cổng đăng nhập, hai phiên; trang công khai không link quản trị; hỏi sớm ai tạo admin đầu tiên."
group: page
kind: pattern
strength: must
origin: user
quote: "Admin và User đi cùng 1 cổng tôi thấy k hợp lý"
components: [page, input, navigation]
interaction: static
related: [password-manager-friendly, disabled-explains-why, newcomer-guide]
status: approved
review_note: ""
sources: []
---
## Quy tắc
- Khách (phụ huynh, học viên, người mua) đăng nhập ở trang công khai, vd. `/login`.
- Nhân sự (quản trị, giáo viên, nhân viên) đăng nhập ở một cổng riêng, vd. `/admin/login`, có tiêu đề nói rõ đây là cổng nhân sự.
- Hai cổng có **phiên riêng**: cookie hay token khác tên, thời hạn đặt riêng; đăng nhập bên này không tự vào được bên kia.
- Trang công khai (trang chủ, header, footer, trang đăng nhập của khách) không có link, nút hay ô chọn vai trò dẫn tới cổng nhân sự. Nhân sự lưu địa chỉ cổng của mình.
- Không gộp hai bên thành một form có ô chọn "Khách / Quản trị".
- Ngay khi bắt đầu dự án, hỏi người dùng: ai tạo tài khoản quản trị đầu tiên (lệnh tạo sẵn, lời mời qua email, trang cài đặt chạy một lần) và nhân sự mới được thêm thế nào. Cổng nhân sự không có đăng ký tự do.
- Form ở cả hai cổng vẫn hợp với trình quản lý mật khẩu (`password-manager-friendly`).

## Vì sao
Chung một cổng thì khách thấy lối vào quản trị, dễ chọn nhầm vai trò, và một lỗi phân quyền ở phía khách có thể mở ra trang quản trị. Tách trang và phiên thì màn của khách gọn hơn, nhân sự biết rõ mình đang ở khu làm việc, và lỗi ở một bên không lan sang bên kia. Ai tạo tài khoản quản trị đầu tiên quyết cách dựng cả hệ thống tài khoản, nên hỏi muộn là phải làm lại.

## Sai và đúng
**Sai:** Một trang công khai Bee Center. Header có link "Quản trị"; thẻ đăng nhập có ô chọn "Phụ huynh / Quản trị" phía trên hai ô Email và Mật khẩu.
**Đúng:** Hai màn cạnh nhau. Màn trái là trang công khai `/login`: header chỉ có "Khoá học", thẻ "Phụ huynh đăng nhập" có Email và Mật khẩu. Màn phải là trang riêng `/admin/login` tiêu đề "Cổng nhân sự", có ô và nút đăng nhập của riêng nó.
**Tại sao khác:** Khách không còn thấy lối vào quản trị hay ô chọn vai trò, còn nhân sự vào đúng cổng của mình với phiên tách biệt.

## Ngoại lệ
- Sản phẩm chỉ có một loại người dùng (chỉ khách, hoặc công cụ nội bộ chỉ có nhân sự): một trang đăng nhập.
- Khách có nhiều vai trò cùng loại (phụ huynh và học viên, người mua và người bán): một cổng khách, chia quyền sau khi đăng nhập. Quy tắc chỉ tách nhân sự khỏi khách.

## Cách kiểm
- Liệt kê các loại người dùng của sản phẩm: có cả nhân sự và khách thì có hai đường dẫn đăng nhập khác nhau.
- Đăng nhập ở cổng khách rồi mở cổng nhân sự: vẫn phải đăng nhập lại.
- Tìm chữ "Quản trị", "Admin", đường dẫn `/admin` trong trang chủ, header, footer, trang đăng nhập của khách: không có chỗ nào.
- Trang đăng nhập không có ô chọn vai trò khách hay nhân sự.
- Hỏi và ghi lại trong DESIGN.md hay tài liệu dự án: ai tạo tài khoản quản trị đầu tiên, nhân sự mới được thêm thế nào.
