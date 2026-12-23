---
title: Message
category: Feedback
description: Message truyền tải thông tin quan trọng: neutral, tip, success, warning và error, có thể đóng, tự đóng hoặc tồn tại tới khi xử lý xong.
updatedAt: 2026-12-23
tags: [OXU, UI Components, Feedback]
status: published
order: 141
series: Feedback
---

## Tổng quan

Message truyền tải thông tin quan trọng tới người dùng. Message thúc đẩy hành động hoặc chia sẻ cập nhật quan trọng, và có thể đóng được, tự đóng, hoặc tồn tại cho tới khi vấn đề được giải quyết.

Dùng message để:

- Gợi ý hành động tiếp theo của người dùng.
- Chia sẻ cập nhật quan trọng ảnh hưởng tới trải nghiệm.
- Thông báo vấn đề toàn site, như mất kết nối hoặc mất dữ liệu.

## Biến thể

| Biến thể | Cách dùng |
| --- | --- |
| Neutral | Cho ghi chú chính, thay đổi thông tin hoặc hành động không quan trọng. Dùng neutral màu trắng trên nền Gray 100 và neutral màu Gray 100 trên nền trắng. |
| Tip | Cho cập nhật sản phẩm, tính năng mới hoặc hướng dẫn onboarding. Cho phép đóng. |
| Success | Xác nhận hành động đã hoàn tất hoặc kết quả tích cực. Cho phép đóng. |
| Warning | Ngăn lỗi hoặc cảnh báo trước hành động quan trọng. Dùng hạn chế để không gây căng thẳng. |
| Error | Chỉ cho sự kiện thất bại, phá huỷ hoặc nghiêm trọng. Dùng hạn chế để không gây căng thẳng. |

## Trạng thái

| Trạng thái | Mô tả |
| --- | --- |
| Visible | Message đang hiện. |
| Dismissed | Message đóng được thì người dùng có thể đóng. |
| Auto-dismissed | Xác nhận ngắn có thể tự biến mất; không bao giờ tự đóng message lỗi. |

## Best practices

### Nội dung

- ✓ Rõ ràng: nêu mục đích của message và hành động cần làm nếu có.

### Hành vi

- ✓ Cho phép đóng message, trừ khi hành động là quan trọng.
- ✗ Chồng các message lên nhau.

### Accessibility

- ✓ Dùng `role="status"` cho message không quan trọng và `role="alert"` cho lỗi.
- ✓ Mỗi loại có icon riêng; không chỉ dựa vào màu.
- ✓ Cho người dùng đủ thời gian đọc message tự đóng.

## Pattern liên quan

- [Banner](oxu-comp-banner.md)
- [Toast](oxu-comp-toast.md)
- [AI error states](oxu-ai-error-states.md)
