---
id: response-time-feedback
name_vi: Phản hồi theo thời gian chờ (0,1 giây / 1 giây / 10 giây)
rule: "Mọi thao tác có phản hồi ngay tại chỗ bấm. Chờ quá 1 giây thì báo đang làm (vòng xoay, chữ \"Đang …\"). Chờ từ 10 giây trở lên thì hiện thanh phần trăm và nút Huỷ."
short: "Mọi thao tác phản hồi ngay tại chỗ bấm; chờ quá 1 giây báo đang làm; từ 10 giây hiện thanh phần trăm và nút Huỷ."
group: feedback
kind: guideline
strength: should
origin: proposed
components: [button, toast]
interaction: tap
related: [skeleton-matches-layout, success-fades-error-stays, progress-indicator, button-state-morph, optimistic-update, skeleton-shimmer]
autoplay:
  - [click, "text=Xuất PDF"]
  - [wait, 500]
  - [click, "text=Tải video lên"]
  - [wait, 4300]
status: approved
review_note: ""
sources:
  - { title: "NN/g — Response Times: The 3 Important Limits", url: "https://www.nngroup.com/articles/response-times-3-important-limits/" }
  - { title: "NN/g — Progress Indicators Make a Slow System Less Insufferable", url: "https://www.nngroup.com/articles/progress-indicators/" }
---
## Quy tắc
Chọn phản hồi theo thời gian chờ (mốc của NN/g):
- **Dưới 0,1 giây:** hiện kết quả là đủ.
- **Dưới 1 giây:** nút đổi trạng thái ngay khi bấm; không hiện vòng xoay (hiện rồi tắt ngay chỉ gây nháy).
- **Quá 1 giây:** báo máy đang làm, tại chỗ bấm: chữ "Đang xuất…", nút khoá để không bấm hai lần.
- **Khoảng 2–10 giây:** thêm vòng xoay lặp nhỏ trong nút.
- **Từ 10 giây:** thanh phần trăm (hoặc tiến độ từng mục) + nút Huỷ; người dùng được làm việc khác trong lúc chờ.

- Phản hồi đặt **tại chỗ bấm** (trong nút, trên dòng), không phải vòng xoay giữa trang.
- Trạng thái đang làm có `aria-busy="true"` trên nút hoặc vùng, và một dòng `role="status"` ("Đang xuất báo cáo") cho trình đọc màn hình.
- Xong thì báo kết quả theo `success-fades-error-stays`.
- Tải nội dung trang hoặc một phần trang: theo `skeleton-matches-layout`.

## Vì sao
Không thấy gì thay đổi sau khi bấm, người dùng nghĩ máy chưa nhận lệnh và bấm lại hoặc bỏ đi. NN/g đặt ba mốc: 0,1 giây là cảm giác tức thì, 1 giây là giới hạn để mạch suy nghĩ không đứt, 10 giây là giới hạn giữ được sự chú ý. Qua mỗi mốc cần một mức phản hồi cao hơn: báo đang làm khi quá 1 giây, vòng xoay cho 2–10 giây, thanh phần trăm từ 10 giây.

## Sai và đúng
**Sai:** Bấm "Xuất PDF" và "Tải video lên": không có gì thay đổi. Vài giây sau mới đột ngột hiện "✓ Đã xong". Trong lúc chờ không biết máy có đang làm không.
**Đúng:** Bấm "Xuất PDF": nút đổi ngay thành vòng xoay + "Đang xuất…" và khoá lại. Bấm "Tải video lên": thanh phần trăm chạy dần kèm nút "Huỷ" (việc này ngoài đời mất hơn 10 giây).
**Tại sao khác:** Người dùng thấy máy đã nhận lệnh ngay lúc bấm, biết việc ngắn hay dài, và với việc dài thì biết còn bao lâu và có thể dừng.

## Ngoại lệ
- Thao tác cập nhật lạc quan (đánh dấu xong, thích): hiện kết quả ngay, chỉ báo khi lỗi. Xem hiệu ứng `optimistic-update`.
- Việc chạy nền rất lâu (xuất dữ liệu cả năm): cho người dùng rời trang và báo khi xong, thay vì giữ họ nhìn thanh tiến độ.

## Cách kiểm
- Bật giả lập mạng chậm (DevTools → Slow 3G), bấm từng nút: nút đổi trạng thái ngay lúc bấm.
- Việc mất 1–10 giây: thấy chữ "Đang …" (và vòng xoay nếu từ 2 giây) tại chỗ bấm; bấm lại không gửi lần hai.
- Việc từ 10 giây: thấy phần trăm tăng dần và nút Huỷ dùng được.
- Việc dưới 1 giây: không có vòng xoay nháy lên rồi tắt.
