---
title: Tóm tắt video tham khảo
order: 5
---

# Tóm tắt video tham khảo

Tóm tắt từ phụ đề tự động (có nhiễu). Số liệu đánh dấu ⚠ là chủ quan hoặc chưa kiểm chứng.

| Video | Lấy được gì cho thư viện |
|---|---|
| [UX/UI Motion Design — Nguyễn Tuyến (Keyframe Talk #3)](https://www.youtube.com/watch?v=7-s8DB58VX8) | Phân loại: micro-interaction → icon → splash → onboarding → loading/empty/404 → nhân vật → prototype. Linear "cứng, dập"; follow-through giữa các bộ phận, không thì như "robot"; chuyển động theo cung. 200–400ms ổn, ≥500ms chậm. App nghiêm túc (bệnh viện) dùng chuyển động tối thiểu. Grab: animation theo bước đơn hàng giảm cảm giác chờ. Ưu tiên flow chính (đặt xe, thanh toán). Quy trình AE → Bodymovin → Lottie; ProtoPie để prototype. ⚠ "Lottie nhẹ hơn GIF 600%" là số quảng cáo. |
| [The Most Popular UI/UX Animation Technique — DesignCourse](https://www.youtube.com/watch?v=QiqSE2XcyDo) | Mask reveal: cha `overflow:hidden`, con `translateY(100%) → 0`. Stagger dòng 0.1s, ký tự 0.01s (0.1s/ký tự "quá lâu"). Không dùng linear. Thời lượng 1.4–1.7s chỉ hợp hero marketing → `text-mask-reveal`. |
| [UI/UX Redesign… — uxpeak](https://www.youtube.com/watch?v=GGg61sdEjeI) | Nhất quán: một lưới, một font, icon cùng logic, ảnh sản phẩm đồng nhất. Chiều sâu: card bo góc + bóng trượt đè lên ảnh khi cuộn; title vào top nav sticky để "không mất ngữ cảnh". Tổng tiền hiện trong nút → hết mơ hồ. |
| [NO MORE AI SLOP — Claude Design (Sergei Chyrkov)](https://www.youtube.com/watch?v=T96O8dTzi2Q) | Baseline không có design system thì "generic". Quy trình: reference (Pinterest/Mobbin) → dựng design system (type, màu, radius, elevation, motion) → áp dụng → thay SVG generic bằng ảnh thật → tái dùng system cho mọi kênh. "Process quan trọng hơn prompt". |
| [Super Smooth Mobile App Animations — Jason Lee](https://www.youtube.com/watch?v=3pgGmuN0Kc8) | Nhân vật tương tác (Rive state machine) biến app nhàm thành khác biệt. So sánh: video AI (nặng, không nhất quán) vs code thuần (cứng như "stick figure") vs Rive (nhẹ, tương tác). Brand guideline phải là đầu vào trước. Tham chiếu màn success của Duolingo/Headspace qua Mobbin. ⚠ Số doanh thu app là ước tính bên thứ ba. |
| [10 GitHub Repos for AI Motion Graphics — Matt Penny](https://www.youtube.com/watch?v=aD9X6Lc3dVk) | Chủ yếu cho video, không phải UI. Nguyên tắc dùng được: con người chọn style/asset, AI chỉ chọn và ghép mẫu đã chứng minh; 3D/glow/vật lý tăng cảm giác cao cấp nhưng thuộc nhóm `brand`/expressive. |

## Kết luận đưa vào thư viện
1. Bản thô (linear, cùng nhịp) là "bản thuần thứ hai" cần so sánh. Xem `01-why-motion.md`.
2. Chống slop = direction + design system trước, rồi mới chọn mẫu. Xem `02-direction-depth-anti-slop.md`.
3. Cường độ theo ngữ cảnh: nghiêm túc (y tế, ngân hàng) thì tối thiểu; giải trí/gamified thì nhân vật, nảy, thưởng. Xem `03-system-profiles.md`.
4. Lỗ hổng các video không lấp: spring params, perceived performance, easing theo ngữ cảnh. Phần này lấy từ Material 3, Carbon, Apple HIG, NN/g.
