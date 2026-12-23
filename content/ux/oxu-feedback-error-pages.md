---
title: Error pages
category: User Feedback
description: Error pages giải thích chuyện gì đã xảy ra khi không hiện được trang và giúp người dùng tìm lối ra.
updatedAt: 2026-12-23
tags: [OXU, User Feedback, User flow]
status: published
order: 83
series: User Feedback
---

## Tổng quan

Error pages giải thích **chuyện gì đã xảy ra** khi không hiện được một trang, và **giúp người dùng tìm lối ra**. Dùng cho các trạng thái 404, 403, 500 và bảo trì.

## Khi nào dùng

### Nên dùng khi

- ✓ 404 không tìm thấy, 403 không có quyền, 500 lỗi server, và bảo trì.

### Không nên dùng khi

- ✗ Lỗi bên trong một phần của trang: dùng thông báo lỗi inline.
- ✗ Validation form: dùng lỗi tại trường.

## Luồng các bước

| Bước | Điều gì xảy ra |
| --- | --- |
| 1. Lỗi xảy ra | Hệ thống hiện đúng trang cho loại lỗi. |
| 2. Giải thích | Nói chuyện gì đã xảy ra bằng ngôn ngữ đơn giản. |
| 3. Khôi phục | Có Go back, Go to dashboard, Search, hoặc Request access (403). |
| 4. Hỗ trợ | Có link liên hệ / trang trạng thái và mã lỗi để gửi bộ phận hỗ trợ. |

## Edge case

| Edge case | Cách xử lý |
| --- | --- |
| 403 không có quyền | Cho biết ai sở hữu tài nguyên và có Request access. |
| 500 lỗi server | Có Try again và hiện trang trạng thái. |
| Bảo trì | Hiện thời gian dự kiến kết thúc. |

## Best practices

### Content

- ✓ Dùng ngôn ngữ đơn giản, mã lỗi chỉ là chữ phụ.
- ✓ Đưa ra ít nhất một bước tiếp theo rõ ràng.
- ✗ Đổ lỗi cho người dùng.
- ✗ Hiện stack trace.

### Layout & positioning

- ✓ Giữ header và điều hướng khi có thể.
- ✓ Căn giữa thông báo, kèm một hành động chính.
- ✗ Để người dùng vào ngõ cụt, không có link nào.

## Pattern liên quan

- [Empty state](oxu-feedback-empty-state.md)
- [Notification](oxu-feedback-notification.md)
- [UX Writing (3) — Câu chữ mẫu theo tình huống](oxu-ux-writing-3-tinh-huong-cu-the.md)
