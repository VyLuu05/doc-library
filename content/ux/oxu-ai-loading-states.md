---
title: AI loading states
category: AI Intelligence
description: AI loading states cho thấy tiến độ và việc AI đang làm, mà không hứa một thời điểm xong cố định.
updatedAt: 2026-12-23
tags: [OXU, AI Intelligence, User flow]
status: published
order: 92
series: AI Intelligence
---

## Tổng quan

AI loading states cho thấy **tiến độ, trạng thái sẵn sàng stream và việc AI đang làm**, mà không ngụ ý một thời điểm hoàn thành cố định. Dùng cho các lần tạo nội dung lâu, để giảm ma sát mà vẫn giữ rõ trạng thái, quy tắc và lối thoát.

## Khi nào dùng

### Nên dùng khi

- ✓ Tạo nội dung mất nhiều thời gian.
- ✓ Gọi công cụ và truy xuất dữ liệu.
- ✓ Chuẩn bị stream trước khi token đầu tiên tới.

### Không nên dùng khi

- ✗ Hành động dưới 1 giây: không cần trạng thái loading.
- ✗ Loading không liên quan tới AI: dùng component loading hoặc skeleton chuẩn.

## Best practices

### Content

- ✓ Mô tả AI đang làm gì (Searching, Reading files, Writing).
- ✓ Với việc lâu, hiện thời gian đã trôi qua thay vì ước tính giả.
- ✓ Có Stop khi đang tạo nội dung lâu.
- ✗ Hứa một thời điểm xong cố định.
- ✗ Hiện spinner không có ngữ cảnh cho việc lâu.

### Accessibility

- ✓ Thông báo khi trạng thái thay đổi, không đọc từng khung hình animation.
- ✓ Tôn trọng tuỳ chọn giảm chuyển động (reduced motion).
- ✗ Lặp đi lặp lại thông báo trong lúc tải.
- ✗ Bỏ nút Stop khỏi thứ tự Tab.

### Visual design

- ✓ Dùng skeleton hoặc chỉ báo đang gõ trước token đầu tiên.
- ✓ Hiện tiến độ từng bước khi gọi công cụ và truy xuất.
- ✗ Animation quá nhiều cho token hoặc chip trạng thái.
- ✗ Dùng nhiều kiểu loading khác nhau cho cùng một việc.

### Layout & positioning

- ✓ Hiện loading đúng chỗ câu trả lời sẽ xuất hiện.
- ✓ Ô nhập prompt vẫn dùng được khi đang tải.
- ✗ Chặn cả màn hình trong lúc tạo nội dung.
- ✗ Làm layout xê dịch khi token đầu tiên tới.

## Pattern liên quan

- [Streaming response](oxu-ai-streaming-response.md)
- [AI error states](oxu-ai-error-states.md)
- [AI chat interface](oxu-ai-chat-interface.md)
