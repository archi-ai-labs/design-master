---
id: equal-height-cards
name_vi: Card cùng hàng cao bằng nhau
rule: "Card hoặc tag cùng hàng, cùng lưới phải cao bằng nhau, số liệu canh đáy, bất kể nội dung dài hay ngắn."
short: "Card hoặc tag cùng hàng, cùng lưới phải cao bằng nhau, số liệu canh đáy, bất kể nội dung dài hay ngắn."
group: layout
kind: guideline
strength: must
origin: user
components: [card, badge]
interaction: static
demo: true
related: [aligned-form-grid, hide-empty-sections]
status: approved
review_note: ""
sources:
  - { title: "MDN — align-items (stretch trong grid và flex)", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/align-items" }
---
## Quy tắc
- Card (và tag, chip) nằm cùng một hàng hoặc cùng một lưới **cao bằng nhau**, theo phần tử cao nhất.
- Số liệu, nút hay dòng cuối của card **canh đáy**, thẳng hàng giữa các card, dù phần mô tả phía trên dài ngắn khác nhau.
- Làm bằng bố cục, không bằng chiều cao cố định:
  - lưới để `align-items: stretch` (mặc định);
  - card là flex cột;
  - dòng cuối `margin-top: auto`.
- Lưới nhiều hàng: mọi hàng cao bằng nhau (ví dụ `grid-auto-rows: 1fr`).

## Vì sao
Card lệch chiều cao làm hàng trông lởm chởm và cẩu thả. Khi số liệu nằm ở các độ cao khác nhau, mắt phải nhảy lên xuống để so sánh, trong khi so sánh là lý do các card được đặt cạnh nhau. Chiều cao đều và số liệu thẳng hàng cho phép đọc ngang một lượt.

## Sai và đúng
**Sai:** Ba card kênh Facebook, TikTok, YouTube. Card TikTok có mô tả dài nên cao hơn hẳn hai card kia. Số "12 bài", "8 video", "5 video" nằm ở ba độ cao khác nhau.
**Đúng:** Cùng ba card, cùng nội dung. Cả ba cao bằng card TikTok, đường kẻ và số liệu cuối card nằm trên một đường thẳng.
**Tại sao khác:** Hàng card thành một khối gọn. Ba con số đọc được trong một lần lướt ngang.

## Ngoại lệ
- Màn hẹp xếp card thành một cột: mỗi card cao theo nội dung, vì không còn card nào đứng cạnh để so.

## Cách kiểm
- Đổi mô tả của một card thành rất dài: các card cùng hàng phải cao theo, số liệu vẫn thẳng hàng.
- Tìm `height:` cố định trên card: không dùng để ép chiều cao bằng nhau (nội dung dài sẽ tràn hoặc bị cắt).
- Tìm `align-items: start` / `items-start` trên lưới card: thường là nguyên nhân card lệch.
