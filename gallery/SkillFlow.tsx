/*
 * Sơ đồ "skill chạy thế nào", kể bằng một ví dụ (bạn nhờ làm form đăng ký) thay cho thuật ngữ.
 * Tóm từ skill/dm-web/SKILL.md (viết tay): sửa quy trình trong SKILL.md thì sửa luôn sơ đồ này cho khớp.
 * Khung viền đen = bước skill bắt Claude làm; khung nền xám = việc của bạn và việc Claude làm ra; viền đứt = chỉ khi có hiệu ứng.
 */
import sizes from "./skill-sizes.json";

type Kind = "you" | "skill" | "out";
function Box({ kind, title, sub }: { kind: Kind; title: string; sub: string }) {
  return (
    <div className={`fx-box ${kind}`}>
      <b>{title}</b>
      <span>{sub}</span>
    </div>
  );
}
const Down = () => <div className="fx-down" aria-hidden="true" />;

export function SkillFlow() {
  return (
    <figure className="fx" aria-labelledby="fx-cap">
      <figcaption id="fx-cap" className="fx-cap">Skill chạy thế nào: ví dụ bạn nhờ làm lại form đăng ký</figcaption>
      <ol className="fx-flow">
        <li><Box kind="you" title="Bạn nhờ sửa giao diện" sub={'vd: "làm lại form đăng ký"'} /></li>
        <li><Down /><Box kind="skill" title={`Đọc ${sizes.rules.count} quy tắc tóm tắt`} sub="mỗi quy tắc một dòng" /></li>
        <li className="fx-fork">
          <Down />
          <div className="fx-row">
            <Box kind="skill" title="Mở chi tiết quy tắc liên quan" sub="form: khoá nút gửi, dấu * không đỏ" />
            <div className="fx-side">
              <span className="fx-side-arrow" aria-hidden="true" />
              <div className="fx-box motion"><b>Nếu có hiệu ứng</b><span>chọn thêm trong thư viện chuyển động</span></div>
            </div>
          </div>
        </li>
        <li>
          <Down />
          <div className="fx-pick">
            <b>Tư vấn khi</b> <span>① gọi <code>/dm-web review</code></span> <span>② bạn nói "tư vấn", "khảo sát", "review"</span> <span>③ DESIGN.md có <code>mode: review</code></span> <span>Còn lại: làm luôn.</span> <span>Ngoài ra: <code>/dm-web check</code> chỉ liệt kê lỗi, <code>/dm-web init</code> lập DESIGN.md cho dự án.</span>
          </div>
          <Down />
          <div className="fx-split">
            <section className="fx-mode main" aria-labelledby="mode-direct">
              <h4 id="mode-direct">Làm luôn <small>mặc định · <code>/dm-web &lt;việc&gt;</code></small></h4>
              <Box kind="out" title="Làm đúng theo quy tắc" sub="xong liệt kê đã đổi gì" />
            </section>
            <section className="fx-mode alt" aria-labelledby="mode-consult">
              <h4 id="mode-consult">Tư vấn <small><code>/dm-web review &lt;việc&gt;</code></small></h4>
              <Box kind="skill" title="Gửi bạn trang khảo sát HTML" sub="mỗi mục: hiện tại | đề xuất, cạnh nhau" />
              <Down />
              <Box kind="you" title="Bạn duyệt từng mục" sub="✓ Duyệt · ✕ Bỏ · ? Cần bàn" />
              <Down />
              <Box kind="out" title="Chỉ sửa mục được duyệt" sub="mục Cần bàn: mock 2–3 phương án" />
            </section>
          </div>
        </li>
        <li><Down /><Box kind="skill" title="Tự kiểm bằng máy rồi mới đưa bạn xem" sub={'lint-ui, chụp 390 px và 1440 px, "Cách kiểm" từng quy tắc; thiếu bước nào thì ghi "Chưa kiểm được"'} /></li>
        <li><Down /><Box kind="you" title="Bạn sửa lại hoặc chê" sub={'vd: "nút Huỷ đừng để đỏ"'} /></li>
        <li>
          <Down />
          <div className="fx-split">
            <section className="fx-mode main" aria-labelledby="fb-project">
              <h4 id="fb-project">Chỉ dự án này <small>thương hiệu, khách hàng</small></h4>
              <Box kind="out" title="Ghi vào DESIGN.md của dự án" sub="mục Ngoại lệ (id quy tắc, lý do, ngày); lần sau ở dự án này Claude nhớ" />
            </section>
            <section className="fx-mode main" aria-labelledby="fb-library">
              <h4 id="fb-library">Mọi dự án <small>"từ nay", chê chính quy tắc</small></h4>
              <Box kind="skill" title="Gửi góp ý về thư viện" sub="kèm nguyên lời bạn; máy khác gửi qua GitHub" />
              <Down />
              <Box kind="out" title="Tab Góp ý: bạn nhận xử lý, Claude sửa quy tắc" sub="mọi dự án sau làm theo bản mới" />
            </section>
          </div>
        </li>
      </ol>
      <p className="fx-sample"><a href="/catalog/web/templates/consult-report.html" target="_blank" rel="noreferrer">Xem mẫu trang khảo sát <span aria-label="(mở tab mới)">↗</span></a> · quy tắc <a href="#consult-before-changing">consult-before-changing</a>, <a href="#report-feedback-to-library">report-feedback-to-library</a></p>
      <ul className="fx-legend">
        <li><span className="fx-key skill" aria-hidden="true" />Viền đen: bước skill bắt Claude làm. Không có skill, Claude làm theo thói quen chung và dễ lặp lỗi bạn từng sửa.</li>
        <li><span className="fx-key motion" aria-hidden="true" />Viền đứt: chỉ chạy khi việc có animation; làm form tĩnh thì bỏ qua.</li>
        <li><span className="fx-key out" aria-hidden="true" />Nền xám: việc của bạn và thứ Claude làm ra.</li>
      </ul>
      <p className="fx-note">Duyệt hoặc sửa một quy tắc trong Thư viện thì skill sinh lại; lần sau Claude làm theo bản mới.</p>
    </figure>
  );
}
