---
title: Multi-step wizard
category: Workflows
description: Multi-step wizard chia một việc dài hoặc phức tạp thành các bước rõ ràng, có thứ tự.
updatedAt: 2026-12-23
tags: [OXU, Workflows, User flow]
status: published
order: 72
series: Workflows
---

## Tổng quan

Multi-step wizard chia một việc **dài hoặc phức tạp** thành các bước rõ ràng, có thứ tự. Dùng cho thiết lập, cấu hình hoặc form dài.

## Khi nào dùng

### Nên dùng khi

- ✓ Việc có 3–7 bước hợp lý.
- ✓ Các bước phụ thuộc vào câu trả lời ở bước trước.

### Không nên dùng khi

- ✗ Form ngắn, vừa một trang.
- ✗ Người dùng cần nhìn thấy mọi thứ cùng lúc.

## Luồng các bước

| Bước | Điều gì xảy ra |
| --- | --- |
| 1. Bắt đầu | Cho biết có bao nhiêu bước và người dùng cần chuẩn bị gì. |
| 2. Đi qua các bước | Mỗi bước có tiêu đề rõ, các trường nhập, và Back / Continue. |
| 3. Kiểm tra từng bước | Kiểm tra khi bấm Continue. Có lỗi thì giữ người dùng ở bước đó. |
| 4. Xem lại | Hiện bản tóm tắt, mỗi bước có link Edit. |
| 5. Gửi | Gửi và hiện trang thành công kèm các hành động tiếp theo. |

## Edge case

| Edge case | Cách xử lý |
| --- | --- |
| Người dùng quay lại | Giữ dữ liệu đã nhập ở mọi bước. |
| Người dùng rời đi giữa chừng | Lưu bản nháp và đề nghị tiếp tục. |
| Gửi thất bại | Giữ toàn bộ dữ liệu và hiện Retry. |
| Bước có điều kiện | Cập nhật tổng số bước khi câu trả lời thêm hoặc bớt bước. |

## Best practices

### Content

- ✓ Tiêu đề bước ngắn, rõ.
- ✓ Hiện "Step X of Y".
- ✗ Giấu tổng số bước.

### Accessibility

- ✓ Chuyển focus tới tiêu đề bước khi đổi bước.
- ✓ Thông báo lỗi và link tới trường bị lỗi.
- ✗ Chỉ dựa vào màu của thanh tiến độ.

### Layout & positioning

- ✓ Thanh tiến độ đặt phía trên nội dung.
- ✓ Back bên trái, Continue bên phải.
- ✗ Đổi vị trí nút giữa các bước.

## Pattern liên quan

- [Onboarding](oxu-workflow-onboarding.md)
- [Data import & export](oxu-workflow-data-import-export.md)
- [Checkout & approval](oxu-workflow-checkout-approval.md)
