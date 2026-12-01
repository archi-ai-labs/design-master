---
id: chart-draw-in
name: Chart draw-in
name_vi: Vẽ đường biểu đồ khi tải
category: data
purpose: [comprehension, hierarchy]
components: [chart]
platforms: [web-desktop, web-mobile, ios, android]
intensity: moderate
cost: low
a11y_risk: low
systems:
  saas: { fit: restrained, note: "Chỉ lần tải đầu của biểu đồ chính. Đổi bộ lọc/khoảng thời gian thì chuyển trực tiếp hoặc morph, không vẽ lại từ đầu." }
  marketing: { fit: recommended, note: "Biểu đồ minh hoạ tăng trưởng khi cuộn tới: vẽ từ trái sang phải kể câu chuyện theo thời gian." }
  ecommerce: { fit: restrained, note: "Biểu đồ lịch sử giá, nếu có. Vẽ nhanh (dur.lg), không bắt người mua chờ." }
  fintech: { fit: restrained, note: "Biểu đồ danh mục lần đầu mở, ≤dur.lg. Không vẽ lại khi giá realtime cập nhật; đường đang vẽ dở dễ bị đọc nhầm là dữ liệu bị cắt." }
params:
  duration: "Đường: dur.xl (700ms) lần tải đầu, dur.lg (400ms) cho app làm việc. Vùng tô: dur.md, trễ dur.lg"
  easing: "ease.standard (vẽ tại chỗ, đều)"
  other: "pathLength 0 → 1 trên motion.path; điểm cuối hiện khi đường chạm tới; lưới và trục tĩnh"
reduced_motion: "Không vẽ nét: cả đường fade opacity trong dur.md."
interaction: auto
related: [svg-path-draw, bar-morph-update, number-ticker, bar-axis-from-zero, chart-direct-labels]
status: approved
review_note: ""
sources:
  - { title: "Motion — SVG animation (pathLength)", url: "https://motion.dev/docs/react-svg-animation" }
  - { title: "Apple HIG — Charts", url: "https://developer.apple.com/design/human-interface-guidelines/charts" }
  - { title: "Carbon — Data visualization", url: "https://carbondesignsystem.com/data-visualization/getting-started/" }
---

## Là gì
Đường của line chart được "vẽ" từ trái sang phải khi biểu đồ xuất hiện lần đầu. Vùng tô và chấm giá trị hiện tại xuất hiện sau khi đường tới nơi.

## So với bản thuần
**Bản thuần:** Biểu đồ hiện nguyên vẹn ngay. Người xem phải tự quét toàn bộ hình dạng và tự tìm điểm bắt đầu, điểm kết thúc.

**Có hiệu ứng:** Đường chạy theo trục thời gian. Mắt bị dẫn đi từ tuần 1 tới tuần 10, kết thúc ở chấm giá trị hiện tại.

**Tại sao khác:**
- *Dẫn thứ tự đọc:* line chart đọc theo trục x. Vẽ theo đúng chiều đó biến hình dạng tĩnh thành một câu chuyện có đầu, có cuối, và kết thúc đúng chỗ quan trọng nhất (giá trị hiện tại).
- *Khung tham chiếu đứng yên:* lưới và trục có sẵn, chỉ dữ liệu chuyển động. Người xem biết cái gì là dữ liệu, cái gì là khung.
- *Chi phí:* trong 700ms, biểu đồ chưa đầy đủ. Người cần đọc số ngay phải chờ; người quay lại biểu đồ lần thứ 20 trong ngày không được lợi gì.

**Khi bản thuần tốt hơn:** Dashboard người dùng mở nhiều lần mỗi ngày; đổi filter/khoảng thời gian (vẽ lại từ 0 làm mất so sánh với trạng thái trước, dùng morph); dữ liệu realtime; biểu đồ nhỏ (sparkline) trong bảng; khi có nhiều biểu đồ trên cùng màn hình cùng vẽ.

## Khi dùng / khi tránh
- **Dùng:** biểu đồ chính của trang khi tải lần đầu, biểu đồ kể chuyện trên landing/báo cáo.
- **Tránh:** mỗi lần đổi filter; nhiều biểu đồ vẽ đồng thời; sparkline; biểu đồ cột (dùng bar-morph-update); dữ liệu stream.

## Thông số
- `motion.path` với `initial={{ pathLength: 0 }}` → `animate={{ pathLength: 1 }}`. Motion tự xử lý stroke-dasharray.
- 400-700ms. Dài hơn biến biểu đồ thành màn trình diễn.
- ease.standard: đường đi đều, không tăng tốc giữa chừng (tăng tốc làm phần giữa trông "dốc hơn").
- Vùng tô (area) xuất hiện sau, bằng opacity: nếu tô cùng lúc, hình dạng bị lộ trước khi đường tới.
- Nhãn `aria-label` mô tả xu hướng trên `svg`: animation không mang thông tin cho screen reader.

## Lỗi thường gặp
- Vẽ lại từ 0 mỗi lần re-render (thiếu `initial` ổn định, hoặc `key` đổi theo filter).
- Đường có nhiều đoạn (gap dữ liệu) vẽ bằng nhiều path cùng lúc: các đoạn chạy song song, mất chiều thời gian.
- Animate `d` giữa 2 bộ dữ liệu khác số điểm: méo hình. Cần cùng số điểm hoặc thư viện nội suy.
- Tooltip hoạt động trong lúc đường chưa vẽ tới: hover vào vùng trống vẫn ra số.

## Ghi chú nền tảng
- **iOS:** Swift Charts có animation sẵn khi dữ liệu đổi; draw-in tuỳ chỉnh bằng `trim(from:to:)`.
- **Android:** Compose dùng `PathMeasure` + `getSegment` theo tiến độ.
- **Web:** thư viện chart (Recharts, ECharts) có animation riêng; tắt nó hoặc thống nhất token, đừng để 2 hệ thống easing.
