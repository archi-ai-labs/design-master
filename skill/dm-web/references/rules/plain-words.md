<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# plain-words — Dùng lời của người dùng, không dùng mã và thuật ngữ hệ thống
Ngôn ngữ & chữ · Nội dung & chữ (content design) · nên

> Chữ giao diện dùng từ người dùng vẫn nói về công việc của họ. Không hiện mã trạng thái (PENDING_REVIEW, Lỗi 500), ID nội bộ, null, hay thuật ngữ kỹ thuật (bản ghi, đồng bộ, token).

- **Liên quan:** `one-ui-language`, `helpful-error-messages`, `action-button-labels`, `attention-is-warm`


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

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { k } from "../demo-kit";

type Copy = { state: string; channel: string; schedule: string; foot: string; mono: boolean };

function Mark() {
  return <span aria-hidden="true" style={{ width: 20, height: 20, borderRadius: 5, background: "#1877f2", color: "#fff", display: "inline-grid", placeItems: "center", fontSize: 11, fontWeight: 700, flex: "none" }}>f</span>;
}

function PostCard({ c }: { c: Copy }) {
  const code = c.mono ? { fontFamily: "ui-monospace, monospace", fontSize: 12 } : {};
  return (
    <div style={{ padding: 16, display: "grid", alignContent: "start" }}>
      <article className={k.card} style={{ display: "grid", gap: 10 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
          <strong style={{ fontSize: 15 }}>Ra mắt khoá IELTS</strong>
          <span style={{ background: "var(--k-warn-soft)", color: "var(--k-warn)", borderRadius: 999, padding: "2px 10px", fontSize: 12, fontWeight: 600, ...code }}>{c.state}</span>
        </div>
        <dl style={{ margin: 0, display: "grid", gridTemplateColumns: "auto 1fr", gap: "8px 12px", fontSize: 13 }}>
          <dt style={{ color: "var(--k-muted)" }}>Kênh</dt>
          <dd style={{ margin: 0, display: "flex", alignItems: "center", gap: 6 }}>{!c.mono && <Mark />}<span style={code}>{c.channel}</span></dd>
          <dt style={{ color: "var(--k-muted)" }}>Lịch đăng</dt>
          <dd style={{ margin: 0, ...code }}>{c.schedule}</dd>
        </dl>
        <p className={k.muted} style={{ margin: 0, borderTop: "1px solid var(--k-line)", paddingTop: 8 }}>{c.foot}</p>
      </article>
    </div>
  );
}

/** Sai: mã trạng thái, ID nội bộ, null và chuyện máy chủ lọt ra màn hình. */
export function Wrong() {
  return <PostCard c={{ state: "PENDING_REVIEW", channel: "Kênh #3 (ID 10293)", schedule: "null", foot: "Bản ghi đã đồng bộ với máy chủ (HTTP 200)", mono: true }} />;
}

/** Đúng: cùng thông tin, nói bằng từ của người dùng. */
export function Right() {
  return <PostCard c={{ state: "Chờ duyệt", channel: "Facebook · Bee Center", schedule: "Chưa hẹn giờ đăng", foot: "Đã lưu lúc 09:05", mono: false }} />;
}
```

Nguồn: [NN/g — 10 Usability Heuristics (#2 Match between system and real world)](https://www.nngroup.com/articles/ten-usability-heuristics/) · [NN/g — Error-Message Guidelines: avoid technical jargon and codes](https://www.nngroup.com/articles/error-message-guidelines/) · [GOV.UK — A to Z style guide: plain English](https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/style-guides/a-to-z-style-guide/)
