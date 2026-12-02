#!/usr/bin/env node
/**
 * Hook UserPromptSubmit của skill dm-web (khai trong frontmatter SKILL.md; chạy từ lúc skill được gọi tới hết cuộc trò chuyện).
 * Câu người dùng vừa gửi giống lời sửa giao diện thì in MỘT dòng nhắc; Claude Code đưa dòng đó vào ngữ cảnh.
 * Không tự ghi gì: regex dễ nhầm, Claude quyết có ghi hay không (SKILL.md › Khi người dùng sửa lại).
 * Lỗi gì cũng thoát 0 và im lặng, không bao giờ chặn câu của người dùng.
 * build-skill chép file này vào skill/dm-web/scripts/.
 *
 * Thử: echo '{"prompt":"đừng để nút Huỷ màu đỏ"}' | node scripts/nudge.mjs
 */
// \b của JS không coi chữ có dấu (đ, ữ…) là chữ cái, nên tự làm ranh giới từ theo Unicode
const word = (src) => new RegExp(`(?<![\\p{L}\\p{N}])(?:${src})(?![\\p{L}\\p{N}])`, "iu");
const EXPLICIT = /^\s*(ghi quy tắc|ghi góp ý|thêm quy tắc)\s*:/iu;
const CORRECTION = [
  "đừng", "không phải", "sai rồi", "chưa đúng", "sửa lại", "thay vì", "đổi.{1,60}(?:thành|sang)",
  "không (?:thích|muốn|nên)", "bỏ (?:cái|đi)", "(?:xấu|rối|chói|khó nhìn|khó đọc) (?:quá|thế|vậy)",
  "từ nay", "lần sau", "luôn luôn", "nhầm", "don'?t", "instead of", "should be", "wrong", "never",
].map(word);
const UI = word("nút|màu|chữ|ô nhập|ô|form|dropdown|menu|hiệu ứng|chuyển động|icon|biểu tượng|banner|bảng|thẻ|card|dialog|hộp thoại|khoảng cách|font|cỡ chữ|viền|bo góc|nền|tab|bộ lọc|placeholder|tooltip|toast|thông báo|giao diện|màn hình|bố cục|layout|animation|button|color|spacing|border|radius|modal");
// Câu hỏi, lệnh slash, câu chỉ báo lỗi kỹ thuật: không nhắc
const SKIP = [/[?？]\s*$/u, /^\s*\//u, word("build|compile|lỗi build|stack trace|typeerror|exception")];

import { appendFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

let raw = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", (c) => (raw += c));
process.stdin.on("end", () => {
  // Nhật ký một dòng mỗi lần hook chạy (thư mục tạm của máy): để biết hook có thật sự được gọi
  try { appendFileSync(join(tmpdir(), "dm-web-hooks.log"), `${new Date().toISOString()} nudge ${process.argv[2] ?? ""}\n`); } catch { /* bỏ qua */ }
  try {
    const prompt = String(JSON.parse(raw || "{}").prompt ?? "").trim();
    if (!prompt) return;
    if (EXPLICIT.test(prompt)) {
      console.log("[dm-web] Người dùng nói rõ muốn ghi vào thư viện: ghi đúng lời họ (report.mjs add, hoặc file quy tắc nháp nếu đang ở repo design-master), rồi báo một dòng.");
      return;
    }
    if (prompt.length < 6 || prompt.length > 1500 || SKIP.some((r) => r.test(prompt))) return;
    if (CORRECTION.some((r) => r.test(prompt)) && UI.test(prompt)) {
      console.log("[dm-web] Câu vừa rồi giống lời sửa giao diện. Nếu nó chạm một quy tắc hoặc là sở thích mới: làm theo, rồi ghi vào DESIGN.md (chỉ dự án này) hoặc report.mjs add (mọi dự án), báo một dòng. Không phải thì bỏ qua.");
    }
  } catch { /* im lặng */ }
});
