---
title: Multi-step wizard
category: Workflows
description: Multi-step wizard chia một việc dài hoặc phức tạp thành các bước rõ ràng, có thứ tự.
updatedAt: 2026-12-24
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

- ✓ Tiêu đề bước ngắn, rõ. ![Nên: Tiêu đề bước ngắn, rõ.](images/multi-step-wizard/do-tieu-de-buoc-ngan-ro.png)
- ✓ Hiện "Step X of Y". ![Nên: Hiện "Step X of Y".](images/multi-step-wizard/do-hien-step-x-of-y.png)
- ✗ Giấu tổng số bước. ![Không nên: Giấu tổng số bước.](images/multi-step-wizard/dont-giau-tong-so-buoc.png)

### Accessibility

- ✓ Chuyển focus tới tiêu đề bước khi đổi bước. ![Nên: Chuyển focus tới tiêu đề bước khi đổi bước.](images/multi-step-wizard/do-chuyen-focus-toi-tieu-de-buoc.png)
- ✓ Thông báo lỗi và link tới trường bị lỗi. ![Nên: Thông báo lỗi và link tới trường bị lỗi.](images/multi-step-wizard/do-thong-bao-loi-va-link-toi.png)
- ✗ Chỉ dựa vào màu của thanh tiến độ. ![Không nên: Chỉ dựa vào màu của thanh tiến độ.](images/multi-step-wizard/dont-chi-dua-vao-mau-cua-thanh.png)

### Layout & positioning

- ✓ Thanh tiến độ đặt phía trên nội dung. ![Nên: Thanh tiến độ đặt phía trên nội dung.](images/multi-step-wizard/do-thanh-tien-do-dat-phia-tren.png)
- ✓ Back bên trái, Continue bên phải. ![Nên: Back bên trái, Continue bên phải.](images/multi-step-wizard/do-back-ben-trai-continue-ben-phai.png)
- ✗ Đổi vị trí nút giữa các bước. ![Không nên: Đổi vị trí nút giữa các bước.](images/multi-step-wizard/dont-doi-vi-tri-nut-giua-cac.png)

## Pattern liên quan

- [Onboarding](oxu-workflow-onboarding.md)
- [Data import & export](oxu-workflow-data-import-export.md)
- [Checkout & approval](oxu-workflow-checkout-approval.md)
