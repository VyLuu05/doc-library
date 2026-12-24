---
title: Model selector
category: AI Intelligence
description: Model selector giúp chọn đúng model hoặc mức năng lực mà không cần biết thuật ngữ của nhà cung cấp.
updatedAt: 2026-12-24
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

- ✓ Đặt tên model theo năng lực (Fast, Balanced, Advanced), kèm mô tả ngắn. ![Nên: Đặt tên model theo năng lực (Fast, Balanced, Advanced), kèm mô tả ngắn.](images/model-selector/do-dat-ten-model-theo-nang-luc.png)
- ✓ Cho thấy đánh đổi: tốc độ, chất lượng, chi phí, giới hạn. ![Nên: Cho thấy đánh đổi: tốc độ, chất lượng, chi phí, giới hạn.](images/model-selector/do-cho-thay-danh-doi-toc-do.png)
- ✓ Đánh dấu model mặc định / khuyến nghị. ![Nên: Đánh dấu model mặc định / khuyến nghị.](images/model-selector/do-danh-dau-model-mac-dinh-khuyen.png)
- ✗ Chỉ dùng thuật ngữ nhà cung cấp hoặc mã phiên bản làm tên. ![Không nên: Chỉ dùng thuật ngữ nhà cung cấp hoặc mã phiên bản làm tên.](images/model-selector/dont-chi-dung-thuat-ngu-nha-cung.png)
- ✗ Đổi model mà không báo người dùng. ![Không nên: Đổi model mà không báo người dùng.](images/model-selector/dont-doi-model-ma-khong-bao-nguoi.png)

### Behavior

- ✓ Nhớ lựa chọn gần nhất của người dùng. ![Nên: Nhớ lựa chọn gần nhất của người dùng.](images/model-selector/do-nho-lua-chon-gan-nhat-cua.png)
- ✓ Cho biết tính năng nào không có trên một model. ![Nên: Cho biết tính năng nào không có trên một model.](images/model-selector/do-cho-biet-tinh-nang-nao-khong.png)
- ✓ Model đang chọn luôn hiện trong cuộc hội thoại. ![Nên: Model đang chọn luôn hiện trong cuộc hội thoại.](images/model-selector/do-model-dang-chon-luon-hien-trong.png)
- ✗ Reset model khi người dùng bắt đầu tin nhắn mới. ![Không nên: Reset model khi người dùng bắt đầu tin nhắn mới.](images/model-selector/dont-reset-model-khi-nguoi-dung-bat.png)
- ✗ Ẩn model bị giới hạn mà không giải thích cách có quyền dùng. ![Không nên: Ẩn model bị giới hạn mà không giải thích cách có quyền dùng.](images/model-selector/dont-an-model-bi-gioi-han-ma.png)

### Accessibility

- ✓ Dùng pattern listbox / menu chuẩn, hỗ trợ bàn phím. ![Nên: Dùng pattern listbox / menu chuẩn, hỗ trợ bàn phím.](images/model-selector/do-dung-pattern-listbox-menu-chuan-ho.png)
- ✓ Thông báo model đã chọn. ![Nên: Thông báo model đã chọn.](images/model-selector/do-thong-bao-model-da-chon.png)
- ✗ Chỉ dùng icon để thể hiện mức model. ![Không nên: Chỉ dùng icon để thể hiện mức model.](images/model-selector/dont-chi-dung-icon-de-the-hien.png)

### Layout & positioning

- ✓ Đặt bộ chọn gần ô nhập prompt hoặc trên header của chat. ![Nên: Đặt bộ chọn gần ô nhập prompt hoặc trên header của chat.](images/model-selector/do-dat-bo-chon-gan-o-nhap.png)
- ✓ Dùng bottom sheet trên mobile. ![Nên: Dùng bottom sheet trên mobile.](images/model-selector/do-dung-bottom-sheet-tren-mobile.png)
- ✗ Giấu bộ chọn trong settings khi người dùng hay đổi. ![Không nên: Giấu bộ chọn trong settings khi người dùng hay đổi.](images/model-selector/dont-giau-bo-chon-trong-settings-khi.png)

## Pattern liên quan

- [Prompt input](oxu-ai-prompt-input.md)
- [AI chat interface](oxu-ai-chat-interface.md)
- [Bottom sheet](oxu-content-bottom-sheet.md)
