---
title: Tabs
category: Navigation components
description: Tabs cho phép chuyển giữa các nội dung liên quan cùng cấp phân cấp, luôn hiện thành một nhóm.
updatedAt: 2026-12-25
tags: [OXU, UI Components, Navigation]
status: published
order: 134
series: Navigation components
---

## Tổng quan

Tabs cho phép người dùng chuyển giữa các nội dung liên quan **cùng cấp phân cấp**. Luôn hiện tabs thành một nhóm. Tabs sắp xếp nội dung liên quan thành các phần rõ ràng để người dùng đổi view mà không rối mắt.

Dùng tab chỉ có chữ cho điều hướng thông thường, và tab có icon khi icon làm rõ thêm. Để tạo nhóm tab, ghép các component tab riêng lẻ theo một trong các biến thể bên dưới.

## Biến thể

| Biến thể | Cách dùng |
| --- | --- |
| Primary tabs | Nằm dưới app bar và làm nổi các trang đích chính. |
| Secondary tabs | Sắp xếp nội dung liên quan bên trong một section. |

## Trạng thái

| Trạng thái | Mô tả |
| --- | --- |
| Default | Tab chưa được chọn. |
| Hover | Con trỏ đang ở trên tab. |
| Focused | Focus ring nhìn thấy được. |
| Active | Tab đang được chọn. |
| Disabled | Tab không khả dụng. |

## Best practices

### Nội dung

- ✓ Nhóm nội dung cùng cấp phân cấp vào tabs, thành các nhóm được định nghĩa rõ. ![Nên: Nhóm nội dung cùng cấp phân cấp vào tabs, thành các nhóm được định nghĩa rõ.](images/tabs/do-nhom-noi-dung-cung-cap-phan.png)
- ✓ Đưa các component hỗ trợ vào tab khi chúng giúp người dùng hoàn thành luồng việc. ![Nên: Đưa các component hỗ trợ vào tab khi chúng giúp người dùng hoàn thành luồng việc.](images/tabs/do-dua-cac-component-ho-tro-vao.png)
- ✗ Dùng tabs cho nội dung tuần tự phải đọc theo thứ tự. Thay vào đó, tạo phân cấp trong nội dung bằng typography và khoảng trắng. ![Không nên: Dùng tabs cho nội dung tuần tự phải đọc theo thứ tự. Thay vào đó, tạo phân cấp trong nội dung bằng typography và khoảng trắng.](images/tabs/dont-dung-tabs-cho-noi-dung-tuan.png)
- ✗ Dùng tabs để so sánh song song. ![Không nên: Dùng tabs để so sánh song song.](images/tabs/dont-dung-tabs-de-so-sanh-song.png)

### Nhãn

- ✓ Dùng nhãn rõ ràng, ngắn gọn, giúp người dùng biết trước nội dung. ![Nên: Dùng nhãn rõ ràng, ngắn gọn, giúp người dùng biết trước nội dung.](images/tabs/do-dung-nhan-ro-rang-ngan-gon.png)
- ✗ Để nhãn tab xuống dòng thứ hai. ![Không nên: Để nhãn tab xuống dòng thứ hai.](images/tabs/dont-de-nhan-tab-xuong-dong-thu.png)
- ✗ Cắt nhãn trừ khi bắt buộc, vì chữ bị cắt khó hiểu hơn. ![Không nên: Cắt nhãn trừ khi bắt buộc, vì chữ bị cắt khó hiểu hơn.](images/tabs/dont-cat-nhan-tru-khi-bat-buoc.png)

### Dùng đúng component

- ✗ Dùng tabs để điều hướng trang hoặc cho luồng làm đổi ngữ cảnh. ![Không nên: Dùng tabs để điều hướng trang hoặc cho luồng làm đổi ngữ cảnh.](images/tabs/dont-dung-tabs-de-dieu-huong-trang.png)
- ✗ Trộn các biến thể tab trong một nhóm. ![Không nên: Trộn các biến thể tab trong một nhóm.](images/tabs/dont-tron-cac-bien-the-tab-trong.png)

### Tab cuộn được

- ✓ Đặt tab cuộn được đầu tiên cách mép đầu 52 px để thấy rõ còn tab khác. ![Nên: Đặt tab cuộn được đầu tiên cách mép đầu 52 px để thấy rõ còn tab khác.](images/tabs/do-dat-tab-cuon-duoc-dau-tien.png)

### Accessibility

- ✓ Dùng role `tablist`, `tab` và `tabpanel`. ![Nên: Dùng role tablist, tab và tabpanel.](images/tabs/do-dung-role-tablist-tab-va-tabpanel.png)
- ✓ Phím mũi tên di chuyển giữa các tab; phím Tab đi vào panel. ![Nên: Phím mũi tên di chuyển giữa các tab; phím Tab đi vào panel.](images/tabs/do-phim-mui-ten-di-chuyen-giua.png)
- ✓ Đánh dấu tab đang chọn bằng `aria-selected="true"`. ![Nên: Đánh dấu tab đang chọn bằng aria-selected="true".](images/tabs/do-danh-dau-tab-dang-chon-bang.png)

## Pattern liên quan

- [Segmented Control](oxu-comp-segmented-control.md)
- [Navigation Bar](oxu-comp-navigation-bar.md)
- [Side navigation](oxu-comp-side-navigation.md)
