<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# honest-charts — Biểu đồ không gây hiểu lầm
Bảng & số liệu · Hướng dẫn sử dụng (usage guideline) · nên

> Trục biểu đồ cột bắt đầu từ 0. Tên chuỗi ghi ngay cạnh đường hoặc cột; chỉ dùng chú giải khi không đặt vừa.

- **Liên quan:** `numbers-right-aligned`, `analytics-order`, `no-fake-numbers`, `chart-draw-in`, `bar-morph-update`, `not-color-alone`, `alt-text-for-meaning`


- **Code và lý do từng phần:** `references/rules/bar-axis-from-zero.md` (nên), `references/rules/chart-direct-labels.md` (nên)

## Quy tắc
**1. Trục biểu đồ cột bắt đầu từ 0** (nên)

- Biểu đồ cột và thanh: trục giá trị **bắt đầu từ 0**, không cắt, không gãy trục.
- Khác biệt giữa các cột quá nhỏ để nhìn thấy khi bắt đầu từ 0: đổi sang biểu đồ điểm (dot plot) hoặc đường, hoặc hiện mức chênh lệch thành một biểu đồ riêng. Không cắt trục cột.
- Biểu đồ đường và biểu đồ phân tán được phép bắt đầu trên 0 khi cần để thấy xu hướng; khi đó trục phải đánh số rõ để người đọc thấy không phải từ 0.
- Số trên biểu đồ trong minh hoạ vẫn theo `no-fake-numbers`; quy tắc này nói về biểu đồ dữ liệu thật.

**2. Ghi nhãn ngay trên đường, cột** (nên)

- Biểu đồ đường: tên chuỗi đặt ở **cuối mỗi đường**, cùng màu với đường, chữ đậm vừa.
- Biểu đồ cột nhóm hoặc cột chồng: tên nhóm ghi ngay trên hoặc trong đoạn cột, hoặc dưới trục nếu mỗi cột là một nhóm.
- Biểu đồ một chuỗi: không có chú giải; tên chuỗi nằm ở tiêu đề biểu đồ.
- Nhãn trực tiếp chồng lên nhau (đường sát nhau, quá nhiều chuỗi): dời nhãn theo chiều dọc cho khỏi chồng; không được thì dùng chú giải đặt **sát biểu đồ**, thứ tự khớp thứ tự đường từ trên xuống.
- Biểu đồ vẫn có văn bản thay thế nêu xu hướng chính (xem `alt-text-for-meaning`).
- Số trên biểu đồ trong minh hoạ vẫn theo `no-fake-numbers`; quy tắc này nói về biểu đồ dữ liệu thật.

## Vì sao
Người xem tin vào độ dài cột trước khi đọc con số.

## Sai và đúng
**Sai:** Trục bắt đầu từ 90 nên tháng 12 trông cao gấp bốn tháng 11, thật ra chỉ hơn 6,5%. Tên tháng nằm tận chú giải.
**Đúng:** Trục bắt đầu từ 0, hai cột cao gần bằng nhau như thật, tên tháng ghi ngay dưới cột.
**Tại sao khác:** Hình và số nói cùng một điều, không phải dò chú giải.

## Ngoại lệ
**1. Trục biểu đồ cột bắt đầu từ 0** (nên)

- Giá trị có thể âm (lãi, lỗ, chênh lệch): trục vẫn đi qua 0, cột âm vẽ xuống dưới đường 0.
- Thang không có điểm 0 tự nhiên (nhiệt độ °C, năm): không vẽ bằng cột; dùng đường hoặc điểm.

**2. Ghi nhãn ngay trên đường, cột** (nên)

- Biểu đồ tròn, vành khuyên trên màn hẹp: nhãn không đặt vừa thì dùng chú giải sát biểu đồ.
- Quá nhiều chuỗi để nhãn đặt vừa: cân nhắc tách thành nhiều biểu đồ nhỏ, hoặc làm nổi một chuỗi và để các chuỗi khác xám.

## Cách kiểm
**1. Trục biểu đồ cột bắt đầu từ 0** (nên)

- Mở mọi biểu đồ cột, thanh: giá trị nhỏ nhất trên trục là 0.
- Đo bằng mắt: cột có giá trị gấp đôi thì dài gấp đôi.
- Tìm cấu hình thư viện biểu đồ: không có `min`, `domain` hay `beginAtZero: false` đặt trục cột trên 0.

**2. Ghi nhãn ngay trên đường, cột** (nên)

- Mở mọi biểu đồ nhiều chuỗi: mỗi đường hoặc nhóm cột có tên ngay cạnh nó.
- Chuyển ảnh chụp màn hình sang đen trắng: vẫn biết đường nào là kênh nào.
- Có chú giải thì xem nó có thật cần không (nhãn trực tiếp có chồng nhau không), và nó nằm sát biểu đồ.

Nguồn: [ONS Service Manual — Simple comparisons: Bar chart](https://service-manual.ons.gov.uk/data-visualisation/chart-types/bar-charts) · [ONS Service Manual — Chart details: Axes and gridlines](https://service-manual.ons.gov.uk/data-visualisation/guidance/axes-and-gridlines) · [NN/g — Clutter-Free: One of the 3 Cs for Better Charts](https://www.nngroup.com/articles/clutter-charts/) · [ONS Service Manual — Chart elements: legends and direct labelling](https://service-manual.ons.gov.uk/data-visualisation/build-specifications/chart-elements)
