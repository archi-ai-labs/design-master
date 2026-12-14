<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# icon-use — Dùng icon
Icon · Hướng dẫn sử dụng (usage guideline) · bắt buộc

> Nút, mục menu, tab và tiêu đề có icon khi icon nhận ra ngay, không thì để chữ. Nút chỉ có icon phải nằm sát thứ nó tác động. Ưu tiên mũi tên đơn giản; nút chính và chú giải giữ chữ.

- **Liên quan:** `real-brand-logos`, `sidebar-app-nav`, `control-beside-target`, `copy-confirm`, `sidebar-collapse`


- **Code và lý do từng phần:** `references/rules/icon-first.md` (bắt buộc), `references/rules/icon-near-object.md` (bắt buộc), `references/rules/recognizable-icons.md` (bắt buộc)

## Quy tắc
**1. Icon trước chữ, khi icon nhận ra ngay** (bắt buộc)

Người dùng thích nhìn icon hơn đọc chữ. Vì vậy:
- **Mọi nút và mọi tiêu đề section/card có icon**, với điều kiện icon **nhận ra ngay**. **Không có icon rõ nghĩa thì để chữ**, đừng ép một icon mơ hồ vào.
- **Mục menu và tab cũng có icon**, đứng trước chữ. Giữ cả chữ; chỉ ẩn chữ khi menu thu gọn, lúc đó mỗi mục có `aria-label` và `title`.
- **Icon tự nói rõ** (logo nền tảng, trạng thái, sửa, xoá) → có thể **bỏ chữ**, nhưng giữ tên truy cập: `aria-label` nói rõ hành động và đối tượng ("Xoá Video hậu trường"), `title` để hiện tooltip khi rê chuột.
- **Giữ chữ cho CTA chính** (icon + chữ, ví dụ "+ Tạo bài") và cho **chú giải** (legend biểu đồ, ghi chú).

**2. Icon đặt cạnh hoặc trong đối tượng nó tác động** (bắt buộc)

Nút chỉ có icon (sao chép, sửa, xoá, tải xuống) chỉ được dùng khi **nhìn vị trí là biết nó tác động vào đối tượng nào**:
- đặt **trong** đối tượng (góc trên phải của ô nội dung, cuối ô đường dẫn) hoặc **sát cạnh** nó trên cùng một hàng;
- `aria-label` nói rõ đối tượng: "Sao chép nội dung", "Sao chép đường dẫn", không chỉ "Sao chép".

Nếu không đặt được sát đối tượng, **thêm chữ** vào nút ("Sao chép nội dung"). Không để một icon lẻ đứng riêng dưới tiêu đề hay giữa hai khối.

**3. Icon phải nhận ra ngay** (bắt buộc)

- Icon trên nút điều khiển phải **nhận ra ngay**, không cần đoán. Ưu tiên chevron và mũi tên đơn giản (‹ › ▾) hơn glyph mơ hồ như icon "panel-left" (hình chữ nhật có một vạch dọc).
- **Thu gọn sidebar** dùng nút **chevron tròn đặt ở giữa mép sidebar**:
  - nút tròn có viền, nằm vắt qua mép phải sidebar, ngang giữa chiều cao;
  - chevron chỉ hướng sidebar sẽ đi: ‹ khi đang mở (thu vào), › khi đang thu (mở ra);
  - `aria-label` đổi theo trạng thái ("Thu gọn thanh bên" / "Mở rộng thanh bên"), có `aria-expanded` và `aria-controls` trỏ tới sidebar.
- Không dùng icon nhỏ ở góc sidebar cho việc này.

## Vì sao
Icon nhanh hơn chữ chỉ khi không phải đoán nó là gì và nó làm gì với cái gì.

## Sai và đúng
**Sai:** Icon sao chép trôi một mình dưới tiêu đề, nút góc phải là hình vuông có vạch không ai hiểu, sửa và xoá thì lại viết chữ dài, ba tab chỉ có chữ.
**Đúng:** Mũi tên để quay lại, bút chì và thùng rác ngay trên tiêu đề, mỗi tab có icon trước chữ, icon sao chép nằm trong chính ô nội dung. Nút Tạo bài giữ chữ.
**Tại sao khác:** Không icon nào phải đoán, và nhìn chỗ đặt là biết nó tác động vào đâu.

## Ngoại lệ
**1. Icon trước chữ, khi icon nhận ra ngay** (bắt buộc)

- Icon mơ hồ hoặc chỉ một nhóm người dùng hiểu thì để chữ, hoặc icon + chữ. Xem `recognizable-icons`.
- Icon đứng một mình mà không rõ tác động vào đâu thì phải đặt cạnh đối tượng hoặc thêm chữ, xem `icon-near-object`.
- Nút xoá chỉ icon vẫn màu đỏ và vẫn phải qua dialog xác nhận.

**2. Icon đặt cạnh hoặc trong đối tượng nó tác động** (bắt buộc)

- Hành động tác động lên cả trang hoặc cả danh sách (xuất tất cả, làm mới) đặt ở header của khối đó là đúng, vì đối tượng chính là cả khối.
- Thanh công cụ của trình soạn thảo: icon nằm trên vùng soạn thảo và tác động vào vùng chọn, đó là quy ước quen thuộc.

**3. Icon phải nhận ra ngay** (bắt buộc)

- Icon đã là quy ước chung (✕ đóng, ⋯ thêm, kính lúp tìm kiếm) thì dùng bình thường.
- Không có icon nào nhận ra ngay thì dùng chữ, xem `icon-first`.
- Có thể thêm phím tắt (ví dụ `[`) cho thu gọn sidebar, nhưng không thay được nút.

## Cách kiểm
**1. Icon trước chữ, khi icon nhận ra ngay** (bắt buộc)

- Đi qua mọi nút, mục menu, tab và tiêu đề section/card: có icon chưa? Nếu không, có phải vì không có icon rõ nghĩa không?
- Mọi nút chỉ có icon có `aria-label` (nói rõ hành động + đối tượng) và `title`.
- CTA chính của mỗi trang có chữ. Chú giải biểu đồ có chữ.

**2. Icon đặt cạnh hoặc trong đối tượng nó tác động** (bắt buộc)

- Với mỗi nút chỉ có icon, che mọi tooltip và hỏi: "nó tác động vào cái gì?". Câu trả lời phải đến từ vị trí.
- Không có icon nào đứng một mình giữa các khối hoặc dưới tiêu đề mà không thuộc về khối nào.
- `aria-label` của nút chỉ có icon có cả hành động lẫn đối tượng.

**3. Icon phải nhận ra ngay** (bắt buộc)

- Che chữ và tooltip, hỏi một người chưa dùng sản phẩm: mỗi icon điều khiển làm gì? Icon nào phải đoán thì đổi.
- Sidebar: nút thu gọn nằm giữa mép, là chevron, đổi hướng theo trạng thái.
- Bàn phím: Tab tới được nút thu gọn; trình đọc màn hình đọc đúng nhãn và trạng thái mở/đóng.
