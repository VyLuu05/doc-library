---
title: Poll
category: Engagement
description: Poll thu thập nhanh ý kiến và phản hồi, hiện kết quả ngay sau khi người dùng trả lời.
updatedAt: 2026-12-29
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

- ✓ Dùng 2–6 lựa chọn để poll tập trung. ![Nên: Dùng 2–6 lựa chọn để poll tập trung.](images/poll/do-dung-2-6-lua-chon-de.png)
- ✓ Thêm lựa chọn “Not applicable” hoặc “Not sure” để giảm câu trả lời không chính xác. ![Nên: Thêm lựa chọn “Not applicable” hoặc “Not sure” để giảm câu trả lời không chính xác.](images/poll/do-them-lua-chon-not-applicable-hoac.png)

### Câu hỏi

- ✓ Giữ câu hỏi và câu trả lời ngắn gọn. ![Nên: Giữ câu hỏi và câu trả lời ngắn gọn.](images/poll/do-giu-cau-hoi-va-cau-tra.png)
- ✓ Viết câu hỏi trung lập, không dẫn dắt người dùng. ![Nên: Viết câu hỏi trung lập, không dẫn dắt người dùng.](images/poll/do-viet-cau-hoi-trung-lap-khong.png)
- ✗ Đăng poll không có tiêu đề hoặc câu hỏi. ![Không nên: Đăng poll không có tiêu đề hoặc câu hỏi.](images/poll/dont-dang-poll-khong-co-tieu-de.png)
- ✗ Dùng câu chữ mơ hồ hoặc khó hiểu. ![Không nên: Dùng câu chữ mơ hồ hoặc khó hiểu.](images/poll/dont-dung-cau-chu-mo-ho-hoac.png)

### Accessibility

- ✓ Nhóm các lựa chọn trong `fieldset` với câu hỏi làm `legend`. ![Nên: Nhóm các lựa chọn trong fieldset với câu hỏi làm legend.](images/poll/do-nhom-cac-lua-chon-trong-fieldset.png)
- ✓ Thông báo kết quả sau khi chọn câu trả lời. ![Nên: Thông báo kết quả sau khi chọn câu trả lời.](images/poll/do-thong-bao-ket-qua-sau-khi.png)
- ✓ Dùng được hoàn toàn bằng bàn phím (Tab để tới, Enter hoặc Space để kích hoạt) với focus ring nhìn thấy được. ![Nên: Dùng được hoàn toàn bằng bàn phím (Tab để tới, Enter hoặc Space để kích hoạt) với focus ring nhìn thấy được.](images/poll/do-dung-duoc-hoan-toan-bang-ban.png)

## Pattern liên quan

- [Survey](oxu-comp-survey.md)
- [Radio Button](oxu-comp-radio-button.md)
- [Response feedback](oxu-ai-response-feedback.md)
