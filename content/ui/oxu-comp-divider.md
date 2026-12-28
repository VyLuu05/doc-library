---
title: Divider
category: Data display
description: Divider tách khối nội dung, component hoặc section thành các nhóm rõ ràng: full-width, inset và vertical.
updatedAt: 2026-12-28
tags: [OXU, UI Components, Data display]
status: published
order: 167
series: Data display
---

## Tổng quan

Divider tách các khối nội dung, component hoặc section thành các nhóm rõ ràng. Divider nhóm các component về thị giác và tạo phân cấp, và cũng có thể thể hiện quan hệ cha/con lồng nhau.

## Biến thể

| Biến thể | Cách dùng |
| --- | --- |
| Full-width divider | Tách vùng tương tác và vùng không tương tác của một container, như card. |
| Inset divider | Tách các mục liên quan, như email trong danh sách. Dùng cùng icon hoặc avatar và canh theo mép đầu. |
| Vertical divider | Tách chữ với video hoặc ảnh trên màn hình lớn. |

## Trạng thái

Component này không tương tác và không có trạng thái tương tác.

## Best practices

### Tiết chế

- ✓ Giữ divider kín đáo, và dùng tiết chế để nhóm nội dung liên quan. ![Nên: Giữ divider kín đáo, và dùng tiết chế để nhóm nội dung liên quan.](images/divider/do-giu-divider-kin-dao-va-dung.png)
- ✓ Ưu tiên dùng khoảng cách trước để bố cục gọn và dễ lướt. ![Nên: Ưu tiên dùng khoảng cách trước để bố cục gọn và dễ lướt.](images/divider/do-uu-tien-dung-khoang-cach-truoc.png)
- ✗ Làm divider nổi bật hoặc gây phân tâm khỏi nội dung. ![Không nên: Làm divider nổi bật hoặc gây phân tâm khỏi nội dung.](images/divider/dont-lam-divider-noi-bat-hoac-gay.png)
- ✗ Lạm dụng full-width divider; quá nhiều đường kẻ làm giao diện rối. ![Không nên: Lạm dụng full-width divider; quá nhiều đường kẻ làm giao diện rối.](images/divider/dont-lam-dung-full-width-divider-qua.png)

### Màu

- ✓ Dùng màu xám sáng hơn hoặc tối hơn nền một hoặc hai bước (ví dụ nền Gray 600 với divider Gray 500 hoặc 400). ![Nên: Dùng màu xám sáng hơn hoặc tối hơn nền một hoặc hai bước (ví dụ nền Gray 600 với divider Gray 500 hoặc 400).](images/divider/do-dung-mau-xam-sang-hon-hoac.png)
- ✗ Dùng màu tương phản cao cho divider; chúng thu hút quá nhiều chú ý. ![Không nên: Dùng màu tương phản cao cho divider; chúng thu hút quá nhiều chú ý.](images/divider/dont-dung-mau-tuong-phan-cao-cho.png)

### Accessibility

- ✓ Ẩn divider trang trí khỏi trình đọc màn hình; chỉ dùng separator có ngữ nghĩa khi nó thêm ý nghĩa. ![Nên: Ẩn divider trang trí khỏi trình đọc màn hình; chỉ dùng separator có ngữ nghĩa khi nó thêm ý nghĩa.](images/divider/do-an-divider-trang-tri-khoi-trinh.png)

## Pattern liên quan

- [Border](oxu-ui-border.md)
- [List](oxu-comp-list.md)
- [Card](oxu-comp-card.md)
