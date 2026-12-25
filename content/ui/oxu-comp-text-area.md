---
title: Text Area
category: Form controls
description: Text Area cho chữ nhiều dòng, kèm quy tắc đếm ký tự, bộ đếm, giới hạn mềm và màu bộ đếm theo ngưỡng.
updatedAt: 2026-12-25
tags: [OXU, UI Components, Form controls]
status: published
order: 116
series: Form controls
---

## Tổng quan

Text area giống text input nhưng được thiết kế cho **chữ nhiều dòng**. Người dùng có thể đổi kích thước text area bằng tay cầm ở góc dưới bên phải. Text area không hỗ trợ icon.

## Biến thể

Component này chỉ có một biến thể mặc định.

## Trạng thái

| Trạng thái | Mô tả |
| --- | --- |
| Default | Trường trống, sẵn sàng nhập. |
| Hover | Con trỏ đang ở trên trường. |
| Focused | Trường đang hoạt động và có focus ring nhìn thấy được. |
| Filled | Trường đã có giá trị. |
| Error | Giá trị không hợp lệ hoặc vượt giới hạn ký tự. Thông báo lỗi giải thích cách sửa. |
| Disabled | Trường không khả dụng, không sửa được. |
| Read-only | Người dùng đọc, chọn và sao chép được nhưng không sửa được. Giữ nền bình thường (không làm mờ như Disabled); trường vẫn focus được và được trình đọc màn hình đọc. |

## Cách dùng

| Thành phần | Cách dùng |
| --- | --- |
| Label | Cho người dùng biết cần nhập thông tin gì. |
| Input area | Vùng người dùng gõ chữ. |
| Helper text (tuỳ chọn) | Thông tin hoặc yêu cầu bổ sung (ví dụ “Maximum 500 characters”). |

### Giới hạn ký tự

| Chủ đề | Quy tắc |
| --- | --- |
| Cách đếm | Đếm mọi ký tự người dùng thấy, gồm cả khoảng trắng và xuống dòng (mỗi lần xuống dòng = 1). Emoji và ký tự ghép tính là 1. Frontend và backend phải đếm giống nhau. |
| Bộ đếm | Đặt ở góc dưới bên phải, cùng dòng với helper text. Hiện “120/500”, và đổi sang “12 characters left” khi gần giới hạn. Cập nhật khi người dùng gõ. |
| Giới hạn nhập | Dùng giới hạn mềm: cho phép gõ tiếp quá giới hạn, hiện trạng thái lỗi và chặn submit cho tới khi chữ nằm trong giới hạn. Không âm thầm cắt chữ. |
| Dán chữ | Nếu chữ dán vào vượt giới hạn, giữ nguyên toàn bộ, hiện trạng thái lỗi và nói cần xoá bao nhiêu (ví dụ “15 characters over the limit”). Nếu bắt buộc giới hạn cứng, cắt phần thừa và hiện thông báo rõ rằng chữ đã bị cắt. |

### Màu bộ đếm

| Mức | Style |
| --- | --- |
| Dưới 90% giới hạn | Bộ đếm dùng màu xám trung tính của helper text. |
| 90–100% | Không dùng đỏ hay cam. Đổi bộ đếm sang màu chữ chính (tương phản mạnh hơn) và hiện “X characters left”, để người dùng nhận biết mà không thấy bị báo động. |
| Vượt giới hạn | Đổi sang style lỗi: chữ đỏ kèm icon, viền trường đỏ và thông báo lỗi. Không bao giờ chỉ dựa vào màu. |

Mọi màu của bộ đếm phải đạt tương phản 4.5:1.

## Best practices

### Khi nào dùng

- ✓ Dùng text area cho nội dung nhiều dòng, như bình luận hoặc mô tả. ![Nên: Dùng text area cho nội dung nhiều dòng, như bình luận hoặc mô tả.](images/text-area/do-dung-text-area-cho-noi-dung.png)
- ✗ Dùng text area cho nội dung một dòng; hãy dùng text input. ![Không nên: Dùng text area cho nội dung một dòng; hãy dùng text input.](images/text-area/dont-dung-text-area-cho-noi-dung.png)
- ✗ Dùng text area cho số, ngày, mật khẩu hoặc email; hãy dùng text input. ![Không nên: Dùng text area cho số, ngày, mật khẩu hoặc email; hãy dùng text input.](images/text-area/dont-dung-text-area-cho-so-ngay.png)

### Accessibility

- ✓ Liên kết nhãn, helper text và thông báo lỗi với trường. ![Nên: Liên kết nhãn, helper text và thông báo lỗi với trường.](images/text-area/do-lien-ket-nhan-helper-text-va.png)
- ✓ Nếu có giới hạn ký tự, liên kết bộ đếm với trường và chỉ thông báo số còn lại khi gần giới hạn và khi vượt (`aria-live="polite"`), không thông báo sau mỗi lần gõ phím. ![Nên: Nếu có giới hạn ký tự, liên kết bộ đếm với trường và chỉ thông báo số còn lại khi gần giới hạn và khi vượt (aria-live="polite"), không thông báo sau mỗi lần gõ phím.](images/text-area/do-neu-co-gioi-han-ky-tu.png)

## Pattern liên quan

- [Text input](oxu-comp-text-input.md)
- [Token counter](oxu-ai-token-counter.md)
- [Form](oxu-comp-form.md)
