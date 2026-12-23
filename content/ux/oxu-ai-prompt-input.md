---
title: Prompt input
category: AI Intelligence
description: Prompt input giúp nhập prompt có cấu trúc, chỉ dẫn tiếp theo và tệp đính kèm mà không làm chậm luồng làm việc.
updatedAt: 2026-12-23
tags: [OXU, AI Intelligence, User flow]
status: published
order: 96
series: AI Intelligence
---

## Tổng quan

Prompt input giúp các nhóm B2B nhập **prompt có cấu trúc, chỉ dẫn tiếp theo và tệp đính kèm** mà không làm chậm luồng làm việc. Dùng cho ô soạn chat, nơi người dùng cần trạng thái, quy tắc và lối thoát rõ ràng.

## Khi nào dùng

### Nên dùng khi

- ✓ Ô soạn chat cho đầu vào AI tập trung.
- ✓ Workbench AI có prompt dùng lại.
- ✓ Prompt có cấu trúc kèm file hoặc chế độ.

### Không nên dùng khi

- ✗ Đầu vào đơn giản, có cấu trúc: dùng trường form thông thường.
- ✗ Không cần file hay chế độ: dùng text area cơ bản.

## Best practices

### Content

- ✓ Placeholder hữu ích, cho thấy người dùng có thể hỏi gì.
- ✓ Tệp đính kèm hiện thành chip có nút xoá.
- ✓ Hiện giới hạn (dung lượng, loại file, độ dài) ngay từ đầu.
- ✗ Dùng placeholder làm chỉ dẫn duy nhất.
- ✗ Âm thầm bỏ tệp đính kèm quá lớn.

### Behavior

- ✓ Enter để gửi, Shift+Enter để xuống dòng.
- ✓ Tự giãn tới khoảng 6 dòng, sau đó cuộn.
- ✓ Giữ bản nháp nếu gửi thất bại.
- ✗ Gửi bằng Enter khi đang gõ bằng bộ gõ (IME composition).
- ✗ Xoá prompt trước khi yêu cầu thành công.

### Accessibility

- ✓ Ô nhập có nhãn nhìn thấy được hoặc nhãn truy cập được.
- ✓ Nút Send, Attach và Stop có tên truy cập được.
- ✗ Nút chỉ có icon mà không có nhãn hoặc tooltip.

### Layout & positioning

- ✓ Ô nhập cố định ở dưới cùng của chat.
- ✓ Send bên phải, Attach bên trái.
- ✗ Để bàn phím che ô nhập trên mobile.
- ✗ Để các control xê dịch khi ô nhập giãn ra.

## Pattern liên quan

- [AI chat interface](oxu-ai-chat-interface.md)
- [Token counter](oxu-ai-token-counter.md)
- [File input](oxu-forms-file-input.md)
