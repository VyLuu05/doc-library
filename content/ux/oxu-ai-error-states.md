---
title: AI error states
category: AI Intelligence
description: AI error states giải thích khi AI gặp lỗi và đưa ra lối khôi phục rõ ràng.
updatedAt: 2026-12-23
tags: [OXU, AI Intelligence, User flow]
status: published
order: 91
series: AI Intelligence
---

## Tổng quan

AI error states **giải thích khi AI gặp lỗi** và đưa ra **lối khôi phục rõ ràng**. Dùng cho giới hạn yêu cầu, lỗi nhà cung cấp và các lỗi khác cần bước tiếp theo minh bạch.

## Khi nào dùng

### Nên dùng khi

- ✓ Lỗi giới hạn yêu cầu (rate limit) và lỗi nhà cung cấp.
- ✓ Bị chặn vì an toàn hoặc chính sách.
- ✓ Lỗi mạng và hết thời gian trong lúc tạo nội dung.

### Không nên dùng khi

- ✗ Lỗi không liên quan tới AI: dùng thông báo lỗi thông thường.
- ✗ Lỗi validation trong prompt: hiện lỗi ngay tại trường.

## Best practices

### Content

- ✓ Nói rõ cái gì thất bại và người dùng làm được gì: thử lại, chờ, hoặc đổi yêu cầu.
- ✓ Thông báo riêng cho giới hạn yêu cầu, hết thời gian, bị chặn vì chính sách và lỗi mạng.
- ✓ Giữ nguyên prompt và phần kết quả đã có.
- ✗ Dùng một câu "Something went wrong" chung cho mọi trường hợp.
- ✗ Hiện mã lỗi thô của nhà cung cấp.
- ✗ Đổ lỗi cho người dùng khi bị chặn vì chính sách.

### Recovery

- ✓ Có Retry với cùng prompt.
- ✓ Với giới hạn yêu cầu, cho biết khi nào thử lại được.
- ✓ Có hướng khác, như model khác hoặc yêu cầu ngắn hơn.
- ✗ Tự thử lại không ngừng.
- ✗ Bỏ prompt sau khi thất bại.

### Accessibility

- ✓ Thông báo lỗi bằng `role="alert"`.
- ✓ Chỉ chuyển focus tới Retry khi lỗi chặn người dùng.
- ✗ Chỉ dùng màu để thể hiện trạng thái lỗi.

### Visual design

- ✓ Hiện lỗi ngay tại chỗ câu trả lời lẽ ra xuất hiện.
- ✓ Dùng style lỗi chuẩn kèm icon.
- ✗ Giấu lỗi bên dưới câu trả lời dài.
- ✗ Dùng hình ảnh báo động cho vấn đề nhỏ.

## Pattern liên quan

- [AI loading states](oxu-ai-loading-states.md)
- [AI chat interface](oxu-ai-chat-interface.md)
- [Notification](oxu-feedback-notification.md)
