---
title: Response feedback
category: AI Intelligence
description: Response feedback ghi nhận tín hiệu chất lượng câu trả lời AI với ít công sức nhất từ người dùng.
updatedAt: 2026-12-23
tags: [OXU, AI Intelligence, User flow]
status: published
order: 97
series: AI Intelligence
---

## Tổng quan

Response feedback ghi nhận **tín hiệu chất lượng câu trả lời AI** với **ít công sức nhất** từ người dùng. Dùng cho thumbs up/down, bình luận và ngữ cảnh cải thiện rõ ràng cho các câu trả lời sau.

## Khi nào dùng

### Nên dùng khi

- ✓ Thumbs up/down trên câu trả lời được tạo.
- ✓ Đánh giá chất lượng cho copilot nội bộ.
- ✓ Vòng tạo lại sau câu trả lời kém.

### Không nên dùng khi

- ✗ Nội dung không phải do AI tạo.
- ✗ Phản hồi không được thu thập hay sử dụng.

## Best practices

### Content

- ✓ Có thumbs up / down trên mỗi câu trả lời.
- ✓ Sau thumbs down, hỏi lý do bằng các lựa chọn nhanh, bình luận là tuỳ chọn.
- ✓ Cảm ơn người dùng và cho biết phản hồi được dùng thế nào.
- ✗ Bắt buộc bình luận mới gửi được phản hồi.
- ✗ Hỏi phản hồi cho mọi câu trả lời bằng pop-up.

### Accessibility

- ✓ Nhãn nút rõ ràng ("Good response", "Bad response").
- ✓ Thông báo trạng thái đã chọn.
- ✗ Chỉ dùng màu icon để thể hiện đã chọn.

### Visual design

- ✓ Control phản hồi nhỏ và thứ yếu.
- ✓ Trạng thái đã chọn rõ ràng sau khi bình chọn.
- ✗ Để control phản hồi tranh giành với câu trả lời.

### Layout & positioning

- ✓ Đặt control dưới mỗi câu trả lời, cạnh Copy và Regenerate.
- ✓ Hiện form lý do ngay tại chỗ hoặc trong popover nhỏ.
- ✗ Mở modal toàn phần cho phản hồi đơn giản.

## Pattern liên quan

- [AI chat interface](oxu-ai-chat-interface.md)
- [Streaming response](oxu-ai-streaming-response.md)
- [Popover](oxu-content-popover.md)
