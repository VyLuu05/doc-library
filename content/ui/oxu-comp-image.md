---
title: Image
category: Media & content
description: Image thể hiện sản phẩm, con người, địa điểm hoặc ý tưởng, với quy tắc tỉ lệ, grid và alt text.
updatedAt: 2026-12-29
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

- ✓ Dùng ảnh riêng, khớp với thông điệp. ![Nên: Dùng ảnh riêng, khớp với thông điệp.](images/image/do-dung-anh-rieng-khop-voi-thong.png)
- ✓ Chỉ xuất những asset cần thiết để trang tải nhanh. ![Nên: Chỉ xuất những asset cần thiết để trang tải nhanh.](images/image/do-chi-xuat-nhung-asset-can-thiet.png)

### Tỉ lệ và grid

- ✓ Khoá tỉ lệ ảnh qua các breakpoint. Nếu cần, đặt chiều cao theo bước 8 px. ![Nên: Khoá tỉ lệ ảnh qua các breakpoint. Nếu cần, đặt chiều cao theo bước 8 px.](images/image/do-khoa-ti-le-anh-qua-cac.png)
- ✓ Canh kích thước ảnh theo grid. ![Nên: Canh kích thước ảnh theo grid.](images/image/do-canh-kich-thuoc-anh-theo-grid.png)
- ✗ Đặt ảnh lệch khỏi grid bố cục. ![Không nên: Đặt ảnh lệch khỏi grid bố cục.](images/image/dont-dat-anh-lech-khoi-grid-bo.png)
- ✗ Đổi tỉ lệ ảnh giữa các breakpoint. ![Không nên: Đổi tỉ lệ ảnh giữa các breakpoint.](images/image/dont-doi-ti-le-anh-giua-cac.png)

### Alt text

- ✓ Thêm alt text mô tả. ![Nên: Thêm alt text mô tả.](images/image/do-them-alt-text-mo-ta.png)
- ✗ Lặp lại chú thích trong alt text. Nếu chú thích đã mô tả đủ ảnh, đánh dấu ảnh là trang trí. ![Không nên: Lặp lại chú thích trong alt text. Nếu chú thích đã mô tả đủ ảnh, đánh dấu ảnh là trang trí.](images/image/dont-lap-lai-chu-thich-trong-alt.png)
- ✗ Bắt đầu alt text bằng “Image of”. ![Không nên: Bắt đầu alt text bằng “Image of”.](images/image/dont-bat-dau-alt-text-bang-image.png)

### Accessibility

- ✓ Ảnh mang thông tin cần alt text; ảnh trang trí dùng alt rỗng. ![Nên: Ảnh mang thông tin cần alt text; ảnh trang trí dùng alt rỗng.](images/image/do-anh-mang-thong-tin-can-alt.png)
- ✗ Đặt chữ quan trọng bên trong ảnh. ![Không nên: Đặt chữ quan trọng bên trong ảnh.](images/image/dont-dat-chu-quan-trong-ben-trong.png)

## Pattern liên quan

- [Image Slider](oxu-comp-image-slider.md)
- [Illustration](oxu-ui-illustration.md)
- [Skeleton Loader](oxu-comp-skeleton-loader.md)
