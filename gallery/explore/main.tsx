import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { MotionConfig } from "motion/react";
import { DopeSheet } from "./A";
import { Specimen } from "./B";
import { Bench } from "./C";
import "../kit.css";
import "./explore.css";

const DIRS = [
  ["a", "A. Bảng xuất hình", DopeSheet],
  ["b", "B. Sách mẫu", Specimen],
  ["c", "C. Bàn thí nghiệm", Bench],
] as const;

function Explore() {
  const [d, setD] = useState(() => location.hash.slice(1) || "a");
  useEffect(() => { history.replaceState(null, "", `#${d}`); window.scrollTo(0, 0); }, [d]);
  const View = DIRS.find(([k]) => k === d)?.[2] ?? DopeSheet;
  return (
    <MotionConfig reducedMotion="user">
      <View />
      <nav className="xswitch" aria-label="Chọn hướng thiết kế">
        {DIRS.map(([k, name]) => <button key={k} aria-pressed={d === k} onClick={() => setD(k)}>{name}</button>)}
      </nav>
    </MotionConfig>
  );
}

createRoot(document.getElementById("root")!).render(<StrictMode><Explore /></StrictMode>);
