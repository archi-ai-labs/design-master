---
id: plain-words
name_vi: Dùng lời của người dùng, không dùng mã và thuật ngữ hệ thống
rule: "Chữ giao diện dùng từ người dùng vẫn nói về công việc của họ. Không hiện mã trạng thái (PENDING_REVIEW, Lỗi 500), ID nội bộ, null, hay thuật ngữ kỹ thuật (bản ghi, đồng bộ, token)."
short: "Chữ giao diện dùng từ người dùng vẫn nói; không hiện mã trạng thái, ID nội bộ, null hay thuật ngữ kỹ thuật."
group: content
kind: content
strength: should
origin: proposed
components: [badge, card, list, toast]
interaction: static
related: [one-ui-language, helpful-error-messages, action-button-labels, attention-is-warm]
status: approved
review_note: ""
sources:
  - { title: "NN/g — 10 Usability Heuristics (#2 Match between system and real world)", url: "https://www.nngroup.com/articles/ten-usability-heuristics/" }
  - { title: "NN/g — Error-Message Guidelines: avoid technical jargon and codes", url: "https://www.nngroup.com/articles/error-message-guidelines/" }
  - { title: "GOV.UK — A to Z style guide: plain English", url: "https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/style-guides/a-to-z-style-guide/" }
---
## Quy tắc
- Gọi mọi thứ bằng tên người dùng gọi: "bài", "kênh", "lịch đăng", "hoá đơn". Không dùng tên trong cơ sở dữ liệu: "bản ghi", "đối tượng", "job", "entity".
- Trạng thái hiện bằng chữ: "Chờ duyệt", không phải `PENDING_REVIEW` hay "Trạng thái 3".
- Không hiện ID nội bộ ("Kênh #3 (ID 10293)"): hiện tên thật ("Facebook · Bee Center").
- Không hiện giá trị rỗng của code (`null`, `undefined`, `NaN`, "—" vô nghĩa): nói thẳng điều đó nghĩa là gì ("Chưa hẹn giờ đăng").
- Không kể việc máy làm ("Đã đồng bộ bản ghi với máy chủ, HTTP 200"): nói kết quả người dùng quan tâm ("Đã lưu lúc 09:05").
- Mã lỗi, mã tra cứu chỉ hiện nhỏ, phụ, khi người dùng cần đọc cho bộ phận hỗ trợ ("Mã hỗ trợ: FB-401").
- Quy tắc này bàn về **từ ngữ trong cùng một ngôn ngữ**. Chuyện trộn tiếng Anh thuộc `one-ui-language`.

## Vì sao
Người dùng hiểu giao diện qua từ ngữ công việc của họ, không qua cấu trúc dữ liệu của hệ thống. Heuristic số 2 của NN/g yêu cầu giao diện "nói ngôn ngữ của người dùng" thay vì thuật ngữ nội bộ, và heuristic số 9 yêu cầu thông báo lỗi bằng lời thường, không có mã lỗi. GOV.UK đòi mọi nội dung viết bằng lời dễ hiểu.

## Sai và đúng
**Sai:** Thẻ bài "Ra mắt khoá IELTS" ghi: trạng thái `PENDING_REVIEW`, kênh "Kênh #3 (ID 10293)", lịch "null", chân thẻ "Bản ghi đã đồng bộ với máy chủ (HTTP 200)".
**Đúng:** Cùng thẻ: trạng thái "Chờ duyệt" (cam), kênh "Facebook · Bee Center", lịch "Chưa hẹn giờ đăng", chân thẻ "Đã lưu lúc 09:05".
**Tại sao khác:** Mọi dòng trả lời đúng câu người dùng đang hỏi (bài đang ở đâu, đăng lên đâu, bao giờ) bằng từ của họ. Bản sai bắt họ dịch mã ra nghĩa.

## Ngoại lệ
- Người dùng là người kỹ thuật và thuật ngữ là từ họ dùng hằng ngày (trang dành cho lập trình viên, nhật ký API): giữ thuật ngữ. GOV.UK cũng nói thuật ngữ cần thiết không phải là từ lóng.
- Giá trị người dùng phải sao chép chính xác (mã đơn, mã giảm giá): hiện nguyên văn, nhãn bên cạnh vẫn bằng lời thường.

## Cách kiểm
- Tìm chuỗi IN_HOA_CÓ_GẠCH_DƯỚI, `null`, `undefined`, `NaN`, "ID", "HTTP", "bản ghi" trong chữ hiển thị.
- Mở trạng thái rỗng và trạng thái lỗi của mỗi thẻ: không có giá trị thô nào lọt ra màn hình.
- Đọc to từng nhãn cho một người không làm kỹ thuật: họ hiểu ngay mà không hỏi lại.
