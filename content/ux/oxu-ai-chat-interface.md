---
title: AI chat interface
category: AI Intelligence
description: AI chat interface giúp quản lý prompt, câu trả lời dạng stream, lịch sử và hành động tiếp theo trong một luồng làm việc.
updatedAt: 2026-12-24
tags: [OXU, AI Intelligence, User flow]
status: published
order: 90
series: AI Intelligence
---

## Tổng quan

AI chat interface giúp các nhóm B2B quản lý **prompt, câu trả lời dạng stream, lịch sử và hành động tiếp theo** trong một luồng làm việc. Dùng cho sidebar trợ lý và copilot, nơi người dùng cần trạng thái, quy tắc và lối thoát rõ ràng.

## Khi nào dùng

### Nên dùng khi

- ✓ Sidebar trợ lý và copilot.
- ✓ Trải nghiệm hỗ trợ và trợ giúp.
- ✓ Sản phẩm AI lấy hội thoại làm trung tâm.

### Không nên dùng khi

- ✗ Việc có form rõ ràng, cố định: dùng form thông thường.
- ✗ Hành động AI một lần: dùng AI suggestions ngay tại chỗ.
- ✗ Người dùng không kiểm chứng được kết quả mà độ chính xác lại quan trọng.

## Best practices

### Content

- ✓ Hiện các prompt gợi ý trong empty state. ![Nên: Hiện các prompt gợi ý trong empty state.](images/chat-interface/do-hien-cac-prompt-goi-y-trong.png)
- ✓ Gắn nhãn rõ cho câu trả lời của AI và hiện nguồn khi có dùng. ![Nên: Gắn nhãn rõ cho câu trả lời của AI và hiện nguồn khi có dùng.](images/chat-interface/do-gan-nhan-ro-cho-cau-tra.png)
- ✓ Có Copy, Regenerate và Feedback trên mỗi câu trả lời. ![Nên: Có Copy, Regenerate và Feedback trên mỗi câu trả lời.](images/chat-interface/do-co-copy-regenerate-va-feedback-tren.png)
- ✗ Trình bày kết quả AI như sự thật đã được kiểm chứng. ![Không nên: Trình bày kết quả AI như sự thật đã được kiểm chứng.](images/chat-interface/dont-trinh-bay-ket-qua-ai-nhu.png)
- ✗ Giấu model hoặc công cụ đã dùng. ![Không nên: Giấu model hoặc công cụ đã dùng.](images/chat-interface/dont-giau-model-hoac-cong-cu-da.png)
- ✗ Mất lịch sử hội thoại khi tải lại trang. ![Không nên: Mất lịch sử hội thoại khi tải lại trang.](images/chat-interface/dont-mat-lich-su-hoi-thoai-khi.png)

### Accessibility

- ✓ Thông báo câu trả lời mới một cách nhẹ nhàng, không đọc từng token. ![Nên: Thông báo câu trả lời mới một cách nhẹ nhàng, không đọc từng token.](images/chat-interface/do-thong-bao-cau-tra-loi-moi.png)
- ✓ Ô nhập prompt luôn tới được bằng bàn phím. ![Nên: Ô nhập prompt luôn tới được bằng bàn phím.](images/chat-interface/do-o-nhap-prompt-luon-toi-duoc.png)
- ✗ Giật focus trong lúc câu trả lời đang stream. ![Không nên: Giật focus trong lúc câu trả lời đang stream.](images/chat-interface/dont-giat-focus-trong-luc-cau-tra.png)
- ✗ Chỉ dùng màu để phân biệt tin nhắn người dùng và AI. ![Không nên: Chỉ dùng màu để phân biệt tin nhắn người dùng và AI.](images/chat-interface/dont-chi-dung-mau-de-phan-biet.png)

### Visual design

- ✓ Tách rõ tin nhắn người dùng và tin nhắn AI. ![Nên: Tách rõ tin nhắn người dùng và tin nhắn AI.](images/chat-interface/do-tach-ro-tin-nhan-nguoi-dung.png)
- ✓ Trạng thái đang nghĩ / đang stream rõ ràng. ![Nên: Trạng thái đang nghĩ / đang stream rõ ràng.](images/chat-interface/do-trang-thai-dang-nghi-dang-stream.png)
- ✗ Animation quá nhiều cho chữ hoặc avatar. ![Không nên: Animation quá nhiều cho chữ hoặc avatar.](images/chat-interface/dont-animation-qua-nhieu-cho-chu-hoac.png)
- ✗ Để các nút hành động tranh giành với câu trả lời. ![Không nên: Để các nút hành động tranh giành với câu trả lời.](images/chat-interface/dont-de-cac-nut-hanh-dong-tranh.png)

### Layout & positioning

- ✓ Ô nhập prompt cố định ở dưới cùng. ![Nên: Ô nhập prompt cố định ở dưới cùng.](images/chat-interface/do-o-nhap-prompt-co-dinh-o.png)
- ✓ Chỉ tự cuộn khi người dùng đang ở cuối. ![Nên: Chỉ tự cuộn khi người dùng đang ở cuối.](images/chat-interface/do-chi-tu-cuon-khi-nguoi-dung.png)
- ✓ Desktop hiện lịch sử hội thoại trong side panel. ![Nên: Desktop hiện lịch sử hội thoại trong side panel.](images/chat-interface/do-desktop-hien-lich-su-hoi-thoai.png)
- ✗ Để ô nhập xê dịch khi nội dung đang stream. ![Không nên: Để ô nhập xê dịch khi nội dung đang stream.](images/chat-interface/dont-de-o-nhap-xe-dich-khi.png)
- ✗ Ép layout sidebar của desktop lên mobile. ![Không nên: Ép layout sidebar của desktop lên mobile.](images/chat-interface/dont-ep-layout-sidebar-cua-desktop-len.png)

## Pattern liên quan

- [Prompt input](oxu-ai-prompt-input.md)
- [Streaming response](oxu-ai-streaming-response.md)
- [Response feedback](oxu-ai-response-feedback.md)
