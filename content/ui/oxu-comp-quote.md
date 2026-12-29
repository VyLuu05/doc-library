---
title: Quote
category: Media & content
description: Quote làm nổi một phát biểu của một người, như testimonial khách hàng hoặc bình luận chuyên gia.
updatedAt: 2026-12-29
tags: [OXU, UI Components, Media]
status: published
order: 173
series: Media & content
---

## Tổng quan

Quote làm nổi một phát biểu của một người, như testimonial của khách hàng hoặc bình luận của chuyên gia, chủ yếu trong blog và nội dung biên tập. Mỗi viewport có ba biến thể.

## Biến thể

| Biến thể | Cách dùng |
| --- | --- |
| With large image | Ảnh lớn bên phải. Biến thể duy nhất được dùng màu nền. |
| With profile photo | Hiện ảnh của người phát biểu. |
| Text only | Chỉ có nội dung trích dẫn và tên người phát biểu. |

## Trạng thái

Component này không tương tác và không có trạng thái tương tác.

## Best practices

### Ảnh và màu

- ✓ Khi có thể, dùng ảnh riêng cho quote. ![Nên: Khi có thể, dùng ảnh riêng cho quote.](images/quote/do-khi-co-the-dung-anh-rieng.png)
- ✓ Chỉ dùng màu nền trong biến thể có ảnh. ![Nên: Chỉ dùng màu nền trong biến thể có ảnh.](images/quote/do-chi-dung-mau-nen-trong-bien.png)
- ✗ Đổi màu chữ của component. ![Không nên: Đổi màu chữ của component.](images/quote/dont-doi-mau-chu-cua-component.png)

### Chữ

- ✗ Viết quote toàn chữ in hoa; làm giảm khả năng đọc. ![Không nên: Viết quote toàn chữ in hoa; làm giảm khả năng đọc.](images/quote/dont-viet-quote-toan-chu-in-hoa.png)

### Accessibility

- ✓ Dùng markup `blockquote` và kèm tên người phát biểu bằng chữ nhìn thấy được. ![Nên: Dùng markup blockquote và kèm tên người phát biểu bằng chữ nhìn thấy được.](images/quote/do-dung-markup-blockquote-va-kem-ten.png)
- ✓ Ảnh đại diện cần alt text, hoặc là trang trí nếu tên đã hiện. ![Nên: Ảnh đại diện cần alt text, hoặc là trang trí nếu tên đã hiện.](images/quote/do-anh-dai-dien-can-alt-text.png)

## Pattern liên quan

- [Text Composition](oxu-comp-text-composition.md)
- [Image](oxu-comp-image.md)
- [Avatar](oxu-comp-avatar.md)
