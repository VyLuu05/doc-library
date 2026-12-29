---
title: Image Slider
category: Media & content
description: Image Slider hiển thị một bộ ảnh người dùng tự chuyển, không tự chạy, dùng giữa trang để làm nổi sản phẩm ưu tiên.
updatedAt: 2026-12-29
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

- ✓ Dùng ảnh khác nhau cho mỗi slide. ![Nên: Dùng ảnh khác nhau cho mỗi slide.](images/image-slider/do-dung-anh-khac-nhau-cho-moi.png)
- ✓ Dùng 4–10 ảnh; càng ít slide càng dễ dùng. ![Nên: Dùng 4–10 ảnh; càng ít slide càng dễ dùng.](images/image-slider/do-dung-4-10-anh-cang-it.png)
- ✗ Lặp lại cùng một ảnh. ![Không nên: Lặp lại cùng một ảnh.](images/image-slider/dont-lap-lai-cung-mot-anh.png)

### Vị trí và nội dung

- ✗ Dùng slider làm thành phần hero. ![Không nên: Dùng slider làm thành phần hero.](images/image-slider/dont-dung-slider-lam-thanh-phan-hero.png)
- ✗ Thêm chữ hoặc CTA vào slider. ![Không nên: Thêm chữ hoặc CTA vào slider.](images/image-slider/dont-them-chu-hoac-cta-vao-slider.png)

### Accessibility

- ✓ Mỗi ảnh cần alt text. ![Nên: Mỗi ảnh cần alt text.](images/image-slider/do-moi-anh-can-alt-text.png)
- ✓ Nút trước và sau cần tên truy cập được. ![Nên: Nút trước và sau cần tên truy cập được.](images/image-slider/do-nut-truoc-va-sau-can-ten.png)
- ✓ Dùng được hoàn toàn bằng bàn phím (Tab để tới, Enter hoặc Space để kích hoạt) với focus ring nhìn thấy được. ![Nên: Dùng được hoàn toàn bằng bàn phím (Tab để tới, Enter hoặc Space để kích hoạt) với focus ring nhìn thấy được.](images/image-slider/do-dung-duoc-hoan-toan-bang-ban.png)

## Pattern liên quan

- [Carousel](oxu-comp-carousel.md)
- [Image](oxu-comp-image.md)
- [Slim Hero](oxu-comp-slim-hero.md)
