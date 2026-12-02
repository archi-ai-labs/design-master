---
id: chart-direct-labels
name_vi: Ghi nhãn ngay trên đường, cột
rule: "Biểu đồ nhiều chuỗi ghi tên chuỗi ngay cạnh đường hoặc cột của nó, cùng màu, thay cho chú giải đặt xa. Chỉ dùng chú giải khi nhãn trực tiếp không đặt vừa."
short: "Biểu đồ nhiều chuỗi ghi tên chuỗi ngay cạnh đường/cột của nó, cùng màu; chỉ dùng chú giải khi nhãn trực tiếp không vừa."
group: data
kind: guideline
strength: should
origin: proposed
components: [chart]
interaction: static
related: [not-color-alone, bar-axis-from-zero, analytics-order, alt-text-for-meaning, no-fake-numbers, chart-draw-in, bar-morph-update]
status: approved
review_note: ""
sources:
  - { title: "NN/g — Clutter-Free: One of the 3 Cs for Better Charts", url: "https://www.nngroup.com/articles/clutter-charts/" }
  - { title: "ONS Service Manual — Chart elements: legends and direct labelling", url: "https://service-manual.ons.gov.uk/data-visualisation/build-specifications/chart-elements" }
---
## Quy tắc
- Biểu đồ đường: tên chuỗi đặt ở **cuối mỗi đường**, cùng màu với đường, chữ đậm vừa.
- Biểu đồ cột nhóm hoặc cột chồng: tên nhóm ghi ngay trên hoặc trong đoạn cột, hoặc dưới trục nếu mỗi cột là một nhóm.
- Biểu đồ một chuỗi: không có chú giải; tên chuỗi nằm ở tiêu đề biểu đồ.
- Nhãn trực tiếp chồng lên nhau (đường sát nhau, quá nhiều chuỗi): dời nhãn theo chiều dọc cho khỏi chồng; không được thì dùng chú giải đặt **sát biểu đồ**, thứ tự khớp thứ tự đường từ trên xuống.
- Biểu đồ vẫn có văn bản thay thế nêu xu hướng chính (xem `alt-text-for-meaning`).
- Số trên biểu đồ trong minh hoạ vẫn theo `no-fake-numbers`; quy tắc này nói về biểu đồ dữ liệu thật.

## Vì sao
Chú giải bắt mắt nhảy qua lại giữa đường và ô chú giải để ghép màu với tên, còn nhãn đặt ngay trên đường thì đọc một lần là xong. NN/g chỉ ra người mù màu khó ghép màu đường với màu trong chú giải; nhãn trực tiếp bỏ hẳn bước ghép đó. Hướng dẫn biểu đồ của ONS cũng ưu tiên nhãn trực tiếp và chỉ dùng chú giải khi không đặt vừa.

## Sai và đúng
**Sai:** Biểu đồ "Lượt xem theo tuần" có ba đường TikTok, Facebook, YouTube. Tên kênh nằm ở chú giải chấm màu phía dưới; muốn biết đường nào là kênh nào phải ghép màu.
**Đúng:** Cùng biểu đồ, cùng số ví dụ. Tên kênh ghi ở cuối mỗi đường, cùng màu đường. Không còn chú giải.
**Tại sao khác:** Mắt đọc tên ngay tại chỗ có dữ liệu, không phải nhớ màu nào là kênh nào. Ai không phân biệt được tím với xanh vẫn đọc đúng.

## Ngoại lệ
- Biểu đồ tròn, vành khuyên trên màn hẹp: nhãn không đặt vừa thì dùng chú giải sát biểu đồ.
- Quá nhiều chuỗi để nhãn đặt vừa: cân nhắc tách thành nhiều biểu đồ nhỏ, hoặc làm nổi một chuỗi và để các chuỗi khác xám.

## Cách kiểm
- Mở mọi biểu đồ nhiều chuỗi: mỗi đường hoặc nhóm cột có tên ngay cạnh nó.
- Chuyển ảnh chụp màn hình sang đen trắng: vẫn biết đường nào là kênh nào.
- Có chú giải thì xem nó có thật cần không (nhãn trực tiếp có chồng nhau không), và nó nằm sát biểu đồ.
