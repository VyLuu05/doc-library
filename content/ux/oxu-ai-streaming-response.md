---
title: Streaming response
category: AI Intelligence
description: Streaming response hiện kết quả AI ngay khi đang được tạo, để người dùng đọc và hành động sớm hơn.
updatedAt: 2026-12-24
tags: [OXU, AI Intelligence, User flow]
status: published
order: 98
series: AI Intelligence
---

## Tổng quan

Streaming response hiện **kết quả AI ngay khi đang được tạo**, để người dùng **đọc và hành động sớm hơn**. Dùng cho câu trả lời của chat và trợ lý, nơi cần trạng thái, quy tắc và lối thoát rõ ràng.

## Khi nào dùng

### Nên dùng khi

- ✓ Câu trả lời chat có tiến độ nhìn thấy được.
- ✓ Kết quả có cấu trúc được dựng dần.
- ✓ Câu trả lời dài mà người dùng cần đọc sớm.

### Không nên dùng khi

- ✗ Câu trả lời rất ngắn, tới gần như ngay lập tức.
- ✗ Dữ liệu có cấu trúc phải đầy đủ mới dùng được (ví dụ JSON cho một hành động).

## Best practices

### Content

- ✓ Hiển thị Markdown dần dần (tiêu đề, danh sách, code). ![Nên: Hiển thị Markdown dần dần (tiêu đề, danh sách, code).](images/streaming-response/do-hien-thi-markdown-dan-dan-tieu.png)
- ✓ Có Stop generating bất cứ lúc nào. ![Nên: Có Stop generating bất cứ lúc nào.](images/streaming-response/do-co-stop-generating-bat-cu-luc.png)
- ✓ Giữ phần kết quả đã có nếu stream bị dừng hoặc lỗi. ![Nên: Giữ phần kết quả đã có nếu stream bị dừng hoặc lỗi.](images/streaming-response/do-giu-phan-ket-qua-da-co.png)
- ✗ Giấu câu trả lời cho tới khi xong hẳn. ![Không nên: Giấu câu trả lời cho tới khi xong hẳn.](images/streaming-response/dont-giau-cau-tra-loi-cho-toi.png)
- ✗ Bỏ phần kết quả đã có khi lỗi. ![Không nên: Bỏ phần kết quả đã có khi lỗi.](images/streaming-response/dont-bo-phan-ket-qua-da-co.png)

### Behavior

- ✓ Chỉ tự cuộn khi người dùng đang ở cuối. ![Nên: Chỉ tự cuộn khi người dùng đang ở cuối.](images/streaming-response/do-chi-tu-cuon-khi-nguoi-dung.png)
- ✓ Hiện nút Jump to latest khi người dùng cuộn lên. ![Nên: Hiện nút Jump to latest khi người dùng cuộn lên.](images/streaming-response/do-hien-nut-jump-to-latest-khi.png)
- ✓ Bật Copy và các hành động khi stream xong. ![Nên: Bật Copy và các hành động khi stream xong.](images/streaming-response/do-bat-copy-va-cac-hanh-dong.png)
- ✗ Ép cuộn khi người dùng đang đọc phần phía trên. ![Không nên: Ép cuộn khi người dùng đang đọc phần phía trên.](images/streaming-response/dont-ep-cuon-khi-nguoi-dung-dang.png)
- ✗ Để layout nhảy khi token tới. ![Không nên: Để layout nhảy khi token tới.](images/streaming-response/dont-de-layout-nhay-khi-token-toi.png)

### Accessibility

- ✓ Thông báo khi bắt đầu và khi xong, không đọc từng token. ![Nên: Thông báo khi bắt đầu và khi xong, không đọc từng token.](images/streaming-response/do-thong-bao-khi-bat-dau-va.png)
- ✓ Tôn trọng reduced motion cho con trỏ hoặc hiệu ứng gõ chữ. ![Nên: Tôn trọng reduced motion cho con trỏ hoặc hiệu ứng gõ chữ.](images/streaming-response/do-ton-trong-reduced-motion-cho-con.png)
- ✗ Dùng live region đọc từng token. ![Không nên: Dùng live region đọc từng token.](images/streaming-response/dont-dung-live-region-doc-tung-token.png)

### Visual design

- ✓ Con trỏ hoặc chỉ báo nhẹ trong lúc stream. ![Nên: Con trỏ hoặc chỉ báo nhẹ trong lúc stream.](images/streaming-response/do-con-tro-hoac-chi-bao-nhe.png)
- ✓ Code block dễ đọc ngay khi đang được dựng. ![Nên: Code block dễ đọc ngay khi đang được dựng.](images/streaming-response/do-code-block-de-doc-ngay-khi.png)
- ✗ Animation quá nhiều cho token. ![Không nên: Animation quá nhiều cho token.](images/streaming-response/dont-animation-qua-nhieu-cho-token.png)

## Pattern liên quan

- [AI loading states](oxu-ai-loading-states.md)
- [AI chat interface](oxu-ai-chat-interface.md)
- [AI error states](oxu-ai-error-states.md)
