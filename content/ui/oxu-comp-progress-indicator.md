---
title: Progress indicator
category: Feedback
description: Progress indicator cho biết trạng thái của một tiến trình hoặc tiến độ của người dùng qua một luồng, dạng linear, circular hoặc step.
updatedAt: 2026-12-25
tags: [OXU, UI Components, Feedback]
status: published
order: 145
series: Feedback
---

## Tổng quan

Progress indicator cho biết trạng thái của một tiến trình hoặc tiến độ của người dùng qua một luồng. Dùng để hiện trạng thái đang diễn ra, như đang tải, đang gửi hoặc đang lưu.

## Biến thể

| Biến thể | Cách dùng |
| --- | --- |
| Linear | Phù hợp nhất khi đặt dọc theo mép của container. |
| Circular | Phù hợp nhất khi đặt giữa một thành phần. |

## Trạng thái

| Trạng thái | Mô tả |
| --- | --- |
| In progress | Tiến trình đang chạy. |
| Complete | Tiến trình hoặc bước đã xong. |
| Current step | Step indicator làm nổi bước hiện tại. |
| Error | Một bước hoặc tiến trình thất bại; giải thích chuyện gì đã xảy ra. |

## Cách dùng

- Khi nhiều mục tải cùng lúc, dùng một indicator cho cả nhóm.
- Chọn loại indicator theo thời gian chờ và loại tiến trình.
- Với khoảng chờ dài, cho phép người dùng rời đi trong khi tiến trình chạy tiếp.

## Best practices

### Step indicator

- ✓ Hiện các bước theo thứ tự đánh số, từ trái sang phải hoặc từ trên xuống dưới. ![Nên: Hiện các bước theo thứ tự đánh số, từ trái sang phải hoặc từ trên xuống dưới.](images/progress-indicator/do-hien-cac-buoc-theo-thu-tu.png)
- ✓ Dùng nhãn rõ ràng 1–2 từ, tối đa 15 ký tự. ![Nên: Dùng nhãn rõ ràng 1–2 từ, tối đa 15 ký tự.](images/progress-indicator/do-dung-nhan-ro-rang-1-2.png)
- ✓ Đặt indicator phía trên nội dung, hoặc bên trái với luồng dọc. ![Nên: Đặt indicator phía trên nội dung, hoặc bên trái với luồng dọc.](images/progress-indicator/do-dat-indicator-phia-tren-noi-dung.png)
- ✓ Đánh dấu bước tuỳ chọn bằng “Optional” trong helper text. ![Nên: Đánh dấu bước tuỳ chọn bằng “Optional” trong helper text.](images/progress-indicator/do-danh-dau-buoc-tuy-chon-bang.png)
- ✗ Dùng step indicator cho form ngắn hoặc luồng ngắn. ![Không nên: Dùng step indicator cho form ngắn hoặc luồng ngắn.](images/progress-indicator/dont-dung-step-indicator-cho-form-ngan.png)
- ✗ Để nhãn ép đường nối; giữ ít nhất 16 px đường phân cách giữa các bước, và nới rộng nhóm nếu cần. ![Không nên: Để nhãn ép đường nối; giữ ít nhất 16 px đường phân cách giữa các bước, và nới rộng nhóm nếu cần.](images/progress-indicator/dont-de-nhan-ep-duong-noi-giu.png)

### Kết hợp

- ✗ Kết hợp hoặc lồng các progress indicator. ![Không nên: Kết hợp hoặc lồng các progress indicator.](images/progress-indicator/dont-ket-hop-hoac-long-cac-progress.png)

### Accessibility

- ✓ Dùng `role="progressbar"` với giá trị hiện tại khi đo được tiến độ. ![Nên: Dùng role="progressbar" với giá trị hiện tại khi đo được tiến độ.](images/progress-indicator/do-dung-role-progressbar-voi-gia-tri.png)
- ✓ Trong step indicator, đánh dấu bước hiện tại và thông báo các bước đã xong. ![Nên: Trong step indicator, đánh dấu bước hiện tại và thông báo các bước đã xong.](images/progress-indicator/do-trong-step-indicator-danh-dau-buoc.png)

## Pattern liên quan

- [Multi-step wizard](oxu-workflow-multi-step-wizard.md)
- [Loading](oxu-comp-loading.md)
- [File Uploader](oxu-comp-file-uploader.md)
