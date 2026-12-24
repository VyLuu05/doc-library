---
title: Response feedback
category: AI Intelligence
description: Response feedback ghi nhận tín hiệu chất lượng câu trả lời AI với ít công sức nhất từ người dùng.
updatedAt: 2026-12-24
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

- ✓ Có thumbs up / down trên mỗi câu trả lời. ![Nên: Có thumbs up / down trên mỗi câu trả lời.](images/response-feedback/do-co-thumbs-up-down-tren-moi.png)
- ✓ Sau thumbs down, hỏi lý do bằng các lựa chọn nhanh, bình luận là tuỳ chọn. ![Nên: Sau thumbs down, hỏi lý do bằng các lựa chọn nhanh, bình luận là tuỳ chọn.](images/response-feedback/do-sau-thumbs-down-hoi-ly-do.png)
- ✓ Cảm ơn người dùng và cho biết phản hồi được dùng thế nào. ![Nên: Cảm ơn người dùng và cho biết phản hồi được dùng thế nào.](images/response-feedback/do-cam-on-nguoi-dung-va-cho.png)
- ✗ Bắt buộc bình luận mới gửi được phản hồi. ![Không nên: Bắt buộc bình luận mới gửi được phản hồi.](images/response-feedback/dont-bat-buoc-binh-luan-moi-gui.png)
- ✗ Hỏi phản hồi cho mọi câu trả lời bằng pop-up. ![Không nên: Hỏi phản hồi cho mọi câu trả lời bằng pop-up.](images/response-feedback/dont-hoi-phan-hoi-cho-moi-cau.png)

### Accessibility

- ✓ Nhãn nút rõ ràng ("Good response", "Bad response"). ![Nên: Nhãn nút rõ ràng ("Good response", "Bad response").](images/response-feedback/do-nhan-nut-ro-rang-good-response.png)
- ✓ Thông báo trạng thái đã chọn. ![Nên: Thông báo trạng thái đã chọn.](images/response-feedback/do-thong-bao-trang-thai-da-chon.png)
- ✗ Chỉ dùng màu icon để thể hiện đã chọn. ![Không nên: Chỉ dùng màu icon để thể hiện đã chọn.](images/response-feedback/dont-chi-dung-mau-icon-de-the.png)

### Visual design

- ✓ Control phản hồi nhỏ và thứ yếu. ![Nên: Control phản hồi nhỏ và thứ yếu.](images/response-feedback/do-control-phan-hoi-nho-va-thu.png)
- ✓ Trạng thái đã chọn rõ ràng sau khi bình chọn. ![Nên: Trạng thái đã chọn rõ ràng sau khi bình chọn.](images/response-feedback/do-trang-thai-da-chon-ro-rang.png)
- ✗ Để control phản hồi tranh giành với câu trả lời. ![Không nên: Để control phản hồi tranh giành với câu trả lời.](images/response-feedback/dont-de-control-phan-hoi-tranh-gianh.png)

### Layout & positioning

- ✓ Đặt control dưới mỗi câu trả lời, cạnh Copy và Regenerate. ![Nên: Đặt control dưới mỗi câu trả lời, cạnh Copy và Regenerate.](images/response-feedback/do-dat-control-duoi-moi-cau-tra.png)
- ✓ Hiện form lý do ngay tại chỗ hoặc trong popover nhỏ. ![Nên: Hiện form lý do ngay tại chỗ hoặc trong popover nhỏ.](images/response-feedback/do-hien-form-ly-do-ngay-tai.png)
- ✗ Mở modal toàn phần cho phản hồi đơn giản. ![Không nên: Mở modal toàn phần cho phản hồi đơn giản.](images/response-feedback/dont-mo-modal-toan-phan-cho-phan.png)

## Pattern liên quan

- [AI chat interface](oxu-ai-chat-interface.md)
- [Streaming response](oxu-ai-streaming-response.md)
- [Popover](oxu-content-popover.md)
