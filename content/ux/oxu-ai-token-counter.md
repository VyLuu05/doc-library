---
title: Token counter
category: AI Intelligence
description: Token counter cho thấy độ dài prompt, ngân sách câu trả lời và rủi ro chi phí hoặc bị cắt trước khi chạm giới hạn.
updatedAt: 2026-12-23
tags: [OXU, AI Intelligence, User flow]
status: published
order: 99
series: AI Intelligence
---

## Tổng quan

Token counter cho thấy **độ dài prompt, ngân sách câu trả lời**, và **rủi ro chi phí hoặc bị cắt** trước khi người dùng chạm giới hạn. Dùng khi soạn prompt, nơi người dùng cần trạng thái, quy tắc và lối thoát rõ ràng.

## Khi nào dùng

### Nên dùng khi

- ✓ Soạn prompt có giới hạn cứng.
- ✓ Công cụ AI nhạy cảm về chi phí.
- ✓ Gỡ lỗi khi bị cắt hoặc tràn context.

### Không nên dùng khi

- ✗ Người dùng không chạm giới hạn khi dùng bình thường.
- ✗ Flow cho người dùng phổ thông, nơi số token gây khó hiểu: hiện chỉ báo độ dài đơn giản thay thế.

## Best practices

### Content

- ✓ Hiện mức dùng bằng cách dễ hiểu, như "1,200 / 8,000 tokens".
- ✓ Giải thích chuyện gì xảy ra khi chạm giới hạn: bị cắt, chặn gửi, hay tốn thêm chi phí.
- ✓ Hiện chi phí ước tính khi liên quan.
- ✗ Hiện số thô không có ngữ cảnh.
- ✗ Chặn gửi mà không giải thích vì sao.

### Thresholds

- ✓ Style trung tính dưới 80%, màu chữ chính từ 80–100%, lỗi khi vượt giới hạn.
- ✓ Cảnh báo trước khi người dùng chạm giới hạn.
- ✗ Dùng màu đỏ trước khi vượt giới hạn.
- ✗ Đổi màu mà không đổi cả chữ.

### Accessibility

- ✓ Gắn bộ đếm với ô nhập bằng `aria-describedby`.
- ✓ Chỉ thông báo số lượng khi gần hoặc vượt giới hạn (`aria-live="polite"`).
- ✗ Thông báo sau mỗi lần gõ phím.
- ✗ Chỉ dựa vào màu.

### Layout & positioning

- ✓ Đặt bộ đếm ở góc dưới bên phải ô nhập prompt.
- ✓ Hiện chi tiết (prompt, file, lịch sử) trong popover.
- ✗ Ẩn bộ đếm cho tới khi chạm giới hạn.

## Pattern liên quan

- [Context window](oxu-ai-context-window.md)
- [Prompt input](oxu-ai-prompt-input.md)
- [Model selector](oxu-ai-model-selector.md)
