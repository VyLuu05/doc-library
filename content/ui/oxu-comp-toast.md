---
title: Toast
category: Feedback
description: Toast là thông báo ngắn xuất hiện chốc lát để xác nhận hành động hoặc báo kết quả, rồi tự biến mất.
updatedAt: 2026-12-25
tags: [OXU, UI Components, Feedback]
status: published
order: 142
series: Feedback
---

## Tổng quan

Toast là thông báo ngắn xuất hiện chốc lát để xác nhận một hành động hoặc báo kết quả, rồi biến mất. Dùng Message hoặc Banner cho thông tin cần ở lại trên màn hình.

## Biến thể

| Biến thể | Cách dùng |
| --- | --- |
| Success | Xác nhận hành động đã hoàn tất: “Key created.” Có thể kèm một hành động như Undo hoặc View. |
| Information | Cập nhật trung tính, ví dụ “Export started. We’ll email you when it’s ready.” |
| Error | Hành động thất bại. Toast lỗi không tự đóng và kèm Try again khi có thể. |
| With progress | Hiện tác vụ nền chạy lâu (tải lên, xuất dữ liệu) với thanh tiến độ. |

## Trạng thái

| Trạng thái | Mô tả |
| --- | --- |
| Entering | Trượt vào ở góc dưới bên trái màn hình (giữa phía dưới trên mobile). |
| Visible | Ở lại khoảng 5 giây (khoảng 8 giây khi có hành động). Bộ đếm tạm dừng khi hover và focus. |
| Dismissed | Đóng bằng nút đóng hoặc khi hết giờ. Toast lỗi ở lại tới khi được đóng. |
| Stacked | Tối đa 3 toast xếp chồng; toast mới hiện trên cùng. |

## Cách dùng

- Giữ nội dung trong một câu ngắn và nêu tên đối tượng: “Member invited.”
- Dùng tối đa một hành động, và không bao giờ là hành động phá huỷ.

## Best practices

### Hành động

- ✓ Cho Undo sau hành động đảo ngược được như lưu trữ hoặc xoá. ![Nên: Cho Undo sau hành động đảo ngược được như lưu trữ hoặc xoá.](images/toast/do-cho-undo-sau-hanh-dong-dao.png)
- ✓ Dùng icon và màu theo loại toast. ![Nên: Dùng icon và màu theo loại toast.](images/toast/do-dung-icon-va-mau-theo-loai.png)

### Khi nào dùng

- ✗ Dùng toast cho thông tin quan trọng hoặc lỗi cần người dùng quyết định. ![Không nên: Dùng toast cho thông tin quan trọng hoặc lỗi cần người dùng quyết định.](images/toast/dont-dung-toast-cho-thong-tin-quan.png)
- ✗ Hiện toast cho mọi thay đổi nhỏ, như một cài đặt tự lưu. ![Không nên: Hiện toast cho mọi thay đổi nhỏ, như một cài đặt tự lưu.](images/toast/dont-hien-toast-cho-moi-thay-doi.png)

### Accessibility

- ✓ Thông báo toast bằng role status; chỉ dùng role alert cho lỗi. ![Nên: Thông báo toast bằng role status; chỉ dùng role alert cho lỗi.](images/toast/do-thong-bao-toast-bang-role-status.png)
- ✓ Không chuyển focus bàn phím vào toast; nhưng hành động trong toast phải tới được bằng bàn phím. ![Nên: Không chuyển focus bàn phím vào toast; nhưng hành động trong toast phải tới được bằng bàn phím.](images/toast/do-khong-chuyen-focus-ban-phim-vao.png)
- ✓ Cho đủ thời gian đọc: tạm dừng bộ đếm khi hover và focus, và không bao giờ tự đóng toast lỗi. ![Nên: Cho đủ thời gian đọc: tạm dừng bộ đếm khi hover và focus, và không bao giờ tự đóng toast lỗi.](images/toast/do-cho-du-thoi-gian-doc-tam.png)

## Pattern liên quan

- [Message](oxu-comp-message.md)
- [Banner](oxu-comp-banner.md)
- [Notification](oxu-feedback-notification.md)
