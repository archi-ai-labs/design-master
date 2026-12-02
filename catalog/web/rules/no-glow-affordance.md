---
id: no-glow-affordance
name_vi: Không dùng quầng sáng để gây chú ý
rule: "Không dùng quầng sáng (glow, bóng màu nhoè, viền neon) để báo thứ gì bấm được hay quan trọng. Bấm được nhờ hình nút và tương phản; quan trọng nhờ một nút chính, màu trạng thái và vị trí."
short: "Không dùng glow, bóng màu nhoè, viền neon để báo thứ bấm được hay quan trọng; dùng hình nút, tương phản, vị trí."
group: style
kind: guideline
strength: should
origin: proposed
components: [button, card, badge]
interaction: static
related: [one-primary-action, attention-is-warm, attention-budget, visible-focus, no-default-gradient, key-control-prominent]
status: changes
review_note: ""
verified_at: 2026-12-01
sources:
  - { title: "ibelick/skills — baseline-ui (Design: glow effects)", url: "https://github.com/ibelick/skills/blob/d6b14c379c5b5450d2a2584e27ee722a799d30fb/skills/baseline-ui/SKILL.md" }
  - { title: "NN/g — Flat UI Elements Attract Less Attention and Cause Uncertainty", url: "https://www.nngroup.com/articles/flat-ui-less-attention-cause-uncertainty/" }
  - { title: "NN/g — Flat Design: Its Origins, Its Problems, and Why Flat 2.0 Is Better", url: "https://www.nngroup.com/articles/flat-design/" }
---
## Quy tắc
- Không đặt quầng sáng màu quanh nút, thẻ, huy hiệu hay ô nhập: `box-shadow` màu nhấn lan rộng, `drop-shadow` màu, viền neon, chấm phát sáng.
- Thứ bấm được nhận ra nhờ **tín hiệu quen thuộc**: hình nút có nền đặc hoặc viền, chữ tương phản rõ, đặt ở chỗ người dùng quen tìm.
- Thứ quan trọng nổi lên nhờ **một nút chính** trong vùng (`one-primary-action`), màu trạng thái có nghĩa (`attention-is-warm`) và vị trí đầu vùng.
- Bóng đổ chỉ để báo **lớp** (thẻ, popover, dialog nằm trên nền): màu xám trung tính, cùng một thang cho cả sản phẩm.

## Vì sao
Quầng sáng làm mọi thứ trông như đang "gào" lên, nên mắt không còn biết đâu mới thật sự cần mình. Bộ quy tắc baseline-ui ghi rõ không dùng glow làm tín hiệu chính cho thứ bấm được. Nghiên cứu của NN/g cho thấy thứ giúp người dùng nhận ra nút là hình dạng, độ tương phản và vị trí quen thuộc; trang thiếu tín hiệu rõ làm người dùng mất thêm 22% thời gian tìm. NN/g cũng chỉ ra hiệu ứng thuần thẩm mỹ (bóng dài, icon "như đang phát sáng") không thêm thông tin, thậm chí gây khó hiểu.

## Sai và đúng
**Sai:** Thẻ "Bài chờ duyệt" có quầng tím quanh cả thẻ, nút "Duyệt cả 2 bài" toả sáng xanh, huy hiệu "2 bài" phát sáng cam.
**Đúng:** Cùng thẻ, cùng nút. Thẻ chỉ có viền xám; "Duyệt cả 2 bài" là nút nền đặc, "Mở danh sách" là nút viền; huy hiệu cam nhạt, không quầng.
**Tại sao khác:** Nút chính vẫn nổi nhất vì nó là khối đặc duy nhất, không cần phát sáng. Ba quầng sáng ở bản sai tranh nhau, nên không cái nào thật sự nổi.

## Ngoại lệ
- Vòng focus bàn phím (`visible-focus`) không phải glow trang trí: giữ vòng liền, rõ nét.
- Bóng đổ xám trung tính báo độ cao của popover, dialog, thẻ kéo được.
- Thương hiệu hoặc sản phẩm có phong cách neon có chủ đích (game, sự kiện): ghi trong DESIGN.md; vẫn không dùng glow thay cho hình nút.

## Cách kiểm
- Tìm `box-shadow`, `drop-shadow`, `shadow-[` có màu không phải xám/đen: mỗi chỗ phải là vòng focus hoặc ngoại lệ đã ghi.
- Tìm `blur` hay `shadow` dùng màu nhấn (tím, xanh, hồng): bỏ.
- Tắt hết bóng màu trên màn hình: vẫn chỉ ra được nút chính và thứ cần chú ý của mỗi vùng.
