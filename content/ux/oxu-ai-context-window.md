---
title: Context window
category: AI Intelligence
description: Context window cho thấy bộ nhớ còn lại bao nhiêu và hệ thống sẽ giữ, nén hay bỏ phần nào.
updatedAt: 2026-12-23
tags: [OXU, AI Intelligence, User flow]
status: published
order: 94
series: AI Intelligence
---

## Tổng quan

Context window cho thấy **bộ nhớ còn lại bao nhiêu** và hệ thống sẽ **giữ, nén hay bỏ** phần nào. Dùng cho các phiên làm việc AI dài, nơi người dùng cần trạng thái, quy tắc và lối thoát rõ ràng.

## Khi nào dùng

### Nên dùng khi

- ✓ Phiên làm việc AI kéo dài.
- ✓ Chat và copilot dùng nhiều file.
- ✓ Có nguy cơ prompt hoặc câu trả lời bị cắt.

### Không nên dùng khi

- ✗ Cuộc chat ngắn, không bao giờ chạm giới hạn.
- ✗ Người dùng không kiểm soát context (ví dụ bot FAQ đơn giản).

## Best practices

### Content

- ✓ Hiện đã dùng bao nhiêu context (ví dụ "64% used").
- ✓ Giải thích phần nào sẽ được giữ, tóm tắt hoặc bỏ khi chạm giới hạn.
- ✓ Có hành động: bắt đầu chat mới, gỡ file, hoặc tóm tắt.
- ✗ Âm thầm bỏ tin nhắn hoặc file cũ.
- ✗ Hiện số token thô mà không có tóm tắt bằng lời.

### Thresholds

- ✓ Style trung tính dưới 75%, cảnh báo từ 75–90%, lỗi khi chạm giới hạn.
- ✓ Cảnh báo trước khi bị cắt.
- ✗ Cảnh báo quá sớm gây hoang mang.
- ✗ Đợi tới khi chạm giới hạn mới cảnh báo.

### Accessibility

- ✓ Thanh đo có giá trị dạng chữ (`role="meter"`).
- ✓ Chỉ thông báo khi vượt ngưỡng.
- ✗ Chỉ dùng màu để thể hiện mức.

### Layout & positioning

- ✓ Đặt chỉ báo gần ô nhập prompt.
- ✓ Bấm vào thì hiện chi tiết trong popover.
- ✗ Để chỉ báo tranh giành với cuộc hội thoại.

## Pattern liên quan

- [Token counter](oxu-ai-token-counter.md)
- [Prompt input](oxu-ai-prompt-input.md)
- [AI chat interface](oxu-ai-chat-interface.md)
