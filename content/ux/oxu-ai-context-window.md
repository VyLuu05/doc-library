---
title: Context window
category: AI Intelligence
description: Context window cho thấy bộ nhớ còn lại bao nhiêu và hệ thống sẽ giữ, nén hay bỏ phần nào.
updatedAt: 2026-12-24
tags: [OXU, AI Intelligence, User flow]
status: published
order: 94
series: AI Intelligence
---

## Tổng quan

Context window cho thấy **bộ nhớ còn lại bao nhiêu** và hệ thống sẽ **giữ, nén hay bỏ** phần nào. Dùng cho các phiên làm việc AI dài, nơi người dùng cần trạng thái, quy tắc và lối thoát rõ ràng.

## Khi nào dùng

### Nên dùng khi

- ✓ Phiên làm việc AI kéo dài.
- ✓ Chat và copilot dùng nhiều file.
- ✓ Có nguy cơ prompt hoặc câu trả lời bị cắt.

### Không nên dùng khi

- ✗ Cuộc chat ngắn, không bao giờ chạm giới hạn.
- ✗ Người dùng không kiểm soát context (ví dụ bot FAQ đơn giản).

## Best practices

### Content

- ✓ Hiện đã dùng bao nhiêu context (ví dụ "64% used"). ![Nên: Hiện đã dùng bao nhiêu context (ví dụ "64% used").](images/context-window/do-hien-da-dung-bao-nhieu-context.png)
- ✓ Giải thích phần nào sẽ được giữ, tóm tắt hoặc bỏ khi chạm giới hạn. ![Nên: Giải thích phần nào sẽ được giữ, tóm tắt hoặc bỏ khi chạm giới hạn.](images/context-window/do-giai-thich-phan-nao-se-duoc.png)
- ✓ Có hành động: bắt đầu chat mới, gỡ file, hoặc tóm tắt. ![Nên: Có hành động: bắt đầu chat mới, gỡ file, hoặc tóm tắt.](images/context-window/do-co-hanh-dong-bat-dau-chat.png)
- ✗ Âm thầm bỏ tin nhắn hoặc file cũ. ![Không nên: Âm thầm bỏ tin nhắn hoặc file cũ.](images/context-window/dont-am-tham-bo-tin-nhan-hoac.png)
- ✗ Hiện số token thô mà không có tóm tắt bằng lời. ![Không nên: Hiện số token thô mà không có tóm tắt bằng lời.](images/context-window/dont-hien-so-token-tho-ma-khong.png)

### Thresholds

- ✓ Style trung tính dưới 75%, cảnh báo từ 75–90%, lỗi khi chạm giới hạn. ![Nên: Style trung tính dưới 75%, cảnh báo từ 75–90%, lỗi khi chạm giới hạn.](images/context-window/do-style-trung-tinh-duoi-75-canh.png)
- ✓ Cảnh báo trước khi bị cắt. ![Nên: Cảnh báo trước khi bị cắt.](images/context-window/do-canh-bao-truoc-khi-bi-cat.png)
- ✗ Cảnh báo quá sớm gây hoang mang. ![Không nên: Cảnh báo quá sớm gây hoang mang.](images/context-window/dont-canh-bao-qua-som-gay-hoang.png)
- ✗ Đợi tới khi chạm giới hạn mới cảnh báo. ![Không nên: Đợi tới khi chạm giới hạn mới cảnh báo.](images/context-window/dont-doi-toi-khi-cham-gioi-han.png)

### Accessibility

- ✓ Thanh đo có giá trị dạng chữ (`role="meter"`). ![Nên: Thanh đo có giá trị dạng chữ (role="meter").](images/context-window/do-thanh-do-co-gia-tri-dang.png)
- ✓ Chỉ thông báo khi vượt ngưỡng. ![Nên: Chỉ thông báo khi vượt ngưỡng.](images/context-window/do-chi-thong-bao-khi-vuot-nguong.png)
- ✗ Chỉ dùng màu để thể hiện mức. ![Không nên: Chỉ dùng màu để thể hiện mức.](images/context-window/dont-chi-dung-mau-de-the-hien.png)

### Layout & positioning

- ✓ Đặt chỉ báo gần ô nhập prompt. ![Nên: Đặt chỉ báo gần ô nhập prompt.](images/context-window/do-dat-chi-bao-gan-o-nhap.png)
- ✓ Bấm vào thì hiện chi tiết trong popover. ![Nên: Bấm vào thì hiện chi tiết trong popover.](images/context-window/do-bam-vao-thi-hien-chi-tiet.png)
- ✗ Để chỉ báo tranh giành với cuộc hội thoại. ![Không nên: Để chỉ báo tranh giành với cuộc hội thoại.](images/context-window/dont-de-chi-bao-tranh-gianh-voi.png)

## Pattern liên quan

- [Token counter](oxu-ai-token-counter.md)
- [Prompt input](oxu-ai-prompt-input.md)
- [AI chat interface](oxu-ai-chat-interface.md)
