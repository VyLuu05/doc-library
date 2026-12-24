---
title: Token counter
category: AI Intelligence
description: Token counter cho thấy độ dài prompt, ngân sách câu trả lời và rủi ro chi phí hoặc bị cắt trước khi chạm giới hạn.
updatedAt: 2026-12-24
tags: [OXU, AI Intelligence, User flow]
status: published
order: 99
series: AI Intelligence
---

## Tổng quan

Token counter cho thấy **độ dài prompt, ngân sách câu trả lời**, và **rủi ro chi phí hoặc bị cắt** trước khi người dùng chạm giới hạn. Dùng khi soạn prompt, nơi người dùng cần trạng thái, quy tắc và lối thoát rõ ràng.

## Khi nào dùng

### Nên dùng khi

- ✓ Soạn prompt có giới hạn cứng.
- ✓ Công cụ AI nhạy cảm về chi phí.
- ✓ Gỡ lỗi khi bị cắt hoặc tràn context.

### Không nên dùng khi

- ✗ Người dùng không chạm giới hạn khi dùng bình thường.
- ✗ Flow cho người dùng phổ thông, nơi số token gây khó hiểu: hiện chỉ báo độ dài đơn giản thay thế.

## Best practices

### Content

- ✓ Hiện mức dùng bằng cách dễ hiểu, như "1,200 / 8,000 tokens". ![Nên: Hiện mức dùng bằng cách dễ hiểu, như "1,200 / 8,000 tokens".](images/token-counter/do-hien-muc-dung-bang-cach-de.png)
- ✓ Giải thích chuyện gì xảy ra khi chạm giới hạn: bị cắt, chặn gửi, hay tốn thêm chi phí. ![Nên: Giải thích chuyện gì xảy ra khi chạm giới hạn: bị cắt, chặn gửi, hay tốn thêm chi phí.](images/token-counter/do-giai-thich-chuyen-gi-xay-ra.png)
- ✓ Hiện chi phí ước tính khi liên quan. ![Nên: Hiện chi phí ước tính khi liên quan.](images/token-counter/do-hien-chi-phi-uoc-tinh-khi.png)
- ✗ Hiện số thô không có ngữ cảnh. ![Không nên: Hiện số thô không có ngữ cảnh.](images/token-counter/dont-hien-so-tho-khong-co-ngu.png)
- ✗ Chặn gửi mà không giải thích vì sao. ![Không nên: Chặn gửi mà không giải thích vì sao.](images/token-counter/dont-chan-gui-ma-khong-giai-thich.png)

### Thresholds

- ✓ Style trung tính dưới 80%, màu chữ chính từ 80–100%, lỗi khi vượt giới hạn. ![Nên: Style trung tính dưới 80%, màu chữ chính từ 80–100%, lỗi khi vượt giới hạn.](images/token-counter/do-style-trung-tinh-duoi-80-mau.png)
- ✓ Cảnh báo trước khi người dùng chạm giới hạn. ![Nên: Cảnh báo trước khi người dùng chạm giới hạn.](images/token-counter/do-canh-bao-truoc-khi-nguoi-dung.png)
- ✗ Dùng màu đỏ trước khi vượt giới hạn. ![Không nên: Dùng màu đỏ trước khi vượt giới hạn.](images/token-counter/dont-dung-mau-do-truoc-khi-vuot.png)
- ✗ Đổi màu mà không đổi cả chữ. ![Không nên: Đổi màu mà không đổi cả chữ.](images/token-counter/dont-doi-mau-ma-khong-doi-ca.png)

### Accessibility

- ✓ Gắn bộ đếm với ô nhập bằng `aria-describedby`. ![Nên: Gắn bộ đếm với ô nhập bằng aria-describedby.](images/token-counter/do-gan-bo-dem-voi-o-nhap.png)
- ✓ Chỉ thông báo số lượng khi gần hoặc vượt giới hạn (`aria-live="polite"`). ![Nên: Chỉ thông báo số lượng khi gần hoặc vượt giới hạn (aria-live="polite").](images/token-counter/do-chi-thong-bao-so-luong-khi.png)
- ✗ Thông báo sau mỗi lần gõ phím. ![Không nên: Thông báo sau mỗi lần gõ phím.](images/token-counter/dont-thong-bao-sau-moi-lan-go.png)
- ✗ Chỉ dựa vào màu. ![Không nên: Chỉ dựa vào màu.](images/token-counter/dont-chi-dua-vao-mau.png)

### Layout & positioning

- ✓ Đặt bộ đếm ở góc dưới bên phải ô nhập prompt. ![Nên: Đặt bộ đếm ở góc dưới bên phải ô nhập prompt.](images/token-counter/do-dat-bo-dem-o-goc-duoi.png)
- ✓ Hiện chi tiết (prompt, file, lịch sử) trong popover. ![Nên: Hiện chi tiết (prompt, file, lịch sử) trong popover.](images/token-counter/do-hien-chi-tiet-prompt-file-lich.png)
- ✗ Ẩn bộ đếm cho tới khi chạm giới hạn. ![Không nên: Ẩn bộ đếm cho tới khi chạm giới hạn.](images/token-counter/dont-an-bo-dem-cho-toi-khi.png)

## Pattern liên quan

- [Context window](oxu-ai-context-window.md)
- [Prompt input](oxu-ai-prompt-input.md)
- [Model selector](oxu-ai-model-selector.md)
