---
id: analytics-order
name_vi: Trang phân tích sắp theo độ quan trọng
rule: "Trang phân tích sắp từ trên xuống theo độ quan trọng: insight → số chính → biểu đồ chính → phân rã → chi tiết/bảng."
short: "Trang phân tích xếp từ trên xuống: insight → số chính → biểu đồ chính → phân rã → chi tiết/bảng."
group: page
kind: pattern
strength: must
origin: user
components: [page, chart, list]
interaction: static
demo: true
related: [hide-empty-sections, tab-own-content, entry-form-in-dialog]
status: approved
review_note: ""
sources:
  - { title: "NN/g — Inverted Pyramid: Writing for Comprehension", url: "https://www.nngroup.com/articles/inverted-pyramid/" }
---
## Quy tắc
Mọi trang phân tích (báo cáo, tổng quan, tăng trưởng, kênh) xếp khối theo đúng thứ tự:
1. **Insight:** một câu kết luận chính, điều đáng biết nhất của giai đoạn này.
2. **Số chính:** vài chỉ số chủ chốt (KPI), mỗi số một ô.
3. **Biểu đồ chính:** một biểu đồ cho xu hướng quan trọng nhất.
4. **Phân rã:** chia số chính theo kênh, loại bài, chiến dịch.
5. **Chi tiết / bảng:** dữ liệu từng dòng, ở cuối trang.

Khối không có dữ liệu thì bỏ, thứ tự các khối còn lại giữ nguyên (xem `hide-empty-sections`).

## Vì sao
Người mở trang phân tích muốn biết "chuyện gì đang xảy ra" trước, rồi mới tới "bao nhiêu", "theo thời gian ra sao", "do đâu", và cuối cùng là từng dòng để kiểm. Thứ tự này đi từ kết luận xuống bằng chứng, nên người chỉ đọc vài giây vẫn có được ý chính, người cần đào sâu thì cuộn tiếp. Bảng chi tiết để trên đầu bắt mọi người tự rút kết luận từ dữ liệu thô, còn insight nằm cuối thì gần như không ai đọc tới.

## Sai và đúng
**Sai:** Trang "Tuần này" mở đầu bằng bảng bài đăng, rồi tỉ lệ theo kênh, biểu đồ theo ngày, ba ô số chính. Câu nhận định "Video ngắn TikTok kéo hơn nửa lượt xem" nằm cuối cùng.
**Đúng:** Cùng năm khối đó, xếp lại: câu nhận định ở đầu, ba ô số chính, biểu đồ lượt xem theo ngày, tỉ lệ theo kênh, bảng bài đăng ở cuối.
**Tại sao khác:** Câu đầu tiên mắt chạm tới là kết luận, không phải một dòng dữ liệu. Mỗi khối bên dưới giải thích khối bên trên.

## Ngoại lệ
- Trang có mục đích chính là tra cứu từng dòng (danh sách hoá đơn, nhật ký hoạt động) không phải trang phân tích: bảng là nội dung chính, đặt trên.
- Chưa đủ dữ liệu để rút ra insight: bỏ khối insight, bắt đầu từ số chính. Không viết insight chung chung cho có.

## Cách kiểm
- Mở từng trang phân tích, đọc các khối từ trên xuống: thứ tự phải khớp insight → số chính → biểu đồ chính → phân rã → bảng.
- Chỉ nhìn màn hình đầu tiên (không cuộn): phải thấy được insight và số chính.
