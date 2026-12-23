---
title: Image Slider
category: Media & content
description: Image Slider hiển thị một bộ ảnh người dùng tự chuyển, không tự chạy, dùng giữa trang để làm nổi sản phẩm ưu tiên.
updatedAt: 2026-12-23
tags: [OXU, UI Components, Media]
status: published
order: 172
series: Media & content
---

## Tổng quan

Image slider hiển thị một bộ ảnh mà người dùng tự chuyển qua.

- **Người dùng điều khiển:** người dùng chuyển ảnh bằng nút tiến và lùi. Slider không bao giờ tự chạy; slider chỉ chuyển khi người dùng chọn next hoặc previous, và quay lại ảnh đầu sau ảnh cuối.
- **Mục đích:** làm nổi một sản phẩm ưu tiên trong khi cho người dùng xem các ảnh hỗ trợ. Chỉ hỗ trợ ảnh, không có chữ hay CTA.
- **Vị trí:** dùng ở giữa trang, không dùng làm thành phần hero.

## Biến thể

Component này chỉ có một biến thể mặc định.

## Trạng thái

| Trạng thái | Mô tả |
| --- | --- |
| Default | Ảnh hiện tại đang hiện. |
| Hover / Focused | Nút trước và sau hiện style hover và focus ring nhìn thấy được. |

## Best practices

### Ảnh

- ✓ Dùng ảnh khác nhau cho mỗi slide.
- ✓ Dùng 4–10 ảnh; càng ít slide càng dễ dùng.
- ✗ Lặp lại cùng một ảnh.

### Vị trí và nội dung

- ✗ Dùng slider làm thành phần hero.
- ✗ Thêm chữ hoặc CTA vào slider.

### Accessibility

- ✓ Mỗi ảnh cần alt text.
- ✓ Nút trước và sau cần tên truy cập được.
- ✓ Dùng được hoàn toàn bằng bàn phím (Tab để tới, Enter hoặc Space để kích hoạt) với focus ring nhìn thấy được.

## Pattern liên quan

- [Carousel](oxu-comp-carousel.md)
- [Image](oxu-comp-image.md)
- [Slim Hero](oxu-comp-slim-hero.md)
