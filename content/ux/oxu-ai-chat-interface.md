---
title: AI chat interface
category: AI Intelligence
description: AI chat interface giúp quản lý prompt, câu trả lời dạng stream, lịch sử và hành động tiếp theo trong một luồng làm việc.
updatedAt: 2026-12-23
tags: [OXU, AI Intelligence, User flow]
status: published
order: 90
series: AI Intelligence
---

## Tổng quan

AI chat interface giúp các nhóm B2B quản lý **prompt, câu trả lời dạng stream, lịch sử và hành động tiếp theo** trong một luồng làm việc. Dùng cho sidebar trợ lý và copilot, nơi người dùng cần trạng thái, quy tắc và lối thoát rõ ràng.

## Khi nào dùng

### Nên dùng khi

- ✓ Sidebar trợ lý và copilot.
- ✓ Trải nghiệm hỗ trợ và trợ giúp.
- ✓ Sản phẩm AI lấy hội thoại làm trung tâm.

### Không nên dùng khi

- ✗ Việc có form rõ ràng, cố định: dùng form thông thường.
- ✗ Hành động AI một lần: dùng AI suggestions ngay tại chỗ.
- ✗ Người dùng không kiểm chứng được kết quả mà độ chính xác lại quan trọng.

## Best practices

### Content

- ✓ Hiện các prompt gợi ý trong empty state.
- ✓ Gắn nhãn rõ cho câu trả lời của AI và hiện nguồn khi có dùng.
- ✓ Có Copy, Regenerate và Feedback trên mỗi câu trả lời.
- ✗ Trình bày kết quả AI như sự thật đã được kiểm chứng.
- ✗ Giấu model hoặc công cụ đã dùng.
- ✗ Mất lịch sử hội thoại khi tải lại trang.

### Accessibility

- ✓ Thông báo câu trả lời mới một cách nhẹ nhàng, không đọc từng token.
- ✓ Ô nhập prompt luôn tới được bằng bàn phím.
- ✗ Giật focus trong lúc câu trả lời đang stream.
- ✗ Chỉ dùng màu để phân biệt tin nhắn người dùng và AI.

### Visual design

- ✓ Tách rõ tin nhắn người dùng và tin nhắn AI.
- ✓ Trạng thái đang nghĩ / đang stream rõ ràng.
- ✗ Animation quá nhiều cho chữ hoặc avatar.
- ✗ Để các nút hành động tranh giành với câu trả lời.

### Layout & positioning

- ✓ Ô nhập prompt cố định ở dưới cùng.
- ✓ Chỉ tự cuộn khi người dùng đang ở cuối.
- ✓ Desktop hiện lịch sử hội thoại trong side panel.
- ✗ Để ô nhập xê dịch khi nội dung đang stream.
- ✗ Ép layout sidebar của desktop lên mobile.

## Pattern liên quan

- [Prompt input](oxu-ai-prompt-input.md)
- [Streaming response](oxu-ai-streaming-response.md)
- [Response feedback](oxu-ai-response-feedback.md)
