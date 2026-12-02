---
id: bar-axis-from-zero
name_vi: Trục biểu đồ cột bắt đầu từ 0
rule: "Trục giá trị của biểu đồ cột (ngang hay dọc) luôn bắt đầu từ 0. Cần phóng to khác biệt nhỏ thì đổi sang biểu đồ điểm hoặc đường, không cắt trục cột."
short: "Trục giá trị biểu đồ cột luôn bắt đầu từ 0; cần phóng khác biệt nhỏ thì đổi sang biểu đồ điểm/đường, không cắt trục."
group: data
kind: guideline
strength: should
origin: proposed
components: [chart]
interaction: static
related: [chart-direct-labels, numbers-right-aligned, analytics-order, no-fake-numbers, chart-draw-in, bar-morph-update]
status: approved
review_note: ""
sources:
  - { title: "ONS Service Manual — Simple comparisons: Bar chart", url: "https://service-manual.ons.gov.uk/data-visualisation/chart-types/bar-charts" }
  - { title: "ONS Service Manual — Chart details: Axes and gridlines", url: "https://service-manual.ons.gov.uk/data-visualisation/guidance/axes-and-gridlines" }
---
## Quy tắc
- Biểu đồ cột và thanh: trục giá trị **bắt đầu từ 0**, không cắt, không gãy trục.
- Khác biệt giữa các cột quá nhỏ để nhìn thấy khi bắt đầu từ 0: đổi sang biểu đồ điểm (dot plot) hoặc đường, hoặc hiện mức chênh lệch thành một biểu đồ riêng. Không cắt trục cột.
- Biểu đồ đường và biểu đồ phân tán được phép bắt đầu trên 0 khi cần để thấy xu hướng; khi đó trục phải đánh số rõ để người đọc thấy không phải từ 0.
- Số trên biểu đồ trong minh hoạ vẫn theo `no-fake-numbers`; quy tắc này nói về biểu đồ dữ liệu thật.

## Vì sao
Mắt so cột bằng chiều dài, nên cột không bắt đầu từ 0 thì tỉ lệ chiều dài nói sai tỉ lệ giá trị. Ba cột 100, 110, 120 trên trục bắt đầu từ 90 trông như cột sau gấp ba cột đầu, dù chỉ hơn 20%. Hướng dẫn biểu đồ của ONS ghi rõ trục cột luôn bắt đầu từ 0, và đổi loại biểu đồ khi cần bắt đầu trên 0. Biểu đồ đường mã hoá bằng vị trí chứ không bằng chiều dài, nên cắt trục ít làm sai hơn.

## Sai và đúng
**Sai:** Biểu đồ "Bài đăng theo kênh" với ba cột 100, 110, 120 trên trục bắt đầu từ 90. Cột Facebook cao gấp ba cột Zalo.
**Đúng:** Cùng ba số, trục bắt đầu từ 0. Ba cột gần bằng nhau, đúng như số liệu: chênh nhau khoảng một phần mười.
**Tại sao khác:** Chiều dài cột tỉ lệ đúng với giá trị, nên ấn tượng đầu tiên của người xem khớp với con số, không phải với cách vẽ trục.

## Ngoại lệ
- Giá trị có thể âm (lãi, lỗ, chênh lệch): trục vẫn đi qua 0, cột âm vẽ xuống dưới đường 0.
- Thang không có điểm 0 tự nhiên (nhiệt độ °C, năm): không vẽ bằng cột; dùng đường hoặc điểm.

## Cách kiểm
- Mở mọi biểu đồ cột, thanh: giá trị nhỏ nhất trên trục là 0.
- Đo bằng mắt: cột có giá trị gấp đôi thì dài gấp đôi.
- Tìm cấu hình thư viện biểu đồ: không có `min`, `domain` hay `beginAtZero: false` đặt trục cột trên 0.
