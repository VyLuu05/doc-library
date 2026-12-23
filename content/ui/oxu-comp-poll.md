---
title: Poll
category: Engagement
description: Poll thu thập nhanh ý kiến và phản hồi, hiện kết quả ngay sau khi người dùng trả lời.
updatedAt: 2026-12-23
tags: [OXU, UI Components, Engagement]
status: published
order: 180
series: Engagement
---

## Tổng quan

Poll thu thập nhanh ý kiến và phản hồi từ người dùng. Kết quả hiện ngay sau khi người dùng trả lời và cập nhật tức thì khi người dùng chọn hoặc đổi câu trả lời. Chọn lại cùng câu trả lời sẽ bỏ chọn và đưa poll về trạng thái mặc định. Thông báo kết quả là tuỳ chọn.

## Biến thể

Component này chỉ có một biến thể mặc định.

## Trạng thái

| Trạng thái | Mô tả |
| --- | --- |
| Default | Chưa chọn câu trả lời. |
| Answered | Câu trả lời đã chọn được làm nổi và kết quả được hiện. |
| Hover / Focused | Các lựa chọn hiện style hover và focus ring nhìn thấy được. |

## Best practices

### Lựa chọn

- ✓ Dùng 2–6 lựa chọn để poll tập trung.
- ✓ Thêm lựa chọn “Not applicable” hoặc “Not sure” để giảm câu trả lời không chính xác.

### Câu hỏi

- ✓ Giữ câu hỏi và câu trả lời ngắn gọn.
- ✓ Viết câu hỏi trung lập, không dẫn dắt người dùng.
- ✗ Đăng poll không có tiêu đề hoặc câu hỏi.
- ✗ Dùng câu chữ mơ hồ hoặc khó hiểu.

### Accessibility

- ✓ Nhóm các lựa chọn trong `fieldset` với câu hỏi làm `legend`.
- ✓ Thông báo kết quả sau khi chọn câu trả lời.
- ✓ Dùng được hoàn toàn bằng bàn phím (Tab để tới, Enter hoặc Space để kích hoạt) với focus ring nhìn thấy được.

## Pattern liên quan

- [Survey](oxu-comp-survey.md)
- [Radio Button](oxu-comp-radio-button.md)
- [Response feedback](oxu-ai-response-feedback.md)
