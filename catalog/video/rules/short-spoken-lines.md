---
id: short-spoken-lines
name_vi: "Lời đọc mỗi cảnh 1–2 câu, viết để nói"
rule: "Lời đọc mỗi cảnh 1–2 câu ngắn (mỗi câu ≤ 15 từ), viết để nói (video dài 3–15 phút: 1–3 câu)."
short: "Lời đọc mỗi cảnh 1–2 câu ngắn (mỗi câu ≤ 15 từ), viết để nói; video dài 1–3 câu."
group: script
kind: content
strength: should
origin: user
quote: "Lời đọc cảnh một. 1–2 câu ngắn, viết để nói."
components: [narration, captions]
interaction: static
demo: false
related: [long-video-chapters]
status: approved
review_note: ""
---
## Quy tắc
- Mỗi cảnh 1–2 câu ngắn; câu ngắn là ≤ 15 từ. _(Claude đề xuất, người dùng đã duyệt.)_
- Viết để nói: câu nghe một lần là hiểu.
- **Ngắn nhưng đủ ý**: mỗi lời khuyên nói được **làm gì** và **vì sao** (thêm ví dụ khi cần), không rút thành mệnh lệnh cụt. Thiếu chỗ thì thêm cảnh, không bỏ lý do; độ dài video theo nội dung.
- Bị chê "nhanh quá", "cụt": xem lời đọc có thiếu ý không trước khi giảm tốc độ đọc.
- Video dài 3–15 phút: mỗi cảnh 1–3 câu.

## Vì sao
Lời đọc chỉ được nghe một lần và hiện thành phụ đề từng câu, nên câu ngắn dễ nghe và phụ đề không đứng quá lâu. _(Lý do do Claude diễn giải; nguồn chưa ghi.)_

## Sai và đúng
**Sai:** Một cảnh có một câu 30 từ: "Với công thức kem muối được nghiên cứu kỹ lưỡng trong nhiều tháng, kết hợp cùng hạt Robusta rang mộc, chúng tôi mang đến…"
**Đúng:** "Kem muối béo nhẹ. Hạt Robusta đậm vị."
**Tại sao khác:** Bản đúng là hai câu ngắn nghe một lần là nhớ; bản sai là câu dài phải đọc lại mới hiểu.

## Ngoại lệ
- Video dài 3–15 phút: 1–3 câu mỗi cảnh.

## Cách kiểm
- Đếm câu trong mỗi `## sNN` của `script.md`, và đếm từ từng câu (≤ 15).
- Mỗi lời khuyên trong lời đọc: tìm được phần "làm gì" và phần "vì sao".
