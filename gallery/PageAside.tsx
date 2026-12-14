/*
 * Phần dùng chung cho trang quy tắc và trang hiệu ứng:
 * - Md/Inline: một cách render markdown cho cả thư viện.
 * - PageAside: cột phụ (readable-line-length, phương án 2A). Màn ≥1400px nằm bên phải và dính khi cuộn; màn hẹp xuống dưới.
 *   Liên quan là hai chiều: mục này trỏ tới, và các mục khác (quy tắc hoặc hiệu ứng) trỏ về mục này.
 */
import { marked } from "marked";
import { HAS_MOTION, linksFor, prefersReduced } from "./data";
import { SkillOfItem } from "./SkillSize";

export const Md = ({ src, className }: { src: string; className?: string }) =>
  src ? <div className={className} dangerouslySetInnerHTML={{ __html: marked.parse(src) as string }} /> : null;
export const Inline = ({ src }: { src: string }) => <span dangerouslySetInnerHTML={{ __html: marked.parseInline(src) as string }} />;

export type TocItem = { id: string; text: string };

export function PageAside({ id, toc, related, sources }: { id: string; toc: TocItem[]; related?: string[]; sources?: { title: string; url: string }[] }) {
  const links = linksFor(id, related);
  return (
    <aside className="rule-aside" aria-label="Điều hướng trong trang">
      {toc.length > 0 && (
        <nav aria-labelledby={`toc-${id}`}>
          <h2 id={`toc-${id}`}>Trên trang này</h2>
          <ul className="toc">
            {toc.map((t) => (
              <li key={t.id}>
                <button className="linkish" onClick={() => document.getElementById(t.id)?.scrollIntoView({ behavior: prefersReduced() ? "auto" : "smooth", block: "start" })}>{t.text}</button>
              </li>
            ))}
          </ul>
        </nav>
      )}
      {links.length > 0 && (
        <section aria-labelledby={`rel-${id}`}>
          <h2 id={`rel-${id}`}>Liên quan</h2>
          <ul className="rel">
            {links.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`}>{l.name}</a> <small>{l.type === "rule" ? "quy tắc" : "hiệu ứng"}{l.back ? ", nhắc tới mục này" : ""}</small>
              </li>
            ))}
          </ul>
        </section>
      )}
      {/* Độ dài trong skill chỉ đo cho dm-web (gallery/skill-sizes.json) */}
      {HAS_MOTION && <SkillOfItem id={id} />}
      {sources?.length ? (
        <section aria-labelledby={`src-${id}`}>
          <h2 id={`src-${id}`}>Nguồn</h2>
          <ul className="rel">{sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noreferrer">{s.title} <span className="ext" aria-label="(mở tab mới)">↗</span></a></li>)}</ul>
        </section>
      ) : null}
    </aside>
  );
}
