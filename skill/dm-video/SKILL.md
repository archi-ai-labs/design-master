---
name: dm-video
description: Quy tắc dựng video của người dùng (Design Master), cho mọi dự án video. Dùng khi viết kịch bản, dựng cảnh, sửa theo góp ý hay review một video (vd. studio video-master, Remotion, scenes.json); khi người dùng nói "dựng video", "kịch bản", "chữ trên hình", "phụ đề", "cảnh", "footage", "quay màn hình", "series". Gồm giới hạn chữ từng kiểu cảnh, không chép lời đọc lên hình, chọn kiểu cảnh theo nội dung và loại video, logo chỉ ở cảnh mở và kết, đoạn cắt đủ dài, zoom quay màn hình, độ dài lời đọc, không bịa, không độn, tự xem bản xuất.
argument-hint: "<việc cần làm>"
---

# DM video: quy tắc dựng video (Design Master)

Một thư viện quy tắc dựng video của người dùng, dùng lại cho mọi dự án video. Quy tắc nói **video phải trông và nghe thế nào**; định dạng file, lệnh và quy trình riêng của từng studio nằm ở tài liệu của studio đó (vd. `CLAUDE.md` của video-master).

## Quy trình

1. **Đọc hết `references/RULES.md`** mỗi lần viết kịch bản, dựng, sửa hay review video. **[bắt buộc]** không được bỏ qua; **[nên]** lệch được khi có lý do, và phải nói lý do.
2. **Mở `references/rules/<id>.md`** cho các quy tắc chạm tới việc đang làm: câu đầy đủ, vì sao, ví dụ Sai/Đúng, ngoại lệ, cách kiểm.
3. Dòng ghi _(câu chữ chưa duyệt)_ vẫn là quy tắc người dùng đặt ra, vẫn phải theo. Dòng có **⚠ Người dùng đang yêu cầu sửa…**: góp ý trích kèm thắng câu cũ.
4. **Series thắng:** `series.md` hay video mẫu lệch với quy tắc ở đây thì làm theo series, kể cả quy tắc [bắt buộc]; `series.md` vẫn thắng video mẫu. Riêng không bịa thông tin (`facts-only-no-padding`) thì luôn giữ.
   **Chưa chốt:** phong cách riêng của dự án (vd. `brand.md`) lệch với quy tắc thì bên nào thắng. Gặp chỗ đó thì làm theo dự án, và nói rõ chỗ lệch trong câu trả lời.
5. Trường, kiểu cảnh, lệnh nhắc trong quy tắc (`heading`, `bullets`, `clip`, `screen`, `zooms`, `narration.json`, `scripts/inspect.mjs`…) theo engine của video-master (`engine/types.ts`). Studio khác thì áp theo ý định, đổi sang trường tương ứng của studio đó.
