---
title: Carousel
category: Media & content
description: Carousel hiển thị một bộ nội dung cuộn được với năm bố cục: multi-browse, uncontained, hero, center-aligned hero và full-screen.
updatedAt: 2026-12-29
tags: [OXU, UI Components, Media]
status: published
order: 170
series: Media & content
---

## Tổng quan

Carousel hiển thị một bộ nội dung cuộn được. Carousel hỗ trợ ảnh, video và nhãn tuỳ chọn, với năm bố cục: multi-browse, uncontained, hero, center-aligned hero và full-screen. Bố cục có thể canh theo đầu hoặc canh giữa.

Carousel có thể thêm chuyển động parallax và phóng to thu nhỏ mục khi cuộn. Tắt các hiệu ứng này khi người dùng chọn giảm chuyển động.

## Biến thể

| Bố cục | Cách dùng |
| --- | --- |
| Multi-browse | Duyệt nhiều mục cùng lúc, cho catalog hình ảnh, thư viện ảnh và luồng nội dung động. |
| Uncontained | Dựng carousel tuỳ chỉnh, nhiều nội dung với ảnh, chữ và các mẫu tương tác chuẩn. |
| Hero | Làm nổi sản phẩm, ứng dụng hoặc chiến dịch nổi bật bằng hình ảnh khổ lớn. |
| Center-aligned hero | Giữ hình ảnh chính ở giữa để có trải nghiệm xem tập trung, cao cấp. |
| Full-screen | Tạo trải nghiệm đắm chìm toàn màn hình cho video dọc, luồng ảnh và khoảnh khắc thương hiệu có sức tác động cao. |

## Trạng thái

| Trạng thái | Mô tả |
| --- | --- |
| Default | Mục đang mở được hiện và indicator đánh dấu vị trí hiện tại. |
| Hover / Focused | Control điều hướng và indicator hiện style hover và focus ring nhìn thấy được. |
| First / last item | Control trước hoặc sau bị ẩn hoặc vô hiệu ở hai đầu, trừ khi carousel lặp vòng. |

## Cách dùng

Indicator giúp người dùng đi qua nội dung tuần tự, như testimonial, khuyến mãi, ảnh hoặc logo, và cho biết vị trí hiện tại. Dùng control điều hướng hoặc chấm indicator để làm rõ mục đang mở và báo hiệu còn nội dung khác. Chọn dạng chấm, thumbnail, logo hoặc bước đánh số tuỳ theo loại và lượng nội dung.

## Best practices

### Kích thước mục

- ✓ Đặt kích thước mục lớn để ảnh và chữ dễ đọc, dễ nhận ra. ![Nên: Đặt kích thước mục lớn để ảnh và chữ dễ đọc, dễ nhận ra.](images/carousel/do-dat-kich-thuoc-muc-lon-de.png)
- ✗ Dùng mục nhỏ tới mức không nhận ra ảnh. ![Không nên: Dùng mục nhỏ tới mức không nhận ra ảnh.](images/carousel/dont-dung-muc-nho-toi-muc-khong.png)

### Accessibility

- ✓ Không bao giờ tự chạy khi không có nút tạm dừng nhìn thấy được; tôn trọng tuỳ chọn giảm chuyển động. ![Nên: Không bao giờ tự chạy khi không có nút tạm dừng nhìn thấy được; tôn trọng tuỳ chọn giảm chuyển động.](images/carousel/do-khong-bao-gio-tu-chay-khi.png)
- ✓ Control trước, sau và indicator cần tên truy cập được, như “Slide 2 of 5”. ![Nên: Control trước, sau và indicator cần tên truy cập được, như “Slide 2 of 5”.](images/carousel/do-control-truoc-sau-va-indicator-can.png)
- ✓ Dùng được hoàn toàn bằng bàn phím (Tab để tới, Enter hoặc Space để kích hoạt) với focus ring nhìn thấy được. ![Nên: Dùng được hoàn toàn bằng bàn phím (Tab để tới, Enter hoặc Space để kích hoạt) với focus ring nhìn thấy được.](images/carousel/do-dung-duoc-hoan-toan-bang-ban.png)

## Pattern liên quan

- [Image Slider](oxu-comp-image-slider.md)
- [Card](oxu-comp-card.md)
- [Motion](oxu-ui-motion.md)
