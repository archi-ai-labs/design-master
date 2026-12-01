---
title: Vì sao có chuyển động — và vì sao bản thuần đôi khi thắng
order: 1
---

# Vì sao có chuyển động

Mọi hiệu ứng trong thư viện phải trả lời được câu: **"So với bản thuần (đổi trạng thái tức thì), người dùng hiểu/cảm nhận thêm được gì?"** Không trả lời được thì đó là trang trí, và trang trí có giá: thời gian chờ, nhiễu thị giác, pin, accessibility.

## 8 việc chuyển động làm được mà bản thuần không làm được

| # | Mục đích (`purpose`) | Cơ chế nhận thức | Bản thuần thiếu gì |
|---|---|---|---|
| 1 | **feedback** | Nhân quả trực tiếp: phản ứng < ~100ms được não gắn với hành động | Người dùng nghi "đã bấm chưa?", bấm lặp |
| 2 | **orientation** | Mô hình không gian: vật đến từ đâu, đi về đâu | Màn hình đổi như cắt phim, mất phương hướng |
| 3 | **continuity** | Object constancy: mắt bám theo một vật thể đang biến đổi | Change blindness, không thấy cái gì vừa đổi |
| 4 | **status** | Cảm nhận thời gian chờ: chờ có tiến triển thấy ngắn hơn chờ tĩnh | Chờ "đứng hình" cảm giác lâu và đáng ngờ |
| 5 | **attention** | Thị giác ngoại vi rất nhạy với chuyển động | Thay đổi quan trọng bị bỏ lỡ |
| 6 | **hierarchy** | Thứ tự xuất hiện = thứ tự đọc | Mọi thứ xuất hiện cùng lúc, ngang hàng |
| 7 | **comprehension** | Thấy *quá trình* thay đổi (A → B), không chỉ kết quả | Chỉ thấy số mới, không thấy tăng hay giảm, bao nhiêu |
| 8 | **delight** | Cá tính, cảm xúc, ký ức thương hiệu | Sản phẩm "đúng" nhưng vô danh |

Mục 1–7 phục vụ **tác vụ**, mục 8 phục vụ **thương hiệu**. SaaS/fintech sống bằng 1–7; landing page có quyền chi tiêu cho 8.

## Bản thuần trông thế nào và tại sao nó "sai"

Có hai kiểu "thuần":

1. **Không chuyển động (instant):** trạng thái đổi trong 1 frame. Nhanh nhất về kỹ thuật, nhưng não phải *tự suy luận* chuyện gì vừa xảy ra. Tức là chi phí chuyển từ máy sang người.
2. **Chuyển động thô (naive):** có animation nhưng `linear`, mọi phần tử cùng nhịp, cùng thời lượng. Trông "cứng, dập, robot":
   - *Linear* không có trong tự nhiên. Vật thật luôn tăng tốc và giảm tốc, nên linear đọc là "máy móc, không trọng lượng".
   - *Mọi phần tử cùng nhịp* (không follow-through, không lệch pha) cho cảm giác như một khối dán. Vật thật có quán tính: phần dẫn đi trước, phần theo đi sau.
   - *Cùng thời lượng cho mọi kích thước*: vật nhỏ trông chậm chạp, vật to trông giật. Thời lượng phải tỉ lệ với kích thước và quãng đường.

Ba sửa lỗi cốt lõi so với bản thô: **easing có chủ đích** (vào decelerate, ra accelerate), **thời lượng theo kích thước** (thang `dur.*`), **nhịp lệch có kiểm soát** (stagger ≤ 50ms/phần tử).

## Khi nào bản thuần thắng

- **Tác vụ lặp lại hàng trăm lần/ngày** (power user, bàn phím): mọi ms animation cộng dồn thành ma sát. Rút ngắn hoặc bỏ.
- **Dữ liệu dày** (bảng, log, terminal): chuyển động nhiều phần tử cùng lúc là nhiễu.
- **Khoảnh khắc khẩn cấp/lỗi**: thông tin quan trọng hơn sự mượt.
- **Người dùng bật Reduced Motion**: bản thuần (hoặc chỉ fade) là bản đúng.
- **Khi mọi thứ đều chuyển động**: không còn gì nổi bật. Chuyển động chỉ có nghĩa trên nền tĩnh.

> Quy tắc kiểm tra: tắt hiệu ứng đi. Nếu không ai nhầm lẫn và không ai thấy thiếu, bỏ nó.

## Nguồn
- NN/g — The Role of Animation and Motion in UX: https://www.nngroup.com/articles/animation-purpose-ux/
- NN/g — Executing UX Animations: Duration and Motion Characteristics: https://www.nngroup.com/articles/animation-duration/
- Material 3 — Motion overview: https://m3.material.io/styles/motion/overview
- Apple HIG — Motion: https://developer.apple.com/design/human-interface-guidelines/motion
- Talk "UX/UI Motion Design" — Nguyễn Tuyến (Keyframe): linear "cứng, dập"; follow-through giữa các bộ phận; 200–400ms (xem `05-video-references.md`)
