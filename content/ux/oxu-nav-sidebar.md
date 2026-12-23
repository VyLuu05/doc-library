---
title: Sidebar
category: Navigation
description: Sidebar cho phép truy cập cố định vào điều hướng chính trong sản phẩm B2B phức tạp.
updatedAt: 2026-12-23
tags: [OXU, Navigation, User flow]
status: published
order: 44
series: Navigation
---

## Tổng quan

Sidebar cho phép **truy cập cố định** vào điều hướng chính trong sản phẩm B2B phức tạp. Dùng để tổ chức cấu trúc nhiều tầng mà vẫn giữ các section cốt lõi luôn hiện và dễ tới.

## Khi nào dùng

Dùng Sidebar để truy cập cố định vào điều hướng B2B có cấu trúc và cây sản phẩm nhiều tầng.

### Nên dùng khi

- ✓ Nền tảng admin có nhiều module và settings.
- ✓ Trung tâm tài liệu, điều hướng theo chương.
- ✓ Sản phẩm SaaS có báo cáo, file hoặc workspace.

### Không nên dùng khi

- ✗ Điều hướng đơn giản, ít hơn sáu mục.
- ✗ Flow ưu tiên mobile, phù hợp hơn với bottom tabs.
- ✗ Nội dung cần đắm chìm, điều hướng nên được ẩn đi.

## Best practices

### Content

- ✓ Nhóm mục theo lĩnh vực kinh doanh, nhãn section ngắn.
- ✓ Nhãn khớp với tiêu đề trang.
- ✓ Mục hay dùng nhất đặt lên đầu.
- ✗ Liệt kê mục không nhóm.
- ✗ Dùng tên khác nhau ở sidebar và trên trang.
- ✗ Lồng sâu hơn hai cấp.

### Accessibility

- ✓ Bọc sidebar trong thẻ `nav` có nhãn.
- ✓ Đánh dấu mục hiện tại bằng `aria-current="page"`.
- ✓ Thông báo trạng thái mở/thu gọn của các nhóm.
- ✗ Chỉ dựa vào icon khi sidebar thu gọn (hãy thêm tooltip).
- ✗ Bỏ trạng thái focus.

### Visual design

- ✓ Làm nổi rõ mục đang chọn.
- ✓ Icon nhất quán cho các mục cấp cao.
- ✓ Tách nhóm bằng khoảng cách hoặc đường kẻ.
- ✗ Dùng hơn một kiểu làm nổi.
- ✗ Chữ tương phản thấp cho các mục không chọn.

### Mobile & touch

- ✓ Chuyển sidebar thành drawer hoặc hamburger menu trên màn hình nhỏ.
- ✓ Vùng chạm tối thiểu 44×44px.
- ✗ Hiện sidebar cố định trên mobile.
- ✗ Dựa vào hover để hiện các mục.

### Layout & positioning

- ✓ Giữ sidebar cố định bên trái khi nội dung cuộn.
- ✓ Có chế độ thu gọn (chỉ icon) trên desktop.
- ✓ Nhớ trạng thái thu gọn giữa các phiên.
- ✗ Để sidebar cuộn theo nội dung trang.
- ✗ Làm nội dung xê dịch bất ngờ khi sidebar mở hoặc đóng.

## Pattern liên quan

- [Hamburger menu](oxu-nav-hamburger-menu.md)
- [Megamenu](oxu-nav-megamenu.md)
- [oxu-ux-patterns](oxu-ux-patterns.md)
