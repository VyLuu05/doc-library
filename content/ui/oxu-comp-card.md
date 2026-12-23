---
title: Card
category: Data display
description: Card hiển thị nội dung và hành động về một chủ đề: elevated, filled, outlined, cùng quy tắc tiêu đề, nền và tỉ lệ ảnh.
updatedAt: 2026-12-23
tags: [OXU, UI Components, Data display]
status: published
order: 164
series: Data display
---

## Tổng quan

Card hiển thị nội dung và hành động về **một chủ đề duy nhất**, dễ lướt để tìm thông tin liên quan và có thể hành động. Card có thể hiện dạng grid, danh sách dọc hoặc carousel.

Card nhóm các nội dung liên quan, hỗ trợ ảnh, tiêu đề, chữ, button và danh sách, có thể chứa component lồng bên trong, và có bố cục linh hoạt theo nội dung.

## Biến thể

| Biến thể | Cách dùng |
| --- | --- |
| Elevated | Dùng drop shadow. Tách khỏi nền rõ hơn card filled nhưng tinh tế hơn card outlined. |
| Filled | Tách nhẹ khỏi nền, ít nhấn mạnh hơn card elevated hoặc outlined. |
| Outlined | Có đường viền rõ ràng để nhấn mạnh thị giác mạnh hơn. |

## Trạng thái

| Trạng thái | Mô tả |
| --- | --- |
| Default | Trạng thái đứng yên. |
| Hover / Focused | Card click được hiện style hover và focus ring nhìn thấy được. |
| Pressed | Card click được phản hồi khi được chọn. |
| Loading | Dùng skeleton loader khớp với bố cục card. |

## Best practices

### Nội dung

- ✓ Giữ tiêu đề card dưới 40 ký tự.
- ✓ Dùng phần thân để giải thích người dùng sẽ thấy gì tiếp theo.
- ✓ Mô tả chủ đề chính của trang được liên kết một cách rõ ràng, ngắn gọn.
- ✓ Dùng CTA dạng primary, secondary hoặc text.

### Bố cục

- ✓ Hiện các card liên quan cùng nhau.
- ✓ Canh card theo bố cục trang: canh giữa hoặc canh trái.
- ✓ Chọn nền card theo trang: xám trên nền trắng, trắng trên nền xám. Card ảnh cũng có thể dùng nền phù hợp.
- ✗ Trộn style hoặc cách canh lề card trong cùng một nhóm.
- ✗ Ép nội dung vào card khi khoảng cách, tiêu đề hoặc divider tạo phân cấp thị giác đơn giản hơn.

### Hình thức

- ✗ Đổi màu, cỡ chữ hoặc shadow đã được duyệt.
- ✗ Đổi tỉ lệ ảnh 16:9 hoặc chỉnh chiều cao ảnh.

### Accessibility

- ✓ Nếu cả card click được, dùng một link có tên rõ ràng; tránh các thành phần tương tác lồng nhau có đích khác nhau.
- ✓ Dùng đúng cấp heading cho tiêu đề card.
- ✓ Đạt tương phản WCAG 2.1 AA: 4.5:1 cho chữ, 3:1 cho icon và đường viền.

## Pattern liên quan

- [Elevation và shadow](oxu-ui-elevation.md)
- [Dashboard layout](oxu-data-dashboard-layout.md)
- [Carousel](oxu-comp-carousel.md)
