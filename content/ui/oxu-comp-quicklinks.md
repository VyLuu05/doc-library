---
title: Quicklinks
category: Navigation components
description: Quicklinks là lối tắt tới các trang liên quan, với giới hạn nhãn, số link mỗi hàng và style theo nền.
updatedAt: 2026-12-25
tags: [OXU, UI Components, Navigation]
status: published
order: 136
series: Navigation components
---

## Tổng quan

Quicklinks cung cấp lối tắt tới các trang liên quan khác, giúp người dùng truy cập nhanh các trang, nội dung và hành động liên quan.

## Biến thể

| Biến thể | Cách dùng |
| --- | --- |
| Gray | Dùng trên nền trắng. |
| White | Dùng trên nền xám. |

## Trạng thái

| Trạng thái | Mô tả |
| --- | --- |
| Default | Trạng thái đứng yên. |
| Hover | Hiện khi con trỏ ở trên thành phần. |
| Focused | Hiện focus ring nhìn thấy được khi tới bằng bàn phím. |

## Best practices

### Nhãn và icon

- ✓ Giữ nhãn tối đa 15 ký tự. ![Nên: Giữ nhãn tối đa 15 ký tự.](images/quicklinks/do-giu-nhan-toi-da-15-ky.png)
- ✓ Luôn kèm icon rõ nghĩa, liên quan. ![Nên: Luôn kèm icon rõ nghĩa, liên quan.](images/quicklinks/do-luon-kem-icon-ro-nghia-lien.png)
- ✗ Dùng icon không nhãn; nhãn làm hành động rõ ràng và dễ nhớ. ![Không nên: Dùng icon không nhãn; nhãn làm hành động rõ ràng và dễ nhớ.](images/quicklinks/dont-dung-icon-khong-nhan-nhan-lam.png)

### Bố cục

- ✓ Dùng 3–5 quicklink mỗi hàng; thêm hàng khi cần nhiều hơn 5 link. ![Nên: Dùng 3–5 quicklink mỗi hàng; thêm hàng khi cần nhiều hơn 5 link.](images/quicklinks/do-dung-3-5-quicklink-moi-hang.png)
- ✓ Giữ mọi mục cùng chiều cao khi có nhãn xuống hai dòng. ![Nên: Giữ mọi mục cùng chiều cao khi có nhãn xuống hai dòng.](images/quicklinks/do-giu-moi-muc-cung-chieu-cao.png)
- ✗ Hiện quá 4 quicklink trên mobile; ưu tiên những link quan trọng nhất. ![Không nên: Hiện quá 4 quicklink trên mobile; ưu tiên những link quan trọng nhất.](images/quicklinks/dont-hien-qua-4-quicklink-tren-mobile.png)

### Hình thức

- ✓ Chọn style theo nền: gray trên nền trắng, white trên nền xám. ![Nên: Chọn style theo nền: gray trên nền trắng, white trên nền xám.](images/quicklinks/do-chon-style-theo-nen-gray-tren.png)
- ✗ Đổi màu, cỡ chữ hoặc shadow đã được duyệt. ![Không nên: Đổi màu, cỡ chữ hoặc shadow đã được duyệt.](images/quicklinks/dont-doi-mau-co-chu-hoac-shadow.png)

### Accessibility

- ✓ Mỗi quicklink cần nhãn chữ nhìn thấy được; ẩn icon trang trí khỏi trình đọc màn hình. ![Nên: Mỗi quicklink cần nhãn chữ nhìn thấy được; ẩn icon trang trí khỏi trình đọc màn hình.](images/quicklinks/do-moi-quicklink-can-nhan-chu-nhin.png)
- ✓ Dùng được hoàn toàn bằng bàn phím (Tab để tới, Enter hoặc Space để kích hoạt) với focus ring nhìn thấy được. ![Nên: Dùng được hoàn toàn bằng bàn phím (Tab để tới, Enter hoặc Space để kích hoạt) với focus ring nhìn thấy được.](images/quicklinks/do-dung-duoc-hoan-toan-bang-ban.png)
- ✓ Vùng chạm tối thiểu 44 × 44 px. ![Nên: Vùng chạm tối thiểu 44 × 44 px.](images/quicklinks/do-vung-cham-toi-thieu-44-44.png)

## Pattern liên quan

- [Navigation Bar](oxu-comp-navigation-bar.md)
- [Dashboard layout](oxu-data-dashboard-layout.md)
- [Icons](oxu-ui-icons.md)
