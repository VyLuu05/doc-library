---
title: Survey
category: Engagement
description: Survey là form thu thập phản hồi và insight từ người dùng bằng các câu hỏi có cấu trúc.
updatedAt: 2026-12-30
tags: [OXU, UI Components, Engagement]
status: published
order: 181
series: Engagement
---

## Tổng quan

Survey là form được thiết kế để thu thập phản hồi và insight từ người dùng. Survey thu thập phản hồi, ý kiến và sở thích của người dùng bằng các câu hỏi có cấu trúc, giúp đội ngũ xác định nhu cầu, đo mức hài lòng và biến insight thành quyết định tốt hơn.

## Biến thể

Component này chỉ có một biến thể mặc định.

## Trạng thái

| Trạng thái | Mô tả |
| --- | --- |
| Default | Các câu hỏi chưa được trả lời. |
| Error | Câu hỏi bắt buộc chưa được trả lời. |
| Submitted | Cảm ơn người dùng và xác nhận phản hồi đã được gửi. |

## Best practices

### Vị trí

- ✓ Dùng survey khi cần phản hồi trực tiếp từ người dùng. ![Nên: Dùng survey khi cần phản hồi trực tiếp từ người dùng.](images/survey/do-dung-survey-khi-can-phan-hoi.png)
- ✓ Đặt survey ở cuối một việc, cho đánh giá và cho việc đánh giá trải nghiệm. ![Nên: Đặt survey ở cuối một việc, cho đánh giá và cho việc đánh giá trải nghiệm.](images/survey/do-dat-survey-o-cuoi-mot-viec.png)

### Nội dung

- ✓ Giữ câu hỏi ngắn gọn để giảm mệt mỏi cho người dùng. ![Nên: Giữ câu hỏi ngắn gọn để giảm mệt mỏi cho người dùng.](images/survey/do-giu-cau-hoi-ngan-gon-de.png)
- ✓ Dùng cách diễn đạt trung lập để nhận câu trả lời trung thực. ![Nên: Dùng cách diễn đạt trung lập để nhận câu trả lời trung thực.](images/survey/do-dung-cach-dien-dat-trung-lap.png)

### Thiết kế

- ✓ Giữ khoảng cách rõ ràng giữa các câu hỏi và lựa chọn để dễ đọc và tránh chạm nhầm. ![Nên: Giữ khoảng cách rõ ràng giữa các câu hỏi và lựa chọn để dễ đọc và tránh chạm nhầm.](images/survey/do-giu-khoang-cach-ro-rang-giua.png)

### Accessibility

- ✓ Nhóm các lựa chọn của mỗi câu hỏi trong `fieldset` có `legend`. ![Nên: Nhóm các lựa chọn của mỗi câu hỏi trong fieldset có legend.](images/survey/do-nhom-cac-lua-chon-cua-moi.png)
- ✓ Đánh dấu câu hỏi bắt buộc bằng chữ. ![Nên: Đánh dấu câu hỏi bắt buộc bằng chữ.](images/survey/do-danh-dau-cau-hoi-bat-buoc.png)
- ✓ Liên kết thông báo lỗi với câu hỏi tương ứng. ![Nên: Liên kết thông báo lỗi với câu hỏi tương ứng.](images/survey/do-lien-ket-thong-bao-loi-voi.png)

## Pattern liên quan

- [Poll](oxu-comp-poll.md)
- [Form](oxu-comp-form.md)
- [Multi-step wizard](oxu-workflow-multi-step-wizard.md)
