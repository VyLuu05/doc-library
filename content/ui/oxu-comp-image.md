---
title: Image
category: Media & content
description: Image thể hiện sản phẩm, con người, địa điểm hoặc ý tưởng, với quy tắc tỉ lệ, grid và alt text.
updatedAt: 2026-12-23
tags: [OXU, UI Components, Media]
status: published
order: 171
series: Media & content
---

## Tổng quan

Image là hình ảnh thể hiện một sản phẩm, con người, địa điểm hoặc ý tưởng. Dùng ảnh có mục đích để thu hút sự chú ý và hỗ trợ người dùng B2B ra quyết định tự tin.

Alt text phải rõ ràng, ngắn gọn. Alt text giúp người không nhìn thấy ảnh, đồng thời hỗ trợ accessibility và SEO.

## Biến thể

Component này chỉ có một biến thể mặc định.

## Trạng thái

| Trạng thái | Mô tả |
| --- | --- |
| Loading | Giữ chỗ trước, hoặc dùng skeleton loader, để tránh xê dịch bố cục. |
| Error | Nếu ảnh không tải được, hiện placeholder trung tính. |

## Best practices

### Chọn ảnh

- ✓ Dùng ảnh riêng, khớp với thông điệp.
- ✓ Chỉ xuất những asset cần thiết để trang tải nhanh.

### Tỉ lệ và grid

- ✓ Khoá tỉ lệ ảnh qua các breakpoint. Nếu cần, đặt chiều cao theo bước 8 px.
- ✓ Canh kích thước ảnh theo grid.
- ✗ Đặt ảnh lệch khỏi grid bố cục.
- ✗ Đổi tỉ lệ ảnh giữa các breakpoint.

### Alt text

- ✓ Thêm alt text mô tả.
- ✗ Lặp lại chú thích trong alt text. Nếu chú thích đã mô tả đủ ảnh, đánh dấu ảnh là trang trí.
- ✗ Bắt đầu alt text bằng “Image of”.

### Accessibility

- ✓ Ảnh mang thông tin cần alt text; ảnh trang trí dùng alt rỗng.
- ✗ Đặt chữ quan trọng bên trong ảnh.

## Pattern liên quan

- [Image Slider](oxu-comp-image-slider.md)
- [Illustration](oxu-ui-illustration.md)
- [Skeleton Loader](oxu-comp-skeleton-loader.md)
