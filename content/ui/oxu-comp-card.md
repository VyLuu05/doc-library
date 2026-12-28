---
title: Card
category: Data display
description: Card hiển thị nội dung và hành động về một chủ đề: elevated, filled, outlined, cùng quy tắc tiêu đề, nền và tỉ lệ ảnh.
updatedAt: 2026-12-28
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

- ✓ Giữ tiêu đề card dưới 40 ký tự. ![Nên: Giữ tiêu đề card dưới 40 ký tự.](images/card/do-giu-tieu-de-card-duoi-40.png)
- ✓ Dùng phần thân để giải thích người dùng sẽ thấy gì tiếp theo. ![Nên: Dùng phần thân để giải thích người dùng sẽ thấy gì tiếp theo.](images/card/do-dung-phan-than-de-giai-thich.png)
- ✓ Mô tả chủ đề chính của trang được liên kết một cách rõ ràng, ngắn gọn. ![Nên: Mô tả chủ đề chính của trang được liên kết một cách rõ ràng, ngắn gọn.](images/card/do-mo-ta-chu-de-chinh-cua.png)
- ✓ Dùng CTA dạng primary, secondary hoặc text. ![Nên: Dùng CTA dạng primary, secondary hoặc text.](images/card/do-dung-cta-dang-primary-secondary-hoac.png)

### Bố cục

- ✓ Hiện các card liên quan cùng nhau. ![Nên: Hiện các card liên quan cùng nhau.](images/card/do-hien-cac-card-lien-quan-cung.png)
- ✓ Canh card theo bố cục trang: canh giữa hoặc canh trái. ![Nên: Canh card theo bố cục trang: canh giữa hoặc canh trái.](images/card/do-canh-card-theo-bo-cuc-trang.png)
- ✓ Chọn nền card theo trang: xám trên nền trắng, trắng trên nền xám. Card ảnh cũng có thể dùng nền phù hợp. ![Nên: Chọn nền card theo trang: xám trên nền trắng, trắng trên nền xám. Card ảnh cũng có thể dùng nền phù hợp.](images/card/do-chon-nen-card-theo-trang-xam.png)
- ✗ Trộn style hoặc cách canh lề card trong cùng một nhóm. ![Không nên: Trộn style hoặc cách canh lề card trong cùng một nhóm.](images/card/dont-tron-style-hoac-cach-canh-le.png)
- ✗ Ép nội dung vào card khi khoảng cách, tiêu đề hoặc divider tạo phân cấp thị giác đơn giản hơn. ![Không nên: Ép nội dung vào card khi khoảng cách, tiêu đề hoặc divider tạo phân cấp thị giác đơn giản hơn.](images/card/dont-ep-noi-dung-vao-card-khi.png)

### Hình thức

- ✗ Đổi màu, cỡ chữ hoặc shadow đã được duyệt. ![Không nên: Đổi màu, cỡ chữ hoặc shadow đã được duyệt.](images/card/dont-doi-mau-co-chu-hoac-shadow.png)
- ✗ Đổi tỉ lệ ảnh 16:9 hoặc chỉnh chiều cao ảnh. ![Không nên: Đổi tỉ lệ ảnh 16:9 hoặc chỉnh chiều cao ảnh.](images/card/dont-doi-ti-le-anh-16-9.png)

### Accessibility

- ✓ Nếu cả card click được, dùng một link có tên rõ ràng; tránh các thành phần tương tác lồng nhau có đích khác nhau. ![Nên: Nếu cả card click được, dùng một link có tên rõ ràng; tránh các thành phần tương tác lồng nhau có đích khác nhau.](images/card/do-neu-ca-card-click-duoc-dung.png)
- ✓ Dùng đúng cấp heading cho tiêu đề card. ![Nên: Dùng đúng cấp heading cho tiêu đề card.](images/card/do-dung-dung-cap-heading-cho-tieu.png)
- ✓ Đạt tương phản WCAG 2.1 AA: 4.5:1 cho chữ, 3:1 cho icon và đường viền. ![Nên: Đạt tương phản WCAG 2.1 AA: 4.5:1 cho chữ, 3:1 cho icon và đường viền.](images/card/do-dat-tuong-phan-wcag-2-1.png)

## Pattern liên quan

- [Elevation và shadow](oxu-ui-elevation.md)
- [Dashboard layout](oxu-data-dashboard-layout.md)
- [Carousel](oxu-comp-carousel.md)
