---
title: Skeleton Loader
category: Feedback
description: Skeleton Loader là placeholder cho nội dung đang tải, dùng cho nội dung tải trong 1–10 giây.
updatedAt: 2026-12-23
tags: [OXU, UI Components, Feedback]
status: published
order: 144
series: Feedback
---

## Tổng quan

Skeleton loader là placeholder cho nội dung đang tải. Skeleton hiện hiệu ứng sóng từ trái sang phải, cho thấy trước cấu trúc trang khi nội dung đang tải. Skeleton giảm cảm giác chờ tốt hơn spinner hay màn hình trống. Hiện nội dung thật ngay khi sẵn sàng.

## Biến thể

| Biến thể | Cách dùng |
| --- | --- |
| Light 1 | Dùng trên nền trắng. |
| Light 2 | Dùng trên nền Gray 100. |

## Trạng thái

Component này không tương tác và không có trạng thái tương tác.

## Best practices

### Thời lượng

- ✓ Dùng skeleton loader cho nội dung thường tải trong 1–10 giây.
- ✗ Dùng cho tiến trình từ 10 giây trở lên; hãy hiện tiến độ thật hoặc ước tính.
- ✗ Dùng cho lần tải từ 1 giây trở xuống; hãy hiện trạng thái trống.

### Hình dạng

- ✓ Chọn biến thể theo bề mặt: Light 1 trên nền trắng, Light 2 trên nền Gray 100.
- ✓ Dùng hình đơn giản, canh theo grid, phản ánh nội dung cuối cùng. Nếu không biết lượng nội dung, hãy ước lượng tốt nhất.
- ✗ Làm khung skeleton phức tạp; giữ đơn giản.

### Kết hợp

- ✓ Chỉ dùng loading wheel khi skeleton không khả thi.
- ✗ Chồng hoặc lồng các skeleton loader.
- ✗ Kết hợp skeleton loader với loading wheel.

### Accessibility

- ✓ Ẩn các hình skeleton khỏi trình đọc màn hình và thông báo “Loading” một lần.
- ✓ Tôn trọng tuỳ chọn giảm chuyển động cho hiệu ứng sóng.

## Pattern liên quan

- [Loading](oxu-comp-loading.md)
- [Progress indicator](oxu-comp-progress-indicator.md)
- [AI loading states](oxu-ai-loading-states.md)
