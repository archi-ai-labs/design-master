/*
 * Trang chủ: mỗi sản phẩm thiết kế (catalog/products.yaml) một thẻ. Sản phẩm nào đang có việc chờ duyệt thấy ngay;
 * bấm vào thì vào Thư viện của sản phẩm đó. Sản phẩm chưa có mục chỉ ghi cách bắt đầu, không có nút giả.
 */
import { CURRENT, effects, isDecided, PRODUCTS, reportIsOpen, reports, rules, STATUS_GLYPH, type Product } from "./data";
import { openStatus } from "./Library";
import { installState, perTaskTokens } from "./SkillSize";

export function Home({ open }: { open: () => void }) {
  return (
    <div className="home">
      <h1>Sản phẩm thiết kế</h1>
      <p className="home-lead">Mỗi sản phẩm là một skill riêng, có thư viện và hàng duyệt riêng. Làm web thì Claude chỉ nạp skill web.</p>
      <ul className="pcards">
        {PRODUCTS.map((p) => <li key={p.key}>{p.status === "live" && p.key === CURRENT.key ? <LiveCard p={p} open={open} /> : <PlannedCard p={p} />}</li>)}
      </ul>
    </div>
  );
}

function LiveCard({ p, open }: { p: Product; open: () => void }) {
  const all = [...rules, ...effects];
  const n = (s: string) => all.filter((x) => x.status === s).length;
  const pending = n("draft") + n("changes");
  const decided = all.filter((x) => isDecided(x.status)).length;
  const inst = installState(p.skill);
  const fromProjects = reports.filter((r) => r.product === p.key && reportIsOpen(r));
  const projects = new Set(fromProjects.map((r) => r.project)).size;
  const go = () => { if (pending) openStatus(n("draft") ? "draft" : "changes"); open(); };
  return (
    <article className="pcard" aria-labelledby={`p-${p.key}`}>
      <h2 id={`p-${p.key}`}><span aria-hidden="true">{p.icon}</span> {p.vi} <code>{p.skill}</code></h2>
      <p className="pcard-desc">{p.desc}</p>
      <dl>
        <dt>Mục</dt><dd>{rules.length} quy tắc · {effects.length} hiệu ứng</dd>
        <dt>Duyệt</dt>
        <dd>
          {pending > 0 ? <b className="pcard-pend">{STATUS_GLYPH.draft} {pending} chờ duyệt</b> : <span>✓ Đã chốt hết</span>}
          <span className="muted"> · {decided}/{all.length} đã chốt</span>
        </dd>
        <dt>Góp ý</dt>
        <dd>{fromProjects.length > 0 ? <><b>{fromProjects.length} góp ý</b> từ {projects} dự án, xem ở tab Góp ý</> : <span className="muted">Chưa có góp ý từ dự án nào</span>}</dd>
        <dt>Skill</dt><dd>≈ {perTaskTokens()} token mỗi lần làm UI</dd>
        <dt>Cài đặt</dt><dd className={inst.ok ? "" : "muted"}>{inst.text}</dd>
      </dl>
      <button type="button" className="pcard-go" onClick={go}>{pending > 0 ? `Duyệt ${pending} mục` : `Mở ${p.vi}`} <span aria-hidden="true">→</span></button>
    </article>
  );
}

function PlannedCard({ p }: { p: Product }) {
  return (
    <article className="pcard planned" aria-labelledby={`p-${p.key}`}>
      <h2 id={`p-${p.key}`}><span aria-hidden="true">{p.icon}</span> {p.vi} <code>{p.skill}</code></h2>
      <p className="pcard-desc">{p.desc}</p>
      <dl>
        <dt>Mục</dt><dd className="muted">Chưa có</dd>
        <dt>Skill</dt><dd className="muted">Chưa tạo</dd>
      </dl>
      <p className="pcard-start">Bắt đầu: nói với Claude quy tắc đầu tiên, ví dụ <i>"quy tắc {p.vi.toLowerCase()}: …"</i>. Thư viện mở khi có mục đầu tiên.</p>
    </article>
  );
}
