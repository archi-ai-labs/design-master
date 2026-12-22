---
id: vertical-safe-zone
name_vi: "Video dọc: chữ nằm ngoài vùng nút của Reels, Shorts, TikTok"
rule: "Video dọc 9:16 đăng Reels, Shorts, TikTok: phụ đề và chữ trên hình nằm ngoài vùng nút và chữ của ứng dụng (đáy, đầu, cột phải), nhưng không đẩy cao hơn mức cần."
short: "Video dọc: chữ tránh vùng nút của Reels, Shorts, TikTok (đáy, đầu, cột phải), không đẩy cao quá mức cần."
group: text
kind: guideline
strength: must
origin: user
quote: "Cẩn thận phần sub có thể bị che khi xem trên reels hoặc youtube / Em dựa vào đâu mà để cao thế"
components: [captions, title, text, bullets, image, quote, outro, clip, screen]
interaction: static
demo: false
related: [portrait-text-shorter, review-render-before-done]
status: approved
review_note: ""
sources:
  - { title: "Lilach Bullock — Instagram Reels safe zone (tổng hợp; nêu Meta chỉ dặn chừa đầu, đáy, hai bên, không in số px cho Reels thường)", url: "https://www.lilachbullock.com/instagram-reels-safe-zone/" }
---
## Quy tắc
- Video có `format` 9:16 sẽ đăng lên Reels, Shorts hay TikTok: phụ đề, `heading`, `cta` và mọi chữ cần đọc nằm **ngoài** ba vùng mà ứng dụng phủ nút và chữ lên:
  - **đáy**: tên kênh, mô tả, nhạc, ô bình luận;
  - **đầu**: thanh tab, nút camera, tiêu đề;
  - **cột phải**: nút thích, bình luận, chia sẻ.
- Số đo trên khung 1080×1920 mà dự án Bee Center đã thử và giữ: chừa khoảng **420 px ở đáy**, **190 px ở đầu**, **140 px bên phải**. Đây là số của một dự án, không phải số nền tảng công bố; dự án khác đo lại thì ghi vào DESIGN.md hoặc `video.json`.
- **Không đẩy cao hơn mức cần.** Mức đáy 35% (672 px) hay gặp trong các bài hướng dẫn quảng cáo Reels đã bị chê là quá cao ở Bee Center: chữ lơ lửng giữa hình và che nhân vật.
- Chưa đối chiếu được với tài liệu của YouTube Shorts và TikTok; số trên lấy từ một video của Bee Center.
- Hình nền, nhân vật vẫn được tràn ra các vùng này; chỉ chữ cần đọc và logo phải tránh.

## Vì sao
Trên Reels, Shorts, TikTok, ứng dụng vẽ nút và chữ của nó đè lên video. Phụ đề nằm ở đáy khung theo thói quen video ngang sẽ bị tên kênh và mô tả che mất, nên người xem không đọc được đúng phần quan trọng nhất. Ngược lại, chừa quá nhiều thì chữ bị đẩy lên giữa hình, trông lạc chỗ và che nội dung. Theo các bài tổng hợp, Instagram không công bố số đo cho Reels thường, nên dùng số đã thử trên chính ứng dụng.

## Sai và đúng
**Sai:** Video 1080×1920, phụ đề đặt cách đáy 80 px như video ngang. Xem trên Reels, tên kênh và dòng mô tả đè lên phụ đề. Bản sửa lại đẩy phụ đề lên cách đáy 672 px, chữ nằm giữa ngực nhân vật.
**Đúng:** Phụ đề nằm ngay trên vạch 420 px tính từ đáy, chữ không chạm cột nút bên phải. Xem trên Reels, không nút nào đè lên chữ, nhân vật vẫn lộ mặt.
**Tại sao khác:** Chữ vừa thoát vùng nút vừa giữ gần đáy, chỗ mắt người xem quen tìm phụ đề.

## Ngoại lệ
- Video dọc chỉ phát trong trang web hay ứng dụng của mình (không có nút đè lên): không cần chừa.
- Quảng cáo trả tiền: theo khung an toàn của trình quản lý quảng cáo của nền tảng đó.

## Cách kiểm
- Đặt khung lưới vùng nút (420 px đáy, 190 px đầu, 140 px phải) lên ảnh từng cảnh của bản xuất: không chữ nào nằm trong vùng đó.
- Đăng thử ở chế độ riêng tư hoặc xem bằng ứng dụng: phụ đề không bị nút hay mô tả che.
- Khoảng cách từ đáy phụ đề tới vạch đáy không quá xa (chữ không nằm giữa hình).
