---
title: Banner
category: Feedback
description: Banner truyền tải thông điệp ngắn, nổi bật mà không làm gián đoạn công việc: section banner, full-width banner và bốn loại thông điệp.
updatedAt: 2026-12-25
tags: [OXU, UI Components, Feedback]
status: published
order: 140
series: Feedback
---

## Tổng quan

Banner truyền tải thông điệp ngắn, nổi bật trong OXU Ecosystem mà không làm gián đoạn công việc của người dùng. Banner hiện thông điệp liên quan tới một trang, section hoặc thành phần cụ thể, và dùng cho phản hồi hệ thống lâu dài như trạng thái tài khoản, dữ liệu hoặc dịch vụ. Với xác nhận ngắn sau một hành động, hãy dùng Message.

Cấu trúc banner:

- **Icon:** làm nổi loại thông điệp.
- **Message:** truyền tải thông tin chính.
- **Close button:** cho phép đóng banner không cần hành động.
- **Full-width banner:** dùng viền dưới để tách thông điệp khỏi trang.

## Biến thể

| Biến thể | Cách dùng |
| --- | --- |
| Section banner | Xuất hiện ở đầu trang, section hoặc thành phần liên quan. |
| Full-width banner | Trải toàn chiều rộng ở đầu màn hình, cho cập nhật quan trọng như bảo trì định kỳ hoặc nguy cơ mất dữ liệu. Dùng viền dưới để tách khỏi trang. |
| Loại thông điệp | Information, success, warning và error, mỗi loại có icon outline và màu tương ứng. |

## Trạng thái

| Trạng thái | Mô tả |
| --- | --- |
| Visible | Banner hiện ở đầu vùng liên quan. |
| Dismissed | Banner không cần hành động có thể đóng bằng nút đóng. |

## Best practices

### Vị trí

- ✓ Đặt banner ở đầu vùng liên quan và gắn mỗi banner với một trang hoặc thành phần cụ thể. ![Nên: Đặt banner ở đầu vùng liên quan và gắn mỗi banner với một trang hoặc thành phần cụ thể.](images/banner/do-dat-banner-o-dau-vung-lien.png)
- ✓ Để banner đẩy nội dung xuống thay vì che lên nội dung. ![Nên: Để banner đẩy nội dung xuống thay vì che lên nội dung.](images/banner/do-de-banner-day-noi-dung-xuong.png)
- ✓ Chỉ hiện một banner mỗi lúc. ![Nên: Chỉ hiện một banner mỗi lúc.](images/banner/do-chi-hien-mot-banner-moi-luc.png)

### Nội dung

- ✓ Viết một thông điệp rõ ràng, ngắn gọn; bỏ phần lặp và chi tiết thừa. ![Nên: Viết một thông điệp rõ ràng, ngắn gọn; bỏ phần lặp và chi tiết thừa.](images/banner/do-viet-mot-thong-diep-ro-rang.png)
- ✓ Giúp người dùng hiểu nhanh tác động và bước tiếp theo. ![Nên: Giúp người dùng hiểu nhanh tác động và bước tiếp theo.](images/banner/do-giup-nguoi-dung-hieu-nhanh-tac.png)
- ✓ Dùng icon outline và màu tương ứng để thể hiện loại thông điệp. ![Nên: Dùng icon outline và màu tương ứng để thể hiện loại thông điệp.](images/banner/do-dung-icon-outline-va-mau-tuong.png)
- ✓ Giữ nhãn link tối đa ba từ và mô tả hành động. ![Nên: Giữ nhãn link tối đa ba từ và mô tả hành động.](images/banner/do-giu-nhan-link-toi-da-ba.png)
- ✓ Chỉ dùng banner cho thông điệp về nội dung của giao diện. ![Nên: Chỉ dùng banner cho thông điệp về nội dung của giao diện.](images/banner/do-chi-dung-banner-cho-thong-diep.png)

### Accessibility

- ✓ Dùng `role="status"` cho banner thông tin và chỉ dùng `role="alert"` cho banner quan trọng. ![Nên: Dùng role="status" cho banner thông tin và chỉ dùng role="alert" cho banner quan trọng.](images/banner/do-dung-role-status-cho-banner-thong.png)
- ✓ Nút đóng cần tên truy cập được, như “Close banner”. ![Nên: Nút đóng cần tên truy cập được, như “Close banner”.](images/banner/do-nut-dong-can-ten-truy-cap.png)
- ✗ Chỉ dựa vào màu để thể hiện loại thông điệp. ![Không nên: Chỉ dựa vào màu để thể hiện loại thông điệp.](images/banner/dont-chi-dua-vao-mau-de-the.png)

## Pattern liên quan

- [Message](oxu-comp-message.md)
- [Toast](oxu-comp-toast.md)
- [Notification](oxu-feedback-notification.md)
