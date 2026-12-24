---
title: Error pages
category: User Feedback
description: Error pages giải thích chuyện gì đã xảy ra khi không hiện được trang và giúp người dùng tìm lối ra.
updatedAt: 2026-12-24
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

- ✓ Dùng ngôn ngữ đơn giản, mã lỗi chỉ là chữ phụ. ![Nên: Dùng ngôn ngữ đơn giản, mã lỗi chỉ là chữ phụ.](images/error-pages/do-dung-ngon-ngu-don-gian-ma.png)
- ✓ Đưa ra ít nhất một bước tiếp theo rõ ràng. ![Nên: Đưa ra ít nhất một bước tiếp theo rõ ràng.](images/error-pages/do-dua-ra-it-nhat-mot-buoc.png)
- ✗ Đổ lỗi cho người dùng. ![Không nên: Đổ lỗi cho người dùng.](images/error-pages/dont-do-loi-cho-nguoi-dung.png)
- ✗ Hiện stack trace. ![Không nên: Hiện stack trace.](images/error-pages/dont-hien-stack-trace.png)

### Layout & positioning

- ✓ Giữ header và điều hướng khi có thể. ![Nên: Giữ header và điều hướng khi có thể.](images/error-pages/do-giu-header-va-dieu-huong-khi.png)
- ✓ Căn giữa thông báo, kèm một hành động chính. ![Nên: Căn giữa thông báo, kèm một hành động chính.](images/error-pages/do-can-giua-thong-bao-kem-mot.png)
- ✗ Để người dùng vào ngõ cụt, không có link nào. ![Không nên: Để người dùng vào ngõ cụt, không có link nào.](images/error-pages/dont-de-nguoi-dung-vao-ngo-cut.png)

## Pattern liên quan

- [Empty state](oxu-feedback-empty-state.md)
- [Notification](oxu-feedback-notification.md)
- [UX Writing (3) — Câu chữ mẫu theo tình huống](oxu-ux-writing-3-tinh-huong-cu-the.md)
