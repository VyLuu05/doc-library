---
title: Avatar
category: Data display
description: Avatar đại diện cho một người, công ty hoặc thực thể trong OXU Ecosystem: kích thước, hình dạng, trạng thái và avatar dùng làm bộ lọc.
updatedAt: 2026-12-25
tags: [OXU, UI Components, Data display]
status: published
order: 160
series: Data display
---

## Tổng quan

Avatar đại diện cho một người, công ty hoặc thực thể cụ thể trong OXU Ecosystem, giúp người dùng nhận ra họ. Dùng avatar kèm nhãn, hoặc đứng một mình khi thiếu chỗ. Khi avatar tương tác được, thêm tooltip để có ngữ cảnh. Nếu chưa tải ảnh lên, avatar mặc định sẽ hiện.

Chọn hình dạng avatar theo thứ nó đại diện:

- Dùng avatar **tròn** cho người dùng và liên hệ.
- Dùng avatar **vuông** cho công ty.

## Biến thể

| Biến thể | Cách dùng |
| --- | --- |
| Size | Large, Medium, Small. |
| Edit | Avatar người hỗ trợ sửa ảnh ở cỡ Large và Medium. |
| Add | Dùng avatar thêm mới (empty state) để người dùng thêm một người, công ty hoặc thực thể. |

| Loại | Cách dùng |
| --- | --- |
| People | Người hiện trong hình tròn, dễ phân biệt với các loại khác. Có ảnh thì dùng ảnh; không có ảnh thì hiện chữ cái đầu của tên trên nền màu. |
| Company | Khi công ty không có logo, hiện chữ cái đầu của tên công ty trên nền màu. |
| Entities | Avatar thực thể chứa icon của thực thể nó đại diện. |
| Avatar làm bộ lọc | Gồm avatar có ảnh, không ảnh và chưa gán. Dùng để lọc, ví dụ lọc danh sách theo người được giao. |

## Trạng thái

| Trạng thái | Mô tả |
| --- | --- |
| Default | Hiện ảnh, chữ cái đầu tên, chữ cái đầu hoặc icon thực thể. |
| Hover / Focused | Chỉ với avatar tương tác: hiện style hover và focus ring nhìn thấy được, kèm tooltip. |
| Selected | Khi dùng làm bộ lọc, avatar đã chọn được làm nổi rõ ràng. |
| Unassigned | Hiện khi chưa có ai được gán. |

## Best practices

### Accessibility

- ✓ Đặt alt text cho avatar ảnh bằng tên của người hoặc công ty. Nếu tên đã hiện cạnh avatar, đánh dấu avatar là trang trí. ![Nên: Đặt alt text cho avatar ảnh bằng tên của người hoặc công ty. Nếu tên đã hiện cạnh avatar, đánh dấu avatar là trang trí.](images/avatar/do-dat-alt-text-cho-avatar-anh.png)
- ✓ Avatar tương tác cần tên truy cập được và focus ring nhìn thấy được. ![Nên: Avatar tương tác cần tên truy cập được và focus ring nhìn thấy được.](images/avatar/do-avatar-tuong-tac-can-ten-truy.png)
- ✗ Chỉ dựa vào màu nền để nhận diện người. ![Không nên: Chỉ dựa vào màu nền để nhận diện người.](images/avatar/dont-chi-dua-vao-mau-nen-de.png)

## Pattern liên quan

- [User profile](oxu-auth-user-profile.md)
- [Filter](oxu-comp-filter.md)
- [Tooltips](oxu-comp-tooltips.md)
