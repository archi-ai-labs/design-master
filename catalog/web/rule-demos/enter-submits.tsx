import { useId, useRef, useState, type ReactNode } from "react";
import { k } from "../demos/_kit";

const POSTS = ["Ra mắt khoá IELTS 7.0", "Video hậu trường lớp học", "Lịch thi thử IELTS tháng 12"];

function Results({ query }: { query: string | null }) {
  const list = query ? POSTS.filter((p) => p.toLowerCase().includes(query.toLowerCase())) : POSTS;
  return (
    <div style={{ display: "grid", gap: 4 }}>
      <p role="status" className={k.muted} style={{ margin: 0, minHeight: 17 }}>
        {query ? `${list.length} bài khớp "${query}"` : `Tất cả ${POSTS.length} bài`}
      </p>
      <ul className={k.list} style={{ gap: 4 }}>
        {list.map((p) => (
          <li key={p} className={k.card} style={{ padding: "6px 10px", fontSize: 13 }}>{p}</li>
        ))}
      </ul>
    </div>
  );
}

/** Phím Enter mô phỏng: gọi đúng việc trình duyệt làm khi nhấn Enter trong ô (chỉ để autoplay và người xem bấm thử). */
function SimEnter({ onPress }: { onPress: () => void }) {
  return (
    <button type="button" data-enter onClick={onPress} className={k.btnGhost}
      style={{ justifySelf: "start", padding: "4px 10px", fontSize: 12, fontFamily: "ui-monospace, monospace" }}>
      ⏎ Enter <span className={k.muted} style={{ fontFamily: "inherit" }}>(mô phỏng phím)</span>
    </button>
  );
}

function Field({ id, value, onChange }: { id: string; value: string; onChange: (v: string) => void }) {
  return (
    <>
      <label htmlFor={id} style={{ fontSize: 13, fontWeight: 600 }}>Tìm bài viết</label>
      <input id={id} name="query" type="search" className={k.input} placeholder="VD: IELTS" value={value}
        onChange={(e) => onChange(e.target.value)} style={{ padding: "6px 10px" }} />
    </>
  );
}

function Shell({ children }: { children: ReactNode }) {
  return <div style={{ padding: 12, display: "grid", gap: 8, alignContent: "start" }}>{children}</div>;
}

/** Sai: ô và nút nằm trong div, nút chỉ có onClick — Enter trong ô không làm gì. */
export function Wrong() {
  const id = useId();
  const [value, setValue] = useState("");
  const [query, setQuery] = useState<string | null>(null);
  return (
    <Shell>
      <div style={{ display: "grid", gap: 4 }}>
        <Field id={id} value={value} onChange={setValue} />
      </div>
      <div style={{ display: "flex", gap: 8, alignItems: "center", justifyContent: "space-between" }}>
        {/* Enter trong div không gửi gì: phím mô phỏng cũng không làm gì */}
        <SimEnter onPress={() => {}} />
        <button type="button" className={k.btn} onClick={() => setQuery(value.trim() || null)} style={{ padding: "6px 14px", fontSize: 13 }}>Tìm</button>
      </div>
      <Results query={query} />
    </Shell>
  );
}

/** Đúng: <form role="search"> + nút type="submit" — Enter trong ô gửi form như bấm "Tìm". */
export function Right() {
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [value, setValue] = useState("");
  const [query, setQuery] = useState<string | null>(null);
  return (
    <Shell>
      <form ref={formRef} role="search" aria-label="Tìm bài viết" onSubmit={(e) => { e.preventDefault(); setQuery(value.trim() || null); }}
        style={{ display: "grid", gap: 8 }}>
        <div style={{ display: "grid", gap: 4 }}>
          <Field id={id} value={value} onChange={setValue} />
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center", justifyContent: "space-between" }}>
          <SimEnter onPress={() => formRef.current?.requestSubmit()} />
          <button type="submit" className={k.btn} style={{ padding: "6px 14px", fontSize: 13 }}>Tìm</button>
        </div>
      </form>
      <Results query={query} />
    </Shell>
  );
}
