<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# tab-indicator-shared — Gạch chân tab trượt (Shared tab indicator)
Danh sách & bố cục · subtle · cost low · a11y low

| Hệ thống | Fit | Lý do |
|---|---|---|
| saas | ● recommended | Tabs, segmented control, filter bar. spring.snappy, không nảy; nội dung panel đổi tức thì. |
| marketing | ● recommended | Tab bảng giá tháng/năm, tab tính năng. Có thể dùng spring.smooth cho cảm giác mềm hơn. |
| ecommerce | ● recommended | Tab mô tả/đánh giá, segmented chọn size. Trên mobile chỉ báo dạng pill đổ nền cũng dùng layoutId như nhau. |
| fintech | ● recommended | Chọn kỳ (1N/1T/1Th/1Năm) trên biểu đồ, tab tài khoản. Không nảy; dữ liệu đổi ngay khi bấm, không chờ gạch chân tới nơi. |

- **Thông số:** spring.snappy (visualDuration 200ms, bounce 0); easing spring.snappy (có thể bị ngắt khi bấm tab liên tục); Một phần tử chỉ báo với layoutId, render bên trong tab đang chọn; LayoutGroup id riêng mỗi tab-bar
- **Reduced motion:** Có thể giữ (dịch chuyển ngắn, cùng trục với mắt đang đọc) hoặc chuyển tức thì qua MotionConfig reducedMotion='user'.
- **Liên quan:** `card-expand-shared`, `step-wizard-direction`, `toggle-spring`, `selected-is-neutral`, `current-location-visible`, `tab-own-content`

## Là gì
Gạch chân (hoặc pill nền) của tab đang chọn trượt sang tab mới và co giãn theo bề rộng nhãn mới, thay vì biến mất ở tab cũ và xuất hiện ở tab mới.

## So với bản thuần
**Bản thuần:** Gạch chân tắt ở tab cũ, bật ở tab mới trong cùng frame. Với tab bar dài hoặc nhãn gần giống nhau, mắt phải dò lại cả hàng để biết tab nào đang chọn.

**Có hiệu ứng:** Gạch chân trượt từ tab cũ sang tab mới trong ~200ms. Mắt đi theo nó và dừng đúng chỗ.

**Tại sao khác:**
- *Object constancy:* `layoutId` cho Motion biết chỉ báo ở tab cũ và tab mới là *cùng một vật*. Một vật đổi chỗ thì mắt theo được; hai vật (một tắt, một bật) thì não phải tìm cái mới.
- *Định hướng:* hướng trượt cho biết tab mới nằm bên trái hay phải tab cũ, hữu ích khi nội dung panel cũng trượt theo hướng đó (`step-wizard-direction`).
- *Phản hồi tức thì mà không chặn:* chuyển động bắt đầu ngay khi bấm, panel đổi ngay. Không ai phải chờ animation để đọc.
- *Spring:* bấm tab liên tục, gạch chân đổi hướng giữa chừng từ vận tốc hiện tại, không giật.

**Khi bản thuần tốt hơn:** Tab dọc rất dài (20+ mục, sidebar), nơi gạch chân phải trượt qua cả màn hình: chuyển động dài gây chú ý thừa. Đổi tức thì, hoặc chỉ đổi nền tại chỗ.

## Khi dùng / khi tránh
- **Dùng:** tabs, segmented control, chọn kỳ biểu đồ, nav ngang với chỉ báo.
- **Tránh:** animate `left`/`width` của gạch chân bằng tay (tốn layout, phải đo); để nội dung panel chờ gạch chân tới nơi; nhiều tab-bar trên một trang mà không cô lập `layoutId`.

## Thông số
- Chỉ báo render *bên trong* tab đang chọn, cùng `layoutId`; tab cần `position: relative`.
- `transition={spring.snappy}` (SaaS/fintech) hoặc `spring.smooth` (marketing/consumer).
- Bọc mỗi tab-bar trong `<LayoutGroup id={useId()}>`: `layoutId` là toàn cục, hai tab-bar cùng id sẽ "giật" chỉ báo sang nhau.
- Màu chữ tab có thể đổi tức thì; chỉ cần chỉ báo chuyển động.
- Màu chỉ báo: màu mực trung tính (`--k-fg`), không accent. Cách nhấn tab đang chọn và `aria-selected` là việc của rule `selected-is-neutral`; hiệu ứng này chỉ lo chỉ báo trượt.

