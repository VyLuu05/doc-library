---
title: Streaming response
category: AI Intelligence
description: Streaming response hiện kết quả AI ngay khi đang được tạo, để người dùng đọc và hành động sớm hơn.
updatedAt: 2026-12-23
tags: [OXU, AI Intelligence, User flow]
status: published
order: 98
series: AI Intelligence
---

## Tổng quan

Streaming response hiện **kết quả AI ngay khi đang được tạo**, để người dùng **đọc và hành động sớm hơn**. Dùng cho câu trả lời của chat và trợ lý, nơi cần trạng thái, quy tắc và lối thoát rõ ràng.

## Khi nào dùng

### Nên dùng khi

- ✓ Câu trả lời chat có tiến độ nhìn thấy được.
- ✓ Kết quả có cấu trúc được dựng dần.
- ✓ Câu trả lời dài mà người dùng cần đọc sớm.

### Không nên dùng khi

- ✗ Câu trả lời rất ngắn, tới gần như ngay lập tức.
- ✗ Dữ liệu có cấu trúc phải đầy đủ mới dùng được (ví dụ JSON cho một hành động).

## Best practices

### Content

- ✓ Hiển thị Markdown dần dần (tiêu đề, danh sách, code).
- ✓ Có Stop generating bất cứ lúc nào.
- ✓ Giữ phần kết quả đã có nếu stream bị dừng hoặc lỗi.
- ✗ Giấu câu trả lời cho tới khi xong hẳn.
- ✗ Bỏ phần kết quả đã có khi lỗi.

### Behavior

- ✓ Chỉ tự cuộn khi người dùng đang ở cuối.
- ✓ Hiện nút Jump to latest khi người dùng cuộn lên.
- ✓ Bật Copy và các hành động khi stream xong.
- ✗ Ép cuộn khi người dùng đang đọc phần phía trên.
- ✗ Để layout nhảy khi token tới.

### Accessibility

- ✓ Thông báo khi bắt đầu và khi xong, không đọc từng token.
- ✓ Tôn trọng reduced motion cho con trỏ hoặc hiệu ứng gõ chữ.
- ✗ Dùng live region đọc từng token.

### Visual design

- ✓ Con trỏ hoặc chỉ báo nhẹ trong lúc stream.
- ✓ Code block dễ đọc ngay khi đang được dựng.
- ✗ Animation quá nhiều cho token.

## Pattern liên quan

- [AI loading states](oxu-ai-loading-states.md)
- [AI chat interface](oxu-ai-chat-interface.md)
- [AI error states](oxu-ai-error-states.md)
