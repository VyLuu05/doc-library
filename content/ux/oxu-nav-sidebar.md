---
title: Sidebar
category: Navigation
description: Sidebar cho phép truy cập cố định vào điều hướng chính trong sản phẩm B2B phức tạp.
updatedAt: 2026-12-24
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

- ✓ Nhóm mục theo lĩnh vực kinh doanh, nhãn section ngắn. ![Nên: Nhóm mục theo lĩnh vực kinh doanh, nhãn section ngắn.](images/sidebar/do-nhom-muc-theo-linh-vuc-kinh.png)
- ✓ Nhãn khớp với tiêu đề trang. ![Nên: Nhãn khớp với tiêu đề trang.](images/sidebar/do-nhan-khop-voi-tieu-de-trang.png)
- ✓ Mục hay dùng nhất đặt lên đầu. ![Nên: Mục hay dùng nhất đặt lên đầu.](images/sidebar/do-muc-hay-dung-nhat-dat-len.png)
- ✗ Liệt kê mục không nhóm. ![Không nên: Liệt kê mục không nhóm.](images/sidebar/dont-liet-ke-muc-khong-nhom.png)
- ✗ Dùng tên khác nhau ở sidebar và trên trang. ![Không nên: Dùng tên khác nhau ở sidebar và trên trang.](images/sidebar/dont-dung-ten-khac-nhau-o-sidebar.png)
- ✗ Lồng sâu hơn hai cấp. ![Không nên: Lồng sâu hơn hai cấp.](images/sidebar/dont-long-sau-hon-hai-cap.png)

### Accessibility

- ✓ Bọc sidebar trong thẻ `nav` có nhãn. ![Nên: Bọc sidebar trong thẻ nav có nhãn.](images/sidebar/do-boc-sidebar-trong-the-nav-co.png)
- ✓ Đánh dấu mục hiện tại bằng `aria-current="page"`. ![Nên: Đánh dấu mục hiện tại bằng aria-current="page".](images/sidebar/do-danh-dau-muc-hien-tai-bang.png)
- ✓ Thông báo trạng thái mở/thu gọn của các nhóm. ![Nên: Thông báo trạng thái mở/thu gọn của các nhóm.](images/sidebar/do-thong-bao-trang-thai-mo-thu.png)
- ✗ Chỉ dựa vào icon khi sidebar thu gọn (hãy thêm tooltip). ![Không nên: Chỉ dựa vào icon khi sidebar thu gọn (hãy thêm tooltip).](images/sidebar/dont-chi-dua-vao-icon-khi-sidebar.png)
- ✗ Bỏ trạng thái focus. ![Không nên: Bỏ trạng thái focus.](images/sidebar/dont-bo-trang-thai-focus.png)

### Visual design

- ✓ Làm nổi rõ mục đang chọn. ![Nên: Làm nổi rõ mục đang chọn.](images/sidebar/do-lam-noi-ro-muc-dang-chon.png)
- ✓ Icon nhất quán cho các mục cấp cao. ![Nên: Icon nhất quán cho các mục cấp cao.](images/sidebar/do-icon-nhat-quan-cho-cac-muc.png)
- ✓ Tách nhóm bằng khoảng cách hoặc đường kẻ. ![Nên: Tách nhóm bằng khoảng cách hoặc đường kẻ.](images/sidebar/do-tach-nhom-bang-khoang-cach-hoac.png)
- ✗ Dùng hơn một kiểu làm nổi. ![Không nên: Dùng hơn một kiểu làm nổi.](images/sidebar/dont-dung-hon-mot-kieu-lam-noi.png)
- ✗ Chữ tương phản thấp cho các mục không chọn. ![Không nên: Chữ tương phản thấp cho các mục không chọn.](images/sidebar/dont-chu-tuong-phan-thap-cho-cac.png)

### Mobile & touch

- ✓ Chuyển sidebar thành drawer hoặc hamburger menu trên màn hình nhỏ. ![Nên: Chuyển sidebar thành drawer hoặc hamburger menu trên màn hình nhỏ.](images/sidebar/do-chuyen-sidebar-thanh-drawer-hoac-hamburger.png)
- ✓ Vùng chạm tối thiểu 44×44px. ![Nên: Vùng chạm tối thiểu 44×44px.](images/sidebar/do-vung-cham-toi-thieu-44-44px.png)
- ✗ Hiện sidebar cố định trên mobile. ![Không nên: Hiện sidebar cố định trên mobile.](images/sidebar/dont-hien-sidebar-co-dinh-tren-mobile.png)
- ✗ Dựa vào hover để hiện các mục. ![Không nên: Dựa vào hover để hiện các mục.](images/sidebar/dont-dua-vao-hover-de-hien-cac.png)

### Layout & positioning

- ✓ Giữ sidebar cố định bên trái khi nội dung cuộn. ![Nên: Giữ sidebar cố định bên trái khi nội dung cuộn.](images/sidebar/do-giu-sidebar-co-dinh-ben-trai.png)
- ✓ Có chế độ thu gọn (chỉ icon) trên desktop. ![Nên: Có chế độ thu gọn (chỉ icon) trên desktop.](images/sidebar/do-co-che-do-thu-gon-chi.png)
- ✓ Nhớ trạng thái thu gọn giữa các phiên. ![Nên: Nhớ trạng thái thu gọn giữa các phiên.](images/sidebar/do-nho-trang-thai-thu-gon-giua.png)
- ✗ Để sidebar cuộn theo nội dung trang. ![Không nên: Để sidebar cuộn theo nội dung trang.](images/sidebar/dont-de-sidebar-cuon-theo-noi-dung.png)
- ✗ Làm nội dung xê dịch bất ngờ khi sidebar mở hoặc đóng. ![Không nên: Làm nội dung xê dịch bất ngờ khi sidebar mở hoặc đóng.](images/sidebar/dont-lam-noi-dung-xe-dich-bat.png)

## Pattern liên quan

- [Hamburger menu](oxu-nav-hamburger-menu.md)
- [Megamenu](oxu-nav-megamenu.md)
- [oxu-ux-patterns](oxu-ux-patterns.md)
