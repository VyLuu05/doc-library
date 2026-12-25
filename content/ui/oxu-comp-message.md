---
title: Message
category: Feedback
description: Message truyền tải thông tin quan trọng: neutral, tip, success, warning và error, có thể đóng, tự đóng hoặc tồn tại tới khi xử lý xong.
updatedAt: 2026-12-25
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

- ✓ Rõ ràng: nêu mục đích của message và hành động cần làm nếu có. ![Nên: Rõ ràng: nêu mục đích của message và hành động cần làm nếu có.](images/message/do-ro-rang-neu-muc-dich-cua.png)

### Hành vi

- ✓ Cho phép đóng message, trừ khi hành động là quan trọng. ![Nên: Cho phép đóng message, trừ khi hành động là quan trọng.](images/message/do-cho-phep-dong-message-tru-khi.png)
- ✗ Chồng các message lên nhau. ![Không nên: Chồng các message lên nhau.](images/message/dont-chong-cac-message-len-nhau.png)

### Accessibility

- ✓ Dùng `role="status"` cho message không quan trọng và `role="alert"` cho lỗi. ![Nên: Dùng role="status" cho message không quan trọng và role="alert" cho lỗi.](images/message/do-dung-role-status-cho-message-khong.png)
- ✓ Mỗi loại có icon riêng; không chỉ dựa vào màu. ![Nên: Mỗi loại có icon riêng; không chỉ dựa vào màu.](images/message/do-moi-loai-co-icon-rieng-khong.png)
- ✓ Cho người dùng đủ thời gian đọc message tự đóng. ![Nên: Cho người dùng đủ thời gian đọc message tự đóng.](images/message/do-cho-nguoi-dung-du-thoi-gian.png)

## Pattern liên quan

- [Banner](oxu-comp-banner.md)
- [Toast](oxu-comp-toast.md)
- [AI error states](oxu-ai-error-states.md)
