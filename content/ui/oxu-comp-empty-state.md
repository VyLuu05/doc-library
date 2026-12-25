---
title: Empty state
category: Feedback
description: Empty state xuất hiện khi trang, danh sách hoặc bảng không có nội dung, giải thích lý do và giúp người dùng làm bước tiếp theo.
updatedAt: 2026-12-25
tags: [OXU, UI Components, Feedback]
status: published
order: 146
series: Feedback
---

## Tổng quan

Empty state xuất hiện khi một trang, danh sách hoặc bảng không có nội dung để hiển thị. Empty state giải thích lý do và giúp người dùng làm bước tiếp theo. Dùng minh hoạ trạng thái trong UI Foundation › Illustration.

Mọi danh sách, bảng và widget dashboard đều cần empty state. Viết nội dung theo UX Writing Guideline (Specified Cases: empty states).

## Biến thể

| Biến thể | Cách dùng |
| --- | --- |
| First use | Chưa có gì được tạo. Hiện minh hoạ, tiêu đề ngắn, một dòng giải thích và một hành động chính (ví dụ Create key). |
| No results | Tìm kiếm hoặc bộ lọc không trả về gì. Hiện nội dung đã tìm và hành động Clear filters. |
| No permission | Người dùng không xem được nội dung. Giải thích ai có thể cấp quyền và cho Request access khi có thể. |
| Error | Không tải được nội dung. Giải thích chuyện gì đã xảy ra và cho Try again. |
| Cleared | Mọi việc đã xong (ví dụ đã đọc hết thông báo). Hiện câu xác nhận ngắn; không cần hành động. |

## Trạng thái

| Trạng thái | Mô tả |
| --- | --- |
| Default | Minh hoạ, tiêu đề, mô tả và hành động hiện ở giữa vùng nội dung. |
| Compact | Trong vùng nhỏ (card, drawer, thân bảng), hiện chữ và hành động, không có minh hoạ. |

## Cách dùng

Giữ bố cục trang (header, bộ lọc) vẫn hiện để người dùng không mất phương hướng.

## Best practices

### Nội dung

- ✓ Đưa ra một bước tiếp theo rõ ràng. ![Nên: Đưa ra một bước tiếp theo rõ ràng.](images/empty-state/do-dua-ra-mot-buoc-tiep-theo.png)
- ✓ Chọn minh hoạ khớp với trường hợp (trống, không có kết quả, lỗi). ![Nên: Chọn minh hoạ khớp với trường hợp (trống, không có kết quả, lỗi).](images/empty-state/do-chon-minh-hoa-khop-voi-truong.png)
- ✗ Để vùng trống hoặc chỉ hiện “No data”. ![Không nên: Để vùng trống hoặc chỉ hiện “No data”.](images/empty-state/dont-de-vung-trong-hoac-chi-hien.png)
- ✗ Đổ lỗi cho người dùng. ![Không nên: Đổ lỗi cho người dùng.](images/empty-state/dont-do-loi-cho-nguoi-dung.png)

### Accessibility

- ✓ Đánh dấu minh hoạ là trang trí (alt rỗng). ![Nên: Đánh dấu minh hoạ là trang trí (alt rỗng).](images/empty-state/do-danh-dau-minh-hoa-la-trang.png)
- ✓ Dùng heading thật cho tiêu đề để người dùng trình đọc màn hình tìm được. ![Nên: Dùng heading thật cho tiêu đề để người dùng trình đọc màn hình tìm được.](images/empty-state/do-dung-heading-that-cho-tieu-de.png)
- ✓ Sau khi tìm kiếm không có kết quả, thông báo số kết quả. ![Nên: Sau khi tìm kiếm không có kết quả, thông báo số kết quả.](images/empty-state/do-sau-khi-tim-kiem-khong-co.png)

## Pattern liên quan

- [Empty state (UX)](oxu-feedback-empty-state.md)
- [Illustration](oxu-ui-illustration.md)
- [Error pages](oxu-feedback-error-pages.md)
