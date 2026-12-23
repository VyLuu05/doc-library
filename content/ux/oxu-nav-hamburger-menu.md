---
title: Hamburger menu
category: Navigation
description: Hamburger menu là icon điều hướng gọn (☰) dùng để mở hoặc đóng một menu ẩn trên mobile và màn hình nhỏ.
updatedAt: 2026-12-23
tags: [OXU, Navigation, User flow]
status: published
order: 41
series: Navigation
---

## Tổng quan

Hamburger menu là **icon điều hướng gọn (☰)** dùng để mở hoặc đóng một menu ẩn trên mobile và màn hình nhỏ. Nó giúp người dùng B2B truy cập điều hướng chính mà không chiếm diện tích màn hình quý giá.

## Khi nào dùng

Dùng Hamburger menu cho layout mobile và responsive cần truy cập gọn vào điều hướng chính.

### Nên dùng khi

- ✓ Màn hình nhỏ, ít chỗ theo chiều ngang.
- ✓ Điều hướng phức tạp, không vừa một hàng.
- ✓ Sản phẩm responsive, dashboard hoặc web app có nhiều section.

### Không nên dùng khi

Tránh dùng Hamburger menu khi điều hướng cần luôn hiện ra và dễ thấy ngay.

- ✗ Điều hướng đơn giản, chỉ 3–4 mục hiển thị.
- ✗ Trải nghiệm chỉ dành cho desktop hoặc màn hình lớn.
- ✗ Tác vụ cần dễ tìm thấy, nơi điều hướng bị ẩn có thể làm người dùng chậm lại.

## Best practices

### Content

- ✓ Dùng icon ba gạch (☰) dễ nhận ra hoặc nút có chữ ("Menu").
- ✓ Điều hướng cấp cao ngắn, dễ lướt.
- ✓ Nhóm các mục liên quan theo cấu trúc rõ ràng.
- ✓ Làm nổi trang hoặc section đang xem.
- ✗ Giấu hành động quan trọng trong menu.
- ✗ Lồng điều hướng sâu hơn hai cấp.
- ✗ Dùng icon khó hiểu mà không có nhãn.

### Accessibility

- ✓ Dùng `<button>` native với ARIA state.
- ✓ Giữ focus bên trong panel menu khi đang mở.
- ✓ Đóng bằng Escape và trả focus về nút.
- ✓ Nhãn mở/đóng rõ ràng.
- ✗ Dùng `<div>` hoặc `<span>` làm nút bật tắt.
- ✗ Để focus thoát ra ngoài lớp phủ đang mở.
- ✗ Bỏ trạng thái focus.
- ✗ Chỉ dựa vào icon.

### Visual design

- ✓ Trạng thái mở/đóng rõ ràng.
- ✓ Vị trí nút nhất quán.
- ✓ Làm tối nền phía sau để tập trung vào panel.
- ✓ Thống nhất với design system.
- ✗ Vùng chạm nhỏ hơn 44×44px.
- ✗ Chuyển cảnh chậm hoặc giật.
- ✗ Che nội dung cố định quan trọng.

### Mobile & touch

- ✓ Vùng chạm tối thiểu 44×44px.
- ✓ Hỗ trợ thao tác vuốt tự nhiên.
- ✓ Khoá cuộn trang khi menu mở.
- ✓ Link dễ chạm.
- ✗ Đặt nút ở chỗ khó với.
- ✗ Dựa vào hover.
- ✗ Cắt cụt menu dài (hãy cho cuộn).

### Layout & positioning

- ✓ Nút luôn hiện trên header.
- ✓ Panel dùng vị trí cố định.
- ✓ Hướng chuyển động theo hướng đọc.
- ✗ Xung đột với sticky header hoặc footer.
- ✗ Để nút xê dịch khi người dùng cuộn.

## Pattern liên quan

- [Sidebar](oxu-nav-sidebar.md)
- [Megamenu](oxu-nav-megamenu.md)
- [Back to top](oxu-nav-back-to-top.md)
