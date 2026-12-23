---
title: Popup (modal dialog)
category: Content Management
description: Popup giữ người dùng tập trung vào một việc, quyết định hoặc thông báo bắt buộc trước khi quay lại luồng chính.
updatedAt: 2026-12-23
tags: [OXU, Content Management, User flow]
status: published
order: 61
series: Content Management
---

## Tổng quan

Popup (modal dialog) giữ người dùng **tập trung vào một việc, một quyết định hoặc một thông báo bắt buộc**, trước khi họ quay lại luồng làm việc chính.

> Lưu ý: trang gốc lấy ví dụ nhãn nút theo kiểu Title Case ("Delete Project", "Discard Changes"). Theo quy tắc sentence case ở bài UX Writing (2), trên giao diện OXU nên viết "Delete project", "Discard changes". Trang này dùng sentence case.

## Khi nào dùng

### Nên dùng khi

- ✓ **Xác nhận quan trọng:** hành động phá huỷ hoặc không đảo ngược được (ví dụ xoá tài khoản, bỏ thay đổi chưa lưu).
- ✓ **Việc phụ tập trung:** flow ngắn, khép kín, cần sự chú ý trọn vẹn mà không phải rời trang (ví dụ thêm địa chỉ mới, settings nhanh).
- ✓ **Cảnh báo hệ thống khẩn:** trạng thái hoặc lỗi hệ thống ưu tiên cao, cần người dùng xác nhận ngay.

### Không nên dùng khi

- ✗ **Thông báo không quan trọng:** dùng toast hoặc banner để không chặn luồng của người dùng.
- ✗ **Flow phức tạp hoặc dài:** tránh nhúng form nhiều bước hay nội dung nặng. Dùng trang riêng hoặc màn hình toàn phần.
- ✗ **Thông tin tham khảo:** không dùng popup cho chi tiết mà người dùng cần đọc trong lúc thao tác với giao diện chính.

## Best practices

### Content

- ✓ Nhãn hành động rõ, nói đúng kết quả, như **Delete project** hoặc **Discard changes**.
- ✓ Nội dung chỉ xoay quanh một yêu cầu hoặc một quyết định.
- ✓ Căn trái nội dung khi dài nhiều dòng cho dễ đọc. Nội dung một dòng có thể căn trái hoặc giữa tuỳ layout.
- ✗ Dùng nút mơ hồ như OK, Yes hay Cancel cho hành động phá huỷ.
- ✗ Nhồi popup bằng chữ dài, nhiều việc khác nhau hoặc link thừa.

### Accessibility

- ✓ Khi popup mở, đặt focus đầu tiên vào input hoặc hành động chính.
- ✓ Dùng focus trap để Tab chỉ di chuyển bên trong modal.
- ✓ Cho Esc đóng các popup không quan trọng.
- ✗ Để mất focus sau khi đóng. Trả focus về nút kích hoạt.
- ✗ Chỉ dùng màu để báo lỗi hoặc cảnh báo.

### Visual design

- ✓ Lớp nền mờ (scrim) nhẹ để giữ sự chú ý vào popup.
- ✓ Thứ bậc rõ giữa tiêu đề, nội dung và hành động.
- ✗ Nền trang trí cạnh tranh với nội dung.
- ✗ Trộn tín hiệu thị giác mâu thuẫn, như dùng màu đỏ cho hành động chính an toàn.

### Layout & positioning

- ✓ Căn giữa popup để trải nghiệm desktop nhất quán.
- ✓ Đặt hành động chính ở vị trí nổi bật.
- ✓ Căn trái nội dung khi dài nhiều dòng. Nội dung một dòng có thể căn trái hoặc giữa tuỳ layout.
- ✗ Để popup tràn khỏi viewport. Cho phần nội dung cuộn.
- ✗ Chồng nhiều popup lên nhau.

## Pattern liên quan

- [Popover](oxu-content-popover.md)
- [Bottom sheet](oxu-content-bottom-sheet.md)
- [Account deletion](oxu-auth-account-deletion.md)
