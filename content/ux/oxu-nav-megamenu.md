---
title: Megamenu
category: Navigation
description: Megamenu cho người dùng truy cập nhanh vào điều hướng đã chia nhóm từ một panel mở rộng.
updatedAt: 2026-12-23
tags: [OXU, Navigation, User flow]
status: published
order: 43
series: Navigation
---

## Tổng quan

Megamenu cho người dùng truy cập nhanh vào **điều hướng đã chia nhóm** từ một panel mở rộng. Dùng cho sản phẩm B2B có danh mục phức tạp, cấu trúc nhiều tầng hoặc hành trình nhiều nội dung.

## Khi nào dùng

Dùng Megamenu để điều hướng B2B phức tạp, cần truy cập nhanh và có cấu trúc vào các lựa chọn đã nhóm.

### Nên dùng khi

- ✓ Nền tảng doanh nghiệp, tính năng chia theo lĩnh vực.
- ✓ Sản phẩm SaaS có hành trình sản phẩm hoặc dịch vụ nhiều lớp.
- ✓ Trang nhiều nội dung, cấu trúc danh mục rõ ràng.

### Không nên dùng khi

- ✗ Điều hướng đơn giản, ít link.
- ✗ Flow chỉ dành cho mobile, màn hình hạn chế.
- ✗ Hành trình dựa vào tìm kiếm, người dùng bỏ qua bước duyệt.

## Best practices

### Content

- ✓ Nhóm link theo danh mục kinh doanh rõ ràng.
- ✓ Panel có 3–5 cột.
- ✓ Nhãn ngắn gọn, khớp với tiêu đề trang.
- ✗ Dùng danh sách link không sắp xếp.
- ✗ Gọi tên danh mục khác nhau giữa menu và trang.
- ✗ Nhồi quá nhiều link vào mỗi cột.

### Accessibility

- ✓ Đặt ARIA state trên nút kích hoạt.
- ✓ Hỗ trợ điều hướng bằng bàn phím và đóng bằng Escape.
- ✓ Mọi link đều tới được bằng Tab.
- ✗ Chỉ mở được bằng hover.
- ✗ Giữ chặt focus trong panel.
- ✗ Cho focus vào tiêu đề danh mục tĩnh.

### Visual design

- ✓ Thứ bậc và khoảng cách rõ ràng.
- ✓ Tách panel bằng viền hoặc bóng nhẹ.
- ✓ Độ rộng các cột nhất quán.
- ✗ Panel cao hơn viewport.
- ✗ Chữ quá nhỏ.
- ✗ Panel tách rời khỏi nút kích hoạt.

### Mobile & touch

- ✓ Dùng accordion hoặc danh sách xếp chồng trên mobile.
- ✓ Chạm để mở, không dùng hover.
- ✓ Vùng chạm tối thiểu 44×44px.
- ✗ Layout nhiều cột trên màn hình hẹp.
- ✗ Dựa vào hover trên mobile.
- ✗ Giấu lối vào sau thao tác cử chỉ phức tạp.

### Layout & positioning

- ✓ Panel đặt ngay dưới thanh điều hướng, không có khe hở.
- ✓ Định vị absolute hoặc fixed theo container điều hướng.
- ✓ Căn theo mép thanh điều hướng, giữ đường di chuột rõ ràng.
- ✗ Để panel tràn ra ngoài màn hình (hãy cho cuộn khi cần).
- ✗ Để khe hở giữa nút kích hoạt và panel.

## Pattern liên quan

- [Hamburger menu](oxu-nav-hamburger-menu.md)
- [Sidebar](oxu-nav-sidebar.md)
- [oxu-forms-search-field](oxu-forms-search-field.md)
