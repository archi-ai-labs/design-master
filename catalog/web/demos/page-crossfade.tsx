import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { dur, ease } from "../tokens";
import { k } from "./_kit";

const pages = {
  "Tổng quan": { stat: "48,2 tr ₫", note: "Doanh thu tháng 11, tăng 12%." },
  "Hoá đơn": { stat: "8 chờ duyệt", note: "3 hoá đơn quá hạn trên 7 ngày." },
  "Khách hàng": { stat: "126", note: "14 khách hàng mới trong tháng." },
} as const;
type PageName = keyof typeof pages;
const names = Object.keys(pages) as PageName[];

function Nav({ page, onGo }: { page: PageName; onGo: (p: PageName) => void }) {
  return (
    <nav style={{ display: "flex", gap: 6 }}>
      {names.map((n) => (
        <button
          key={n}
          className={k.chip}
          aria-current={n === page ? "page" : undefined}
          style={n === page ? { background: "var(--k-accent)", color: "var(--k-accent-fg)", borderColor: "transparent" } : undefined}
          onClick={() => onGo(n)}
        >
          {n}
        </button>
      ))}
    </nav>
  );
}

function Page({ name }: { name: PageName }) {
  return (
    <>
      <p className={k.muted}>{name}</p>
      <strong style={{ fontSize: 26 }}>{pages[name].stat}</strong>
      <p className={k.muted}>{pages[name].note}</p>
    </>
  );
}

const frame = { position: "absolute" as const, inset: 16, display: "flex", flexDirection: "column" as const, gap: 12 };
const pageBox = { position: "relative" as const, flex: 1 };
const card = { position: "absolute" as const, inset: 0 };

export function Plain() {
  const [page, setPage] = useState<PageName>("Tổng quan");
  return (
    <div style={frame}>
      <Nav page={page} onGo={setPage} />
      <div style={pageBox}>
        <div className={k.card} style={card}><Page name={page} /></div>
      </div>
    </div>
  );
}

export function Animated() {
  const [page, setPage] = useState<PageName>("Tổng quan");
  return (
    <div style={frame}>
      <Nav page={page} onGo={setPage} />
      <div style={pageBox}>
        {/* mode="wait" (fade-through): trang cũ mờ hẳn rồi trang mới mới hiện.
            Crossfade chồng hai trang khác nội dung cùng lúc tạo "phơi sáng kép" khó đọc.
            Chỉ opacity, không dịch chuyển: các trang ngang hàng, không có quan hệ không gian trước/sau. */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={page}
            className={k.card}
            style={card}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: dur.md, ease: ease.enter } }}
            // Ra rất nhanh: người dùng đã quyết định rời trang, đừng bắt họ nhìn nó biến mất
            exit={{ opacity: 0, transition: { duration: dur.xs, ease: ease.exit } }}
          >
            <Page name={page} />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
