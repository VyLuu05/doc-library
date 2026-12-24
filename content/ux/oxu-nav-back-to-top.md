---
title: Back to top
category: Navigation
description: Back to top giúp người dùng quay lại đầu trang nhanh sau khi đọc nội dung dài hoặc liên tục.
updatedAt: 2026-12-24
tags: [OXU, Navigation, User flow]
status: published
order: 40
series: Navigation
aliases: [oxu-flows-3-navigation]
---

## Tổng quan

Back to top giúp người dùng **quay lại đầu trang nhanh** sau khi đọc nội dung dài hoặc liên tục. Đặt nút nổi ở **góc dưới bên phải**, cố định một vị trí, để điều hướng dễ hơn và giảm ma sát.

## Khi nào dùng

Dùng Back to top để giảm công cuộn trên trang dài và giúp người dùng không bị lạc.

### Nên dùng khi

- ✓ Trang nhiều nội dung, cuộn sâu.
- ✓ Cần quay nhanh về header hoặc menu điều hướng.
- ✓ Trang tài liệu, blog hoặc trang danh mục.

### Không nên dùng khi

- ✗ Trang ngắn, ít cuộn.
- ✗ Đã có sticky navigation để quay lại.
- ✗ Độ dài trang không gây khó khăn khi cuộn.

## Best practices

### Content

- ✓ Dùng mũi tên lên rõ ràng. ![Nên: Dùng mũi tên lên rõ ràng.](images/back-to-top/do-dung-mui-ten-len-ro-rang.png)
- ✓ Chỉ hiện nút sau khi đã cuộn một đoạn đáng kể. Ẩn nút khi ở gần đầu trang. ![Nên: Chỉ hiện nút sau khi đã cuộn một đoạn đáng kể. Ẩn nút khi ở gần đầu trang.](images/back-to-top/do-chi-hien-nut-sau-khi-da.png)
- ✓ Thêm nhãn truy cập được, như `aria-label="Back to top"`, khi không có chữ. ![Nên: Thêm nhãn truy cập được, như aria-label="Back to top", khi không có chữ.](images/back-to-top/do-them-nhan-truy-cap-duoc-nhu.png)
- ✗ Luôn hiện nút trên trang ngắn. ![Không nên: Luôn hiện nút trên trang ngắn.](images/back-to-top/dont-luon-hien-nut-tren-trang-ngan.png)
- ✗ Dùng icon hoặc nhãn mơ hồ. ![Không nên: Dùng icon hoặc nhãn mơ hồ.](images/back-to-top/dont-dung-icon-hoac-nhan-mo-ho.png)
- ✗ Để nút nổi đè lên control khác. ![Không nên: Để nút nổi đè lên control khác.](images/back-to-top/dont-de-nut-noi-de-len-control.png)
- ✗ Chỉ dựa vào màu để thể hiện trạng thái. ![Không nên: Chỉ dựa vào màu để thể hiện trạng thái.](images/back-to-top/dont-chi-dua-vao-mau-de-the.png)

### Accessibility

- ✓ Hỗ trợ bàn phím với Enter và Space. ![Nên: Hỗ trợ bàn phím với Enter và Space.](images/back-to-top/do-ho-tro-ban-phim-voi-enter.png)
- ✓ Độ tương phản màu cao. ![Nên: Độ tương phản màu cao.](images/back-to-top/do-do-tuong-phan-mau-cao.png)
- ✓ Có `aria-label` rõ ràng hoặc chữ hiển thị. ![Nên: Có aria-label rõ ràng hoặc chữ hiển thị.](images/back-to-top/do-co-aria-label-ro-rang-hoac.png)
- ✓ Giữ focus hợp lý sau khi cuộn. ![Nên: Giữ focus hợp lý sau khi cuộn.](images/back-to-top/do-giu-focus-hop-ly-sau-khi.png)
- ✗ Dùng animation phức tạp hoặc tương tác ẩn. ![Không nên: Dùng animation phức tạp hoặc tương tác ẩn.](images/back-to-top/dont-dung-animation-phuc-tap-hoac-tuong.png)
- ✗ Đè lên các phần giao diện quan trọng. ![Không nên: Đè lên các phần giao diện quan trọng.](images/back-to-top/dont-de-len-cac-phan-giao-dien.png)
- ✗ Bỏ trạng thái focus. ![Không nên: Bỏ trạng thái focus.](images/back-to-top/dont-bo-trang-thai-focus.png)