## Lỗi thường gặp
- Hai component cùng `layoutId="underline"` trên một trang (vd tab trong modal và tab trên trang) → gạch chân bay giữa hai nơi.
- Chỉ báo nằm ngoài tab với vị trí tính bằng JS → lệch khi font tải xong hoặc khi resize.
- Bounce rõ: gạch chân vượt quá rồi lùi lại, trông như lỗi căn lề.

## Ghi chú nền tảng
- **iOS:** UISegmentedControl đã có thumb trượt sẵn; tab bar dưới đáy không dùng gạch chân.
- **Android:** Material TabLayout có indicator trượt sẵn, dùng nguyên.
- **Web:** đây là ví dụ kinh điển của `layoutId`; cùng kỹ thuật cho pill nền, nav active.

## Code (React + Motion — `Animated` là bản dùng; `Plain` để so sánh)
```tsx
import { useId, useState, type CSSProperties } from "react";
import { LayoutGroup, motion } from "motion/react";
import { spring } from "../tokens";
import { Center, k } from "../demo-kit";

const tabs = [
  { id: "overview", label: "Tổng quan", body: "Số dư 48.200.000 ₫ · 12 giao dịch tuần này." },
  { id: "tx", label: "Giao dịch", body: "3 giao dịch chờ duyệt, 1 bị từ chối." },
  { id: "report", label: "Báo cáo", body: "Báo cáo tháng 11 đã sẵn sàng để tải." },
];

const listStyle: CSSProperties = { display: "flex", gap: 4, borderBottom: "1px solid var(--k-line)" };
const tabStyle = (on: boolean): CSSProperties => ({
  all: "unset", cursor: "pointer", position: "relative", padding: "8px 10px", fontWeight: 600, fontSize: 13,
  color: on ? "var(--k-fg)" : "var(--k-muted)",
});
// Gạch chân màu mực trung tính, không accent (rule selected-is-neutral)
const underline: CSSProperties = { position: "absolute", left: 0, right: 0, bottom: -1, height: 2, borderRadius: 1, background: "var(--k-fg)" };

export function Plain() {
  const [active, setActive] = useState(tabs[0].id);
  return (
    <Center>
      <div className={k.card} style={{ width: 300 }}>
        <div role="tablist" style={listStyle}>
          {tabs.map((t) => (
            <button key={t.id} role="tab" aria-selected={active === t.id} style={tabStyle(active === t.id)} onClick={() => setActive(t.id)}>
              {t.label}
              {/* Bản thuần: gạch chân biến mất ở tab cũ, xuất hiện ở tab mới trong cùng 1 frame */}
              {active === t.id && <span style={underline} />}
            </button>
          ))}
        </div>
        <p className={k.muted} role="tabpanel" style={{ marginTop: 10 }}>{tabs.find((t) => t.id === active)?.body}</p>
      </div>
    </Center>
  );
}

export function Animated() {
  const [active, setActive] = useState(tabs[0].id);
  // layoutId là toàn cục trên trang. LayoutGroup id riêng → gạch chân không bay sang tab-bar khác (vd 2 demo cùng trang)
  const group = useId();
  return (
    <LayoutGroup id={group}>
      <Center>
        <div className={k.card} style={{ width: 300 }}>
          <div role="tablist" style={listStyle}>
            {tabs.map((t) => (
              <button key={t.id} role="tab" aria-selected={active === t.id} style={tabStyle(active === t.id)} onClick={() => setActive(t.id)}>
                {t.label}
                {/* Cùng layoutId: Motion coi gạch chân ở tab cũ và tab mới là MỘT vật → trượt + co giãn bề rộng tới tab mới */}
                {active === t.id && <motion.span layoutId="tab-underline" style={underline} transition={spring.snappy} />}
              </button>
            ))}
          </div>
          {/* Nội dung panel đổi tức thì: chỉ chỉ báo chuyển động, nội dung cần đọc ngay */}
          <p className={k.muted} role="tabpanel" style={{ marginTop: 10 }}>{tabs.find((t) => t.id === active)?.body}</p>
        </div>
      </Center>
    </LayoutGroup>
  );
}
```

Nguồn: [Motion — Layout animations (layoutId)](https://motion.dev/docs/react-layout-animations) · [Motion — LayoutGroup](https://motion.dev/docs/react-layout-group) · [NN/g — Tabs, Used Right](https://www.nngroup.com/articles/tabs-used-right/)
