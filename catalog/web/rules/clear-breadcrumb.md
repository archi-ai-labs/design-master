---
id: clear-breadcrumb
name_vi: Breadcrumb rõ ràng, có lối quay lại
rule: "Breadcrumb là một hàng có dấu phân cách > rõ và dấu hiệu quay lại. Không phải các dòng chữ xám chồng lên nhau."
short: "Breadcrumb là một hàng có dấu phân cách > rõ và dấu hiệu quay lại, không phải các dòng chữ xám chồng nhau."
group: hierarchy
kind: pattern
strength: must
origin: user
components: [navigation, page]
interaction: static
related: [home-link-distinct, key-control-prominent, stack-push-slide]
status: approved
review_note: ""
sources:
  - { title: "WAI-ARIA APG — Breadcrumb pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/breadcrumb/" }
---
## Quy tắc
Trang con (chi tiết bài, chi tiết chiến dịch) có breadcrumb ở đầu trang:
- **một hàng ngang**, các cấp nối bằng dấu phân cách **`>`** rõ ràng;
- có **dấu hiệu quay lại**: nút ‹ ở đầu hàng, đưa về cấp cha gần nhất, có `aria-label` ("Quay lại Chiến dịch Tết");
- các cấp cha là link; cấp cuối là trang hiện tại, không phải link, có `aria-current="page"`;
- cấu trúc: `<nav aria-label="Đường dẫn trang">` chứa `<ol>`; dấu `>` có `aria-hidden="true"`.

Không xếp các cấp cha thành nhiều dòng chữ xám chồng lên nhau phía trên tiêu đề.

## Vì sao
Breadcrumb trả lời hai câu: "mình đang ở đâu" và "quay về bằng cách nào". Các dòng xám chồng nhau không trả lời được câu nào: không có dấu `>` thì không thấy cấp nào chứa cấp nào, chữ xám không gạch chân thì không biết bấm được, và không có nút quay lại thì người dùng phải đoán dòng nào là cấp cha gần nhất. Một hàng có `>` thì đọc được như một đường đi từ trái sang phải.

## Sai và đúng
**Sai:** Phía trên tiêu đề "Bài ra mắt khoá học" là hai dòng xám nhỏ "Bee Center" và "Chiến dịch Tết", chồng lên nhau, không có dấu phân cách, không có nút quay lại.
**Đúng:** Một hàng "‹ Bee Center > Chiến dịch Tết > Bài ra mắt khoá học". Nút ‹ quay về Chiến dịch Tết, hai cấp cha là link gạch chân, trang hiện tại đậm và không bấm được.
**Tại sao khác:** Nhìn một lần là thấy đường đi và vị trí hiện tại. Lối quay lại nằm ở chỗ quen thuộc (đầu hàng, mũi tên trái).

## Ngoại lệ
- Trang cấp cao nhất (Tổng quan, Lịch đăng) không cần breadcrumb, vì sidebar đã cho biết vị trí.
- Màn hẹp, đường dẫn dài: rút gọn các cấp giữa thành "…" (bấm để mở), nhưng giữ nút quay lại, cấp cha gần nhất và trang hiện tại.

## Cách kiểm
- Mỗi trang con có breadcrumb một hàng, có `>` giữa các cấp và nút quay lại ở đầu.
- Trình đọc màn hình: đọc ra vùng điều hướng "Đường dẫn trang", danh sách các cấp, cấp cuối là "trang hiện tại"; không đọc dấu `>`.
- Bấm nút quay lại: về đúng cấp cha gần nhất.
