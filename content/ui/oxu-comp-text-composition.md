---
title: Text Composition
category: Media & content
description: Text Composition ghép overline, tiêu đề và mô tả, dùng trong card, tiêu đề section và vùng nội dung.
updatedAt: 2026-12-23
tags: [OXU, UI Components, Media]
status: published
order: 175
series: Media & content
---

## Tổng quan

Text composition ghép overline, tiêu đề và mô tả. Component dùng trong card, tiêu đề section và vùng nội dung. Có thể bỏ bớt thành phần khi cần: chỉ dùng overline và tiêu đề, hoặc chỉ dùng tiêu đề và mô tả.

## Biến thể

| Biến thể | Cách dùng |
| --- | --- |
| Overline + title + description | Đầy đủ các thành phần. |
| Overline + title | Khi không cần mô tả. |
| Title + description | Khi không cần overline, ví dụ với tiêu đề H4. |

## Trạng thái

Component này không tương tác và không có trạng thái tương tác.

## Best practices

### Tiêu đề

- ✓ Giữ tiêu đề rõ ràng, ngắn gọn, dễ lướt, mỗi tiêu đề một câu.

### Overline

- ✓ Chỉ dùng overline với tiêu đề từ Display tới H3.
- ✓ Dùng overline để đặt khung cho tiêu đề bằng vài từ.
- ✗ Dùng overline với tiêu đề H4 hoặc đoạn văn in đậm.

### Canh lề

- ✓ Canh cả khối text composition theo section của trang.
- ✗ Trộn nhiều cách canh lề trong một text composition.

### Accessibility

- ✓ Dùng đúng cấp heading cho tiêu đề; overline không phải heading.
- ✓ Đạt tương phản WCAG 2.1 AA: 4.5:1 cho chữ, 3:1 cho icon và đường viền.

## Pattern liên quan

- [Typography](oxu-ui-typography.md)
- [Card](oxu-comp-card.md)
- [Slim Hero](oxu-comp-slim-hero.md)
