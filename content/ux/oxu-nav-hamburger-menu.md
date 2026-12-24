---
title: Hamburger menu
category: Navigation
description: Hamburger menu là icon điều hướng gọn (☰) dùng để mở hoặc đóng một menu ẩn trên mobile và màn hình nhỏ.
updatedAt: 2026-12-24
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

- ✓ Dùng icon ba gạch (☰) dễ nhận ra hoặc nút có chữ ("Menu"). ![Nên: Dùng icon ba gạch (☰) dễ nhận ra hoặc nút có chữ ("Menu").](images/hamburger-menu/do-dung-icon-ba-gach-de-nhan.png)
- ✓ Điều hướng cấp cao ngắn, dễ lướt. ![Nên: Điều hướng cấp cao ngắn, dễ lướt.](images/hamburger-menu/do-dieu-huong-cap-cao-ngan-de.png)
- ✓ Nhóm các mục liên quan theo cấu trúc rõ ràng. ![Nên: Nhóm các mục liên quan theo cấu trúc rõ ràng.](images/hamburger-menu/do-nhom-cac-muc-lien-quan-theo.png)
- ✓ Làm nổi trang hoặc section đang xem. ![Nên: Làm nổi trang hoặc section đang xem.](images/hamburger-menu/do-lam-noi-trang-hoac-section-dang.png)
- ✗ Giấu hành động quan trọng trong menu. ![Không nên: Giấu hành động quan trọng trong menu.](images/hamburger-menu/dont-giau-hanh-dong-quan-trong-trong.png)
- ✗ Lồng điều hướng sâu hơn hai cấp. ![Không nên: Lồng điều hướng sâu hơn hai cấp.](images/hamburger-menu/dont-long-dieu-huong-sau-hon-hai.png)
- ✗ Dùng icon khó hiểu mà không có nhãn. ![Không nên: Dùng icon khó hiểu mà không có nhãn.](images/hamburger-menu/dont-dung-icon-kho-hieu-ma-khong.png)

### Accessibility

- ✓ Dùng `<button>` native với ARIA state. ![Nên: Dùng <button> native với ARIA state.](images/hamburger-menu/do-dung-button-native-voi-aria-state.png)
- ✓ Giữ focus bên trong panel menu khi đang mở. ![Nên: Giữ focus bên trong panel menu khi đang mở.](images/hamburger-menu/do-giu-focus-ben-trong-panel-menu.png)
- ✓ Đóng bằng Escape và trả focus về nút. ![Nên: Đóng bằng Escape và trả focus về nút.](images/hamburger-menu/do-dong-bang-escape-va-tra-focus.png)
- ✓ Nhãn mở/đóng rõ ràng. ![Nên: Nhãn mở/đóng rõ ràng.](images/hamburger-menu/do-nhan-mo-dong-ro-rang.png)
- ✗ Dùng `<div>` hoặc `<span>` làm nút bật tắt. ![Không nên: Dùng <div> hoặc <span> làm nút bật tắt.](images/hamburger-menu/dont-dung-div-hoac-span-lam-nut.png)
- ✗ Để focus thoát ra ngoài lớp phủ đang mở. ![Không nên: Để focus thoát ra ngoài lớp phủ đang mở.](images/hamburger-menu/dont-de-focus-thoat-ra-ngoai-lop.png)
- ✗ Bỏ trạng thái focus. ![Không nên: Bỏ trạng thái focus.](images/hamburger-menu/dont-bo-trang-thai-focus.png)
- ✗ Chỉ dựa vào icon. ![Không nên: Chỉ dựa vào icon.](images/hamburger-menu/dont-chi-dua-vao-icon.png)

### Visual design

- ✓ Trạng thái mở/đóng rõ ràng. ![Nên: Trạng thái mở/đóng rõ ràng.](images/hamburger-menu/do-trang-thai-mo-dong-ro-rang.png)
- ✓ Vị trí nút nhất quán. ![Nên: Vị trí nút nhất quán.](images/hamburger-menu/do-vi-tri-nut-nhat-quan.png)
- ✓ Làm tối nền phía sau để tập trung vào panel. ![Nên: Làm tối nền phía sau để tập trung vào panel.](images/hamburger-menu/do-lam-toi-nen-phia-sau-de.png)
- ✓ Thống nhất với design system. ![Nên: Thống nhất với design system.](images/hamburger-menu/do-thong-nhat-voi-design-system.png)
- ✗ Vùng chạm nhỏ hơn 44×44px. ![Không nên: Vùng chạm nhỏ hơn 44×44px.](images/hamburger-menu/dont-vung-cham-nho-hon-44-44px.png)
- ✗ Chuyển cảnh chậm hoặc giật. ![Không nên: Chuyển cảnh chậm hoặc giật.](images/hamburger-menu/dont-chuyen-canh-cham-hoac-giat.png)
- ✗ Che nội dung cố định quan trọng. ![Không nên: Che nội dung cố định quan trọng.](images/hamburger-menu/dont-che-noi-dung-co-dinh-quan.png)

### Mobile & touch

- ✓ Vùng chạm tối thiểu 44×44px. ![Nên: Vùng chạm tối thiểu 44×44px.](images/hamburger-menu/do-vung-cham-toi-thieu-44-44px.png)
- ✓ Hỗ trợ thao tác vuốt tự nhiên. ![Nên: Hỗ trợ thao tác vuốt tự nhiên.](images/hamburger-menu/do-ho-tro-thao-tac-vuot-tu.png)
- ✓ Khoá cuộn trang khi menu mở. ![Nên: Khoá cuộn trang khi menu mở.](images/hamburger-menu/do-khoa-cuon-trang-khi-menu-mo.png)
- ✓ Link dễ chạm. ![Nên: Link dễ chạm.](images/hamburger-menu/do-link-de-cham.png)
- ✗ Đặt nút ở chỗ khó với. ![Không nên: Đặt nút ở chỗ khó với.](images/hamburger-menu/dont-dat-nut-o-cho-kho-voi.png)
- ✗ Dựa vào hover. ![Không nên: Dựa vào hover.](images/hamburger-menu/dont-dua-vao-hover.png)
- ✗ Cắt cụt menu dài (hãy cho cuộn). ![Không nên: Cắt cụt menu dài (hãy cho cuộn).](images/hamburger-menu/dont-cat-cut-menu-dai-hay-cho.png)

### Layout & positioning

- ✓ Nút luôn hiện trên header. ![Nên: Nút luôn hiện trên header.](images/hamburger-menu/do-nut-luon-hien-tren-header.png)
- ✓ Panel dùng vị trí cố định. ![Nên: Panel dùng vị trí cố định.](images/hamburger-menu/do-panel-dung-vi-tri-co-dinh.png)
- ✓ Hướng chuyển động theo hướng đọc. ![Nên: Hướng chuyển động theo hướng đọc.](images/hamburger-menu/do-huong-chuyen-dong-theo-huong-doc.png)
- ✗ Xung đột với sticky header hoặc footer. ![Không nên: Xung đột với sticky header hoặc footer.](images/hamburger-menu/dont-xung-dot-voi-sticky-header-hoac.png)
- ✗ Để nút xê dịch khi người dùng cuộn. ![Không nên: Để nút xê dịch khi người dùng cuộn.](images/hamburger-menu/dont-de-nut-xe-dich-khi-nguoi.png)

## Pattern liên quan

- [Sidebar](oxu-nav-sidebar.md)
- [Megamenu](oxu-nav-megamenu.md)
- [Back to top](oxu-nav-back-to-top.md)
