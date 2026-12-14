import { useId } from "react";
import { k } from "../demos/_kit";

/** Hai gói đứng cạnh nhau như ở màn 360 px. Hai bản cùng khung, cùng cỡ chữ; chỉ khác câu chữ của tên gói. */
const PLANS = {
  wrong: [
    { name: "Gói làm quen ba tháng", detail: "2 buổi mỗi tuần" },
    { name: "Gói đồng hành sáu tháng", detail: "3 buổi mỗi tuần" },
  ],
  right: [
    { name: "Gói 3 tháng", detail: "2 buổi mỗi tuần" },
    { name: "Gói 6 tháng", detail: "3 buổi mỗi tuần" },
  ],
};

function Plan({ name, detail }: { name: string; detail: string }) {
  const id = useId();
  return (
    <section className={k.card} aria-labelledby={id} style={{ display: "grid", gap: 6, alignContent: "start", minWidth: 0 }}>
      <h3 id={id} style={{ margin: 0, fontSize: 16, lineHeight: 1.3 }}>{name}</h3>
      <p className={k.muted} style={{ margin: 0 }}>{detail}</p>
      <button type="button" className={k.btn} style={{ marginTop: 6, justifySelf: "start" }}>Chọn gói</button>
    </section>
  );
}

function Plans({ plans }: { plans: { name: string; detail: string }[] }) {
  return (
    <div style={{ padding: 16, display: "grid", gap: 10 }}>
      <strong style={{ fontSize: 15 }}>Chọn gói học</strong>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 8, alignItems: "start" }}>
        {plans.map((p) => <Plan key={p.name} {...p} />)}
      </div>
    </div>
  );
}

/** Sai: tên gói dài hơn thẻ, một hai từ cuối rớt xuống dòng thứ hai. */
export function Wrong() {
  return <Plans plans={PLANS.wrong} />;
}

/** Đúng: viết ngắn lại thành "Gói 3 tháng", "Gói 6 tháng", nằm gọn một dòng. */
export function Right() {
  return <Plans plans={PLANS.right} />;
}
