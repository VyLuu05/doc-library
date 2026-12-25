---
title: Skeleton Loader
category: Feedback
description: Skeleton Loader là placeholder cho nội dung đang tải, dùng cho nội dung tải trong 1–10 giây.
updatedAt: 2026-12-25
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

- ✓ Dùng skeleton loader cho nội dung thường tải trong 1–10 giây. ![Nên: Dùng skeleton loader cho nội dung thường tải trong 1–10 giây.](images/skeleton-loader/do-dung-skeleton-loader-cho-noi-dung.png)
- ✗ Dùng cho tiến trình từ 10 giây trở lên; hãy hiện tiến độ thật hoặc ước tính. ![Không nên: Dùng cho tiến trình từ 10 giây trở lên; hãy hiện tiến độ thật hoặc ước tính.](images/skeleton-loader/dont-dung-cho-tien-trinh-tu-10.png)
- ✗ Dùng cho lần tải từ 1 giây trở xuống; hãy hiện trạng thái trống. ![Không nên: Dùng cho lần tải từ 1 giây trở xuống; hãy hiện trạng thái trống.](images/skeleton-loader/dont-dung-cho-lan-tai-tu-1.png)

### Hình dạng

- ✓ Chọn biến thể theo bề mặt: Light 1 trên nền trắng, Light 2 trên nền Gray 100. ![Nên: Chọn biến thể theo bề mặt: Light 1 trên nền trắng, Light 2 trên nền Gray 100.](images/skeleton-loader/do-chon-bien-the-theo-be-mat.png)
- ✓ Dùng hình đơn giản, canh theo grid, phản ánh nội dung cuối cùng. Nếu không biết lượng nội dung, hãy ước lượng tốt nhất. ![Nên: Dùng hình đơn giản, canh theo grid, phản ánh nội dung cuối cùng. Nếu không biết lượng nội dung, hãy ước lượng tốt nhất.](images/skeleton-loader/do-dung-hinh-don-gian-canh-theo.png)
- ✗ Làm khung skeleton phức tạp; giữ đơn giản. ![Không nên: Làm khung skeleton phức tạp; giữ đơn giản.](images/skeleton-loader/dont-lam-khung-skeleton-phuc-tap-giu.png)

### Kết hợp

- ✓ Chỉ dùng loading wheel khi skeleton không khả thi. ![Nên: Chỉ dùng loading wheel khi skeleton không khả thi.](images/skeleton-loader/do-chi-dung-loading-wheel-khi-skeleton.png)
- ✗ Chồng hoặc lồng các skeleton loader. ![Không nên: Chồng hoặc lồng các skeleton loader.](images/skeleton-loader/dont-chong-hoac-long-cac-skeleton-loader.png)
- ✗ Kết hợp skeleton loader với loading wheel. ![Không nên: Kết hợp skeleton loader với loading wheel.](images/skeleton-loader/dont-ket-hop-skeleton-loader-voi-loading.png)

### Accessibility

- ✓ Ẩn các hình skeleton khỏi trình đọc màn hình và thông báo “Loading” một lần. ![Nên: Ẩn các hình skeleton khỏi trình đọc màn hình và thông báo “Loading” một lần.](images/skeleton-loader/do-an-cac-hinh-skeleton-khoi-trinh.png)
- ✓ Tôn trọng tuỳ chọn giảm chuyển động cho hiệu ứng sóng. ![Nên: Tôn trọng tuỳ chọn giảm chuyển động cho hiệu ứng sóng.](images/skeleton-loader/do-ton-trong-tuy-chon-giam-chuyen.png)

## Pattern liên quan

- [Loading](oxu-comp-loading.md)
- [Progress indicator](oxu-comp-progress-indicator.md)
- [AI loading states](oxu-ai-loading-states.md)
