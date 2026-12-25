---
title: Pagination
category: Navigation components
description: Pagination chia tập kết quả lớn thành nhiều trang, với số mục trang tối đa theo thiết bị.
updatedAt: 2026-12-25
tags: [OXU, UI Components, Navigation]
status: published
order: 135
series: Navigation components
---

## Tổng quan

Pagination chia một tập kết quả lớn thành nhiều trang. Pagination nằm dưới cùng của nội dung và giúp người dùng chuyển trang nhanh.

## Biến thể

| Biến thể | Cách dùng |
| --- | --- |
| Simple pagination | Số trang kèm nút trước và sau. Dùng cho điều hướng trang cơ bản. |
| Advanced pagination | Thêm control chọn số mục mỗi trang. Dùng khi người dùng cần chọn số mục hiển thị. |

## Trạng thái

| Trạng thái | Mô tả |
| --- | --- |
| Default | Mục trang. |
| Hover / Focused | Style hover và focus ring nhìn thấy được. |
| Current | Trang hiện tại được làm nổi. |
| Disabled | Nút trước hoặc sau bị vô hiệu ở trang đầu hoặc trang cuối. |

## Best practices

### Trang hiện tại

- ✓ Cho thấy rõ người dùng đang ở trang nào. ![Nên: Cho thấy rõ người dùng đang ở trang nào.](images/pagination/do-cho-thay-ro-nguoi-dung-dang.png)

### Số mục trang

- ✓ Hiện tối đa 7 mục trang trên mobile và 11 trên tablet và desktop, tính cả dấu ba chấm. ![Nên: Hiện tối đa 7 mục trang trên mobile và 11 trên tablet và desktop, tính cả dấu ba chấm.](images/pagination/do-hien-toi-da-7-muc-trang.png)
- ✗ Hiện nhiều mục trang hơn mức tối đa; hãy dùng dấu ba chấm. ![Không nên: Hiện nhiều mục trang hơn mức tối đa; hãy dùng dấu ba chấm.](images/pagination/dont-hien-nhieu-muc-trang-hon-muc.png)

### Điều hướng

- ✓ Hỗ trợ cả chevron lẫn chọn trực tiếp số trang. ![Nên: Hỗ trợ cả chevron lẫn chọn trực tiếp số trang.](images/pagination/do-ho-tro-ca-chevron-lan-chon.png)

### Accessibility

- ✓ Bọc trong phần tử `nav` có nhãn “Pagination”. ![Nên: Bọc trong phần tử nav có nhãn “Pagination”.](images/pagination/do-boc-trong-phan-tu-nav-co.png)
- ✓ Đánh dấu trang hiện tại bằng `aria-current="page"`. ![Nên: Đánh dấu trang hiện tại bằng aria-current="page".](images/pagination/do-danh-dau-trang-hien-tai-bang.png)
- ✓ Đặt tên truy cập được cho chevron, như “Next page”. ![Nên: Đặt tên truy cập được cho chevron, như “Next page”.](images/pagination/do-dat-ten-truy-cap-duoc-cho.png)

## Pattern liên quan

- [Load more](oxu-nav-load-more.md)
- [Data table](oxu-data-data-table.md)
- [Breadcrumbs](oxu-comp-breadcrumbs.md)