### Visual design

- ✓ Icon hoặc nhãn dễ nhận ra. ![Nên: Icon hoặc nhãn dễ nhận ra.](images/back-to-top/do-icon-hoac-nhan-de-nhan-ra.png)
- ✓ Style thống nhất với design system. ![Nên: Style thống nhất với design system.](images/back-to-top/do-style-thong-nhat-voi-design-system.png)
- ✓ Có trạng thái hover và focus rõ ràng. ![Nên: Có trạng thái hover và focus rõ ràng.](images/back-to-top/do-co-trang-thai-hover-va-focus.png)
- ✓ Vị trí cố định ở góc dưới bên phải. ![Nên: Vị trí cố định ở góc dưới bên phải.](images/back-to-top/do-vi-tri-co-dinh-o-goc.png)
- ✗ Che nội dung chính. ![Không nên: Che nội dung chính.](images/back-to-top/dont-che-noi-dung-chinh.png)
- ✗ Vùng chạm nhỏ hơn 44×44px. ![Không nên: Vùng chạm nhỏ hơn 44×44px.](images/back-to-top/dont-vung-cham-nho-hon-44-44px.png)
- ✗ Dùng icon khó hiểu thay cho mũi tên lên. ![Không nên: Dùng icon khó hiểu thay cho mũi tên lên.](images/back-to-top/dont-dung-icon-kho-hieu-thay-cho.png)

### Mobile & touch

- ✓ Vùng chạm 44×44px. ![Nên: Vùng chạm 44×44px.](images/back-to-top/do-vung-cham-44-44px.png)
- ✓ Đặt trong vùng ngón cái dễ với tới. ![Nên: Đặt trong vùng ngón cái dễ với tới.](images/back-to-top/do-dat-trong-vung-ngon-cai-de.png)
- ✓ Không đè lên navigation hoặc nút chat. ![Nên: Không đè lên navigation hoặc nút chat.](images/back-to-top/do-khong-de-len-navigation-hoac-nut.png)
- ✓ Chừa khoảng cách an toàn với mép màn hình. ![Nên: Chừa khoảng cách an toàn với mép màn hình.](images/back-to-top/do-chua-khoang-cach-an-toan-voi.png)
- ✗ Đặt ở góc khó với trên màn hình lớn. ![Không nên: Đặt ở góc khó với trên màn hình lớn.](images/back-to-top/dont-dat-o-goc-kho-voi-tren.png)
- ✗ Dựa vào hover trên mobile. ![Không nên: Dựa vào hover trên mobile.](images/back-to-top/dont-dua-vao-hover-tren-mobile.png)
- ✗ Nhồi nhiều icon nổi ở phần dưới màn hình. ![Không nên: Nhồi nhiều icon nổi ở phần dưới màn hình.](images/back-to-top/dont-nhoi-nhieu-icon-noi-o-phan.png)

### Layout & positioning

- ✓ Cố định nút theo viewport khi người dùng cuộn. ![Nên: Cố định nút theo viewport khi người dùng cuộn.](images/back-to-top/do-co-dinh-nut-theo-viewport-khi.png)
- ✓ Khoảng cách với mép nhất quán để căn chỉnh gọn gàng. ![Nên: Khoảng cách với mép nhất quán để căn chỉnh gọn gàng.](images/back-to-top/do-khoang-cach-voi-mep-nhat-quan.png)
- ✓ Không đè lên sticky footer hoặc widget chat. ![Nên: Không đè lên sticky footer hoặc widget chat.](images/back-to-top/do-khong-de-len-sticky-footer-hoac.png)
- ✗ Để nút xê dịch khi cuộn. ![Không nên: Để nút xê dịch khi cuộn.](images/back-to-top/dont-de-nut-xe-dich-khi-cuon.png)
- ✗ Gắn nút vào nội dung có thể bị cuộn khuất. ![Không nên: Gắn nút vào nội dung có thể bị cuộn khuất.](images/back-to-top/dont-gan-nut-vao-noi-dung-co.png)

## Pattern liên quan

- [Load more](oxu-nav-load-more.md)
- [Sidebar](oxu-nav-sidebar.md)
- [Hamburger menu](oxu-nav-hamburger-menu.md)
