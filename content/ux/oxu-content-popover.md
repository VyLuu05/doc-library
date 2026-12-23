---
title: Popover
category: Content Management
description: Popover hiện ngữ cảnh hoặc hành động tập trung mà không rời khỏi trang.
updatedAt: 2026-12-23
tags: [OXU, Content Management, User flow]
status: published
order: 60
series: Content Management
---

## Tổng quan

Popover hiện **ngữ cảnh hoặc hành động tập trung** mà không rời khỏi trang. Dùng cho hướng dẫn nhanh, lối tắt hoặc các quyết định nhẹ. Luồng làm việc chính vẫn hiện và vẫn tương tác được.

## Khi nào dùng

Popover đưa ngữ cảnh và hành động nhanh ra mà không kéo người dùng khỏi màn hình chính.

### Nên dùng khi

- ✓ Chỉ hiện hướng dẫn cho một trường khi cần.
- ✓ Đưa ra hành động nhanh như tuỳ chọn chỉnh sửa hoặc control bổ sung.
- ✓ Giữ bộ lọc và settings ở gần luồng làm việc.
- ✓ Xem trước nhẹ khi hover hoặc focus.

### Không nên dùng khi

- ✗ Thông tin quan trọng cần luôn hiển thị.
- ✗ Form lớn hoặc flow phức tạp: dùng modal.
- ✗ Cần sự rõ ràng tuyệt đối: dùng một trang đầy đủ.

## Best practices

### Content

- ✓ Nội dung ngắn gọn, tập trung.
- ✓ Hành động chính dễ với tới.
- ✓ Nhãn control rõ ràng.
- ✗ Nhồi nhiều thông tin.
- ✗ Đặt điều hướng hoặc form trong popover. Dùng modal.
- ✗ Nội dung dài phải cuộn.

### Accessibility

- ✓ Hỗ trợ bàn phím với Tab và Esc.
- ✓ Dùng ARIA state như `aria-haspopup` và `aria-expanded`.
- ✓ Quản lý focus khi mở và khi đóng.
- ✗ Chỉ mở được bằng hover.
- ✗ Ẩn trạng thái focus.

### Visual design

- ✓ Tách popover khỏi nền trang.
- ✓ Bóng đổ và chuyển cảnh nhẹ.
- ✓ Chỉ rõ về phía nút kích hoạt.
- ✗ Animation gây mất tập trung.
- ✗ Hoà lẫn vào nền trang.

### Layout & positioning

- ✓ Đặt popover gần nút kích hoạt.
- ✓ Nội dung chính vẫn nhìn thấy được.
- ✓ Điều chỉnh layout theo thiết bị.
- ✗ Để popover tràn ra ngoài màn hình.
- ✗ Che điều hướng quan trọng.

## Pattern liên quan

- [Popup (modal dialog)](oxu-content-popup.md)
- [Bottom sheet](oxu-content-bottom-sheet.md)
- [Filter panel](oxu-data-filter-panel.md)
