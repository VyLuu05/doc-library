---
title: Model selector
category: AI Intelligence
description: Model selector giúp chọn đúng model hoặc mức năng lực mà không cần biết thuật ngữ của nhà cung cấp.
updatedAt: 2026-12-23
tags: [OXU, AI Intelligence, User flow]
status: published
order: 95
series: AI Intelligence
---

## Tổng quan

Model selector giúp các nhóm B2B **chọn đúng model hoặc mức năng lực** mà không cần biết thuật ngữ của nhà cung cấp. Dùng cho workbench AI nhiều model, nơi người dùng cần trạng thái, quy tắc và lối thoát rõ ràng.

## Khi nào dùng

### Nên dùng khi

- ✓ Workbench nhiều model.
- ✓ Lựa chọn giữa tốc độ và chất lượng.
- ✓ Flow AI có tính năng giới hạn theo gói.

### Không nên dùng khi

- ✗ Chỉ có một model.
- ✗ Người dùng không nên chọn (hệ thống tự chọn model tốt nhất).

## Best practices

### Content

- ✓ Đặt tên model theo năng lực (Fast, Balanced, Advanced), kèm mô tả ngắn.
- ✓ Cho thấy đánh đổi: tốc độ, chất lượng, chi phí, giới hạn.
- ✓ Đánh dấu model mặc định / khuyến nghị.
- ✗ Chỉ dùng thuật ngữ nhà cung cấp hoặc mã phiên bản làm tên.
- ✗ Đổi model mà không báo người dùng.

### Behavior

- ✓ Nhớ lựa chọn gần nhất của người dùng.
- ✓ Cho biết tính năng nào không có trên một model.
- ✓ Model đang chọn luôn hiện trong cuộc hội thoại.
- ✗ Reset model khi người dùng bắt đầu tin nhắn mới.
- ✗ Ẩn model bị giới hạn mà không giải thích cách có quyền dùng.

### Accessibility

- ✓ Dùng pattern listbox / menu chuẩn, hỗ trợ bàn phím.
- ✓ Thông báo model đã chọn.
- ✗ Chỉ dùng icon để thể hiện mức model.

### Layout & positioning

- ✓ Đặt bộ chọn gần ô nhập prompt hoặc trên header của chat.
- ✓ Dùng bottom sheet trên mobile.
- ✗ Giấu bộ chọn trong settings khi người dùng hay đổi.

## Pattern liên quan

- [Prompt input](oxu-ai-prompt-input.md)
- [AI chat interface](oxu-ai-chat-interface.md)
- [Bottom sheet](oxu-content-bottom-sheet.md)
