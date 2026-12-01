/**
 * Motion tokens — nguồn duy nhất cho thời lượng, easing, spring.
 * Mọi demo trong catalog/web/demos và mọi code skill sinh ra PHẢI lấy giá trị từ đây
 * (hoặc từ bản copy của file này trong dự án đích), không viết số "magic".
 *
 * Đơn vị: giây (Motion dùng giây).
 * Nguồn:
 *  - Material 3 easing/duration tokens (m3.material.io/styles/motion)
 *  - IBM Carbon motion: productive vs expressive (carbondesignsystem.com/elements/motion)
 *  - NN/g "Executing UX Animations: Duration and Motion Characteristics" (100–500ms)
 */

export type Bezier = [number, number, number, number];

/** Thang thời lượng. Vật càng to / đi càng xa → càng lâu. */
export const dur = {
  /** 100ms — phản hồi tức thời: press, đổi màu hover, focus ring */
  xs: 0.1,
  /** 150ms — vật nhỏ: toggle, tooltip, checkbox */
  sm: 0.15,
  /** 240ms — bề mặt vừa: dropdown, popover, toast, list item */
  md: 0.24,
  /** 400ms — bề mặt lớn: modal, sheet, chuyển trang */
  lg: 0.4,
  /** 700ms — biểu cảm: hero, storytelling, onboarding. Không dùng cho UI lặp lại */
  xl: 0.7,
} as const;

/** Easing. Vào dùng decelerate, ra dùng accelerate, đổi trạng thái tại chỗ dùng standard. */
export const ease = {
  /** M3 standard — đổi trạng thái tại chỗ */
  standard: [0.2, 0, 0, 1] as Bezier,
  /** M3 emphasized decelerate — phần tử ĐI VÀO màn hình (nhanh rồi chậm lại, "đáp xuống") */
  enter: [0.05, 0.7, 0.1, 1] as Bezier,
  /** M3 emphasized accelerate — phần tử RỜI màn hình (chậm rồi nhanh dần, "bị kéo đi") */
  exit: [0.3, 0, 0.8, 0.15] as Bezier,
  /** Carbon productive — công cụ làm việc, hiệu quả, kín đáo */
  productive: [0.2, 0, 0.38, 0.9] as Bezier,
  /** Carbon expressive — khoảnh khắc quan trọng, thương hiệu */
  expressive: [0.4, 0.14, 0.3, 1] as Bezier,
  /** Chỉ dùng cho chuyển động lặp vô hạn đều (marquee, spinner). Không dùng cho UI transition */
  linear: [0, 0, 1, 1] as Bezier,
} as const;

/**
 * Spring — dùng cho thứ người dùng chạm/kéo trực tiếp, hoặc có thể bị ngắt giữa chừng.
 * visualDuration = thời gian "nhìn thấy" tới đích; bounce 0 = không nảy.
 */
export const spring = {
  /** Gọn, không nảy — toggle, tab indicator, layout shift trong SaaS */
  snappy: { type: "spring", visualDuration: 0.2, bounce: 0 },
  /** Mượt, nảy rất nhẹ — sheet, card expand, reorder */
  smooth: { type: "spring", visualDuration: 0.35, bounce: 0.1 },
  /** Nảy rõ — chỉ cho khoảnh khắc vui/ăn mừng ở app tiêu dùng */
  bouncy: { type: "spring", visualDuration: 0.45, bounce: 0.3 },
} as const;

/** Khoảng cách dịch chuyển chuẩn (px). Ngắn = tinh tế; vào/ra không bay từ mép màn hình. */
export const distance = { nudge: 4, sm: 8, md: 16, lg: 32 } as const;

/** Stagger giữa các phần tử con (giây). Tổng stagger của 1 nhóm nên ≤ ~300ms. */
export const staggerStep = { tight: 0.03, normal: 0.05, loose: 0.08 } as const;

/**
 * Tính cách chuyển động (motion personality). Một sản phẩm chọn MỘT preset và giữ nguyên.
 * Đây là thứ làm UI "có bối cảnh thống nhất" thay vì mỗi chỗ một kiểu.
 */
export const personalities = {
  /** Chính xác — SaaS, dashboard, fintech: nhanh, không nảy, ít khoảng cách */
  precise: {
    feedback: dur.xs,
    small: dur.sm,
    surface: dur.md,
    page: 0.3,
    easing: ease.productive,
    spring: spring.snappy,
    distance: distance.sm,
    allowBounce: false,
  },
  /** Xúc giác — e-commerce, app tiêu dùng mobile: spring, phản hồi tay rõ */
  tactile: {
    feedback: dur.xs,
    small: dur.sm,
    surface: dur.md,
    page: dur.lg,
    easing: ease.standard,
    spring: spring.smooth,
    distance: distance.md,
    allowBounce: true,
  },
  /** Biểu cảm — landing, marketing, portfolio: chậm hơn, khoảng cách lớn, có nhịp */
  expressive: {
    feedback: dur.sm,
    small: dur.md,
    surface: dur.lg,
    page: dur.xl,
    easing: ease.expressive,
    spring: spring.smooth,
    distance: distance.lg,
    allowBounce: true,
  },
} as const;

export type PersonalityName = keyof typeof personalities;
