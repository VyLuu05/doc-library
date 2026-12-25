---
title: Loading
category: Feedback
description: Loading wheel và loading indicator cho biết ứng dụng đang làm việc ở nền, kèm thời lượng phù hợp cho từng loại.
updatedAt: 2026-12-25
tags: [OXU, UI Components, Feedback]
status: published
order: 143
series: Feedback
---

## Tổng quan

Loading wheel hoặc loading indicator là animation cho biết ứng dụng hay website đang làm việc ở nền.

## Biến thể

| Biến thể | Cách dùng |
| --- | --- |
| Loading wheel | Cho biết dữ liệu đang được lấy hoặc xử lý, giúp người dùng nắm tình hình trong các khoảng chờ ngắn. Dùng khi skeleton loader không khả thi. |
| Loading indicator | Dùng animation nhẹ để cho biết một hành động, như gửi hoặc lưu, đang chạy. Dùng khi không đo được tiến độ hoặc thời gian chính xác không có ích với người dùng. |

## Trạng thái

Component này không tương tác và không có trạng thái tương tác.

## Best practices

### Thời lượng

- ✓ Dùng loading indicator cho hành động ngắn, tối đa 5 giây. ![Nên: Dùng loading indicator cho hành động ngắn, tối đa 5 giây.](images/loading/do-dung-loading-indicator-cho-hanh-dong.png)
- ✓ Với nội dung trang tải trong 1–10 giây, dùng skeleton loader. ![Nên: Với nội dung trang tải trong 1–10 giây, dùng skeleton loader.](images/loading/do-voi-noi-dung-trang-tai-trong.png)

### Accessibility

- ✓ Đặt nhãn truy cập được cho indicator, như “Loading”, và thông báo khi tải xong. ![Nên: Đặt nhãn truy cập được cho indicator, như “Loading”, và thông báo khi tải xong.](images/loading/do-dat-nhan-truy-cap-duoc-cho.png)
- ✓ Tôn trọng tuỳ chọn giảm chuyển động (reduced motion). ![Nên: Tôn trọng tuỳ chọn giảm chuyển động (reduced motion).](images/loading/do-ton-trong-tuy-chon-giam-chuyen.png)

## Pattern liên quan

- [Skeleton Loader](oxu-comp-skeleton-loader.md)
- [Progress indicator](oxu-comp-progress-indicator.md)
- [Motion](oxu-ui-motion.md)
