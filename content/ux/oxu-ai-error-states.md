---
title: AI error states
category: AI Intelligence
description: AI error states giải thích khi AI gặp lỗi và đưa ra lối khôi phục rõ ràng.
updatedAt: 2026-12-24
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

- ✓ Nói rõ cái gì thất bại và người dùng làm được gì: thử lại, chờ, hoặc đổi yêu cầu. ![Nên: Nói rõ cái gì thất bại và người dùng làm được gì: thử lại, chờ, hoặc đổi yêu cầu.](images/error-states/do-noi-ro-cai-gi-that-bai.png)
- ✓ Thông báo riêng cho giới hạn yêu cầu, hết thời gian, bị chặn vì chính sách và lỗi mạng. ![Nên: Thông báo riêng cho giới hạn yêu cầu, hết thời gian, bị chặn vì chính sách và lỗi mạng.](images/error-states/do-thong-bao-rieng-cho-gioi-han.png)
- ✓ Giữ nguyên prompt và phần kết quả đã có. ![Nên: Giữ nguyên prompt và phần kết quả đã có.](images/error-states/do-giu-nguyen-prompt-va-phan-ket.png)
- ✗ Dùng một câu "Something went wrong" chung cho mọi trường hợp. ![Không nên: Dùng một câu "Something went wrong" chung cho mọi trường hợp.](images/error-states/dont-dung-mot-cau-something-went-wrong.png)
- ✗ Hiện mã lỗi thô của nhà cung cấp. ![Không nên: Hiện mã lỗi thô của nhà cung cấp.](images/error-states/dont-hien-ma-loi-tho-cua-nha.png)
- ✗ Đổ lỗi cho người dùng khi bị chặn vì chính sách. ![Không nên: Đổ lỗi cho người dùng khi bị chặn vì chính sách.](images/error-states/dont-do-loi-cho-nguoi-dung-khi.png)

### Recovery

- ✓ Có Retry với cùng prompt. ![Nên: Có Retry với cùng prompt.](images/error-states/do-co-retry-voi-cung-prompt.png)
- ✓ Với giới hạn yêu cầu, cho biết khi nào thử lại được. ![Nên: Với giới hạn yêu cầu, cho biết khi nào thử lại được.](images/error-states/do-voi-gioi-han-yeu-cau-cho.png)
- ✓ Có hướng khác, như model khác hoặc yêu cầu ngắn hơn. ![Nên: Có hướng khác, như model khác hoặc yêu cầu ngắn hơn.](images/error-states/do-co-huong-khac-nhu-model-khac.png)
- ✗ Tự thử lại không ngừng. ![Không nên: Tự thử lại không ngừng.](images/error-states/dont-tu-thu-lai-khong-ngung.png)
- ✗ Bỏ prompt sau khi thất bại. ![Không nên: Bỏ prompt sau khi thất bại.](images/error-states/dont-bo-prompt-sau-khi-that-bai.png)

### Accessibility

- ✓ Thông báo lỗi bằng `role="alert"`. ![Nên: Thông báo lỗi bằng role="alert".](images/error-states/do-thong-bao-loi-bang-role-alert.png)
- ✓ Chỉ chuyển focus tới Retry khi lỗi chặn người dùng. ![Nên: Chỉ chuyển focus tới Retry khi lỗi chặn người dùng.](images/error-states/do-chi-chuyen-focus-toi-retry-khi.png)
- ✗ Chỉ dùng màu để thể hiện trạng thái lỗi. ![Không nên: Chỉ dùng màu để thể hiện trạng thái lỗi.](images/error-states/dont-chi-dung-mau-de-the-hien.png)

### Visual design

- ✓ Hiện lỗi ngay tại chỗ câu trả lời lẽ ra xuất hiện. ![Nên: Hiện lỗi ngay tại chỗ câu trả lời lẽ ra xuất hiện.](images/error-states/do-hien-loi-ngay-tai-cho-cau.png)
- ✓ Dùng style lỗi chuẩn kèm icon. ![Nên: Dùng style lỗi chuẩn kèm icon.](images/error-states/do-dung-style-loi-chuan-kem-icon.png)
- ✗ Giấu lỗi bên dưới câu trả lời dài. ![Không nên: Giấu lỗi bên dưới câu trả lời dài.](images/error-states/dont-giau-loi-ben-duoi-cau-tra.png)
- ✗ Dùng hình ảnh báo động cho vấn đề nhỏ. ![Không nên: Dùng hình ảnh báo động cho vấn đề nhỏ.](images/error-states/dont-dung-hinh-anh-bao-dong-cho.png)

## Pattern liên quan

- [AI loading states](oxu-ai-loading-states.md)
- [AI chat interface](oxu-ai-chat-interface.md)
- [Notification](oxu-feedback-notification.md)
