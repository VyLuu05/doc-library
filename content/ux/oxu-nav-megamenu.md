---
title: Megamenu
category: Navigation
description: Megamenu cho người dùng truy cập nhanh vào điều hướng đã chia nhóm từ một panel mở rộng.
updatedAt: 2026-12-24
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

- ✓ Nhóm link theo danh mục kinh doanh rõ ràng. ![Nên: Nhóm link theo danh mục kinh doanh rõ ràng.](images/megamenu/do-nhom-link-theo-danh-muc-kinh.png)
- ✓ Panel có 3–5 cột. ![Nên: Panel có 3–5 cột.](images/megamenu/do-panel-co-3-5-cot.png)
- ✓ Nhãn ngắn gọn, khớp với tiêu đề trang. ![Nên: Nhãn ngắn gọn, khớp với tiêu đề trang.](images/megamenu/do-nhan-ngan-gon-khop-voi-tieu.png)
- ✗ Dùng danh sách link không sắp xếp. ![Không nên: Dùng danh sách link không sắp xếp.](images/megamenu/dont-dung-danh-sach-link-khong-sap.png)
- ✗ Gọi tên danh mục khác nhau giữa menu và trang. ![Không nên: Gọi tên danh mục khác nhau giữa menu và trang.](images/megamenu/dont-goi-ten-danh-muc-khac-nhau.png)
- ✗ Nhồi quá nhiều link vào mỗi cột. ![Không nên: Nhồi quá nhiều link vào mỗi cột.](images/megamenu/dont-nhoi-qua-nhieu-link-vao-moi.png)

### Accessibility

- ✓ Đặt ARIA state trên nút kích hoạt. ![Nên: Đặt ARIA state trên nút kích hoạt.](images/megamenu/do-dat-aria-state-tren-nut-kich.png)
- ✓ Hỗ trợ điều hướng bằng bàn phím và đóng bằng Escape. ![Nên: Hỗ trợ điều hướng bằng bàn phím và đóng bằng Escape.](images/megamenu/do-ho-tro-dieu-huong-bang-ban.png)
- ✓ Mọi link đều tới được bằng Tab. ![Nên: Mọi link đều tới được bằng Tab.](images/megamenu/do-moi-link-deu-toi-duoc-bang.png)
- ✗ Chỉ mở được bằng hover. ![Không nên: Chỉ mở được bằng hover.](images/megamenu/dont-chi-mo-duoc-bang-hover.png)
- ✗ Giữ chặt focus trong panel. ![Không nên: Giữ chặt focus trong panel.](images/megamenu/dont-giu-chat-focus-trong-panel.png)
- ✗ Cho focus vào tiêu đề danh mục tĩnh. ![Không nên: Cho focus vào tiêu đề danh mục tĩnh.](images/megamenu/dont-cho-focus-vao-tieu-de-danh.png)

### Visual design

- ✓ Thứ bậc và khoảng cách rõ ràng. ![Nên: Thứ bậc và khoảng cách rõ ràng.](images/megamenu/do-thu-bac-va-khoang-cach-ro.png)
- ✓ Tách panel bằng viền hoặc bóng nhẹ. ![Nên: Tách panel bằng viền hoặc bóng nhẹ.](images/megamenu/do-tach-panel-bang-vien-hoac-bong.png)
- ✓ Độ rộng các cột nhất quán. ![Nên: Độ rộng các cột nhất quán.](images/megamenu/do-do-rong-cac-cot-nhat-quan.png)
- ✗ Panel cao hơn viewport. ![Không nên: Panel cao hơn viewport.](images/megamenu/dont-panel-cao-hon-viewport.png)
- ✗ Chữ quá nhỏ. ![Không nên: Chữ quá nhỏ.](images/megamenu/dont-chu-qua-nho.png)
- ✗ Panel tách rời khỏi nút kích hoạt. ![Không nên: Panel tách rời khỏi nút kích hoạt.](images/megamenu/dont-panel-tach-roi-khoi-nut-kich.png)

### Mobile & touch

- ✓ Dùng accordion hoặc danh sách xếp chồng trên mobile. ![Nên: Dùng accordion hoặc danh sách xếp chồng trên mobile.](images/megamenu/do-dung-accordion-hoac-danh-sach-xep.png)
- ✓ Chạm để mở, không dùng hover. ![Nên: Chạm để mở, không dùng hover.](images/megamenu/do-cham-de-mo-khong-dung-hover.png)
- ✓ Vùng chạm tối thiểu 44×44px. ![Nên: Vùng chạm tối thiểu 44×44px.](images/megamenu/do-vung-cham-toi-thieu-44-44px.png)
- ✗ Layout nhiều cột trên màn hình hẹp. ![Không nên: Layout nhiều cột trên màn hình hẹp.](images/megamenu/dont-layout-nhieu-cot-tren-man-hinh.png)
- ✗ Dựa vào hover trên mobile. ![Không nên: Dựa vào hover trên mobile.](images/megamenu/dont-dua-vao-hover-tren-mobile.png)
- ✗ Giấu lối vào sau thao tác cử chỉ phức tạp. ![Không nên: Giấu lối vào sau thao tác cử chỉ phức tạp.](images/megamenu/dont-giau-loi-vao-sau-thao-tac.png)

### Layout & positioning

- ✓ Panel đặt ngay dưới thanh điều hướng, không có khe hở. ![Nên: Panel đặt ngay dưới thanh điều hướng, không có khe hở.](images/megamenu/do-panel-dat-ngay-duoi-thanh-dieu.png)
- ✓ Định vị absolute hoặc fixed theo container điều hướng. ![Nên: Định vị absolute hoặc fixed theo container điều hướng.](images/megamenu/do-dinh-vi-absolute-hoac-fixed-theo.png)
- ✓ Căn theo mép thanh điều hướng, giữ đường di chuột rõ ràng. ![Nên: Căn theo mép thanh điều hướng, giữ đường di chuột rõ ràng.](images/megamenu/do-can-theo-mep-thanh-dieu-huong.png)
- ✗ Để panel tràn ra ngoài màn hình (hãy cho cuộn khi cần). ![Không nên: Để panel tràn ra ngoài màn hình (hãy cho cuộn khi cần).](images/megamenu/dont-de-panel-tran-ra-ngoai-man.png)
- ✗ Để khe hở giữa nút kích hoạt và panel. ![Không nên: Để khe hở giữa nút kích hoạt và panel.](images/megamenu/dont-de-khe-ho-giua-nut-kich.png)

## Pattern liên quan

- [Hamburger menu](oxu-nav-hamburger-menu.md)
- [Sidebar](oxu-nav-sidebar.md)
- [oxu-forms-search-field](oxu-forms-search-field.md)
