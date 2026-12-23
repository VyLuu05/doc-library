---
title: Button
category: Actions
description: Button giúp người dùng hoàn thành hành động trong luồng B2B: các loại button, trạng thái, cách đặt vị trí và nhóm button.
updatedAt: 2026-12-23
tags: [OXU, UI Components, Actions]
status: published
order: 100
series: Actions
---

## Tổng quan

Button giúp người dùng hoàn thành hành động trong các luồng làm việc B2B, bao gồm dialog, form, trang tổng quan và trang chi tiết. Dùng nhãn rõ ràng mô tả hành động.

Button có thể:

- Đưa người dùng qua từng bước của một luồng.
- Làm nổi các lời kêu gọi hành động chính.
- Dùng icon để làm rõ ý nghĩa.
- Hiện một giá trị bằng badge.

## Biến thể

| Biến thể | Cách dùng |
| --- | --- |
| Icon button | Dùng khi button có nhãn không vừa chỗ, như trong data grid, header, nút đóng hoặc dropdown. Hiện hành động bằng tooltip ngắn khi hover và focus. |
| Primary | Dùng cho hành động chính. Mỗi section một button; header và dialog có thể có button riêng. |
| Secondary | Dùng cho hành động thường gặp hoặc thay thế. Đặt cạnh primary button theo quy tắc canh lề bên dưới. |
| Link | Dùng cho hành động cấp ba, như Cancel hoặc Read more. Đặt cuối nhóm, xa primary button nhất. |
| Outline | Dùng cho hành động ít nhấn mạnh hơn. Giữ thứ bậc thị giác rõ ràng với primary button. |
| Destructive | Dùng khi hành động xoá hoặc chặn dữ liệu, người dùng hay quyền. Dùng thay cho primary button, không đặt cạnh nó. |
| Button group | Nhóm các hành động liên quan mà vẫn giữ thứ bậc. Primary đứng đầu trên layout toàn trang; primary đứng cuối (sát phải) trong dialog, wizard và card. |
| Segmented button | Chuyển giữa các view hoặc trạng thái có mức ưu tiên ngang nhau. Hiện lựa chọn đang mở bằng trạng thái đã chọn rõ ràng. |
| View switcher | Đổi trạng thái hoặc view của một đối tượng, giúp chuyển ngữ cảnh nhanh. |

## Trạng thái

| Trạng thái | Mô tả |
| --- | --- |
| Default | Trạng thái đứng yên. |
| Hover | Con trỏ đang ở trên button. |
| Pressed | Button đang được click hoặc chạm. |
| Focused | Focus ring nhìn thấy được khi tới button bằng bàn phím. |
| Loading | Hành động đang chạy; chặn click lặp lại. |
| Disabled | Hành động không khả dụng. Dùng hạn chế, và không bao giờ dùng cho nút submit của form. |

## Cách dùng

### Nguyên tắc

- **Nhận ra được:** cho thấy có một hành động khả dụng.
- **Tìm thấy được:** nổi bật so với nội dung xung quanh.
- **Rõ ràng:** hành động và kết quả của nó phải hiển nhiên.

### Vị trí

- Trên layout toàn trang, canh trái nhóm button, primary button đứng đầu.
- Canh giữa button trong empty state và nội dung canh giữa.
- Canh phải button trong dialog, wizard và card, primary button đứng cuối.

## Best practices

### Nhãn

- ✓ Dùng nhãn ngắn, trực tiếp, bắt đầu bằng động từ mô tả điều sẽ xảy ra.
- ✓ Giữ nhãn trên một dòng. Nếu thiếu chỗ, chuyển button xuống dưới nội dung liên quan.
- ✓ Nếu không có nhãn, dùng icon rõ nghĩa và thêm tooltip.

### Thứ bậc

- ✓ Dùng một primary button cho hành động chính của mỗi section.
- ✓ Dùng style ít nổi bật hơn cho secondary button.
- ✓ Chọn kích thước dễ dùng mà không lấn át bố cục.

### Nhóm button

- ✓ Canh phải nhóm button bên trong component có khung.
- ✓ Primary button có thể đi cùng text button hoặc secondary button, vì cả hai đều tính là hành động phụ.
- ✓ Trong nhóm xếp dọc, luôn đặt primary button trên cùng.
- ✗ Nhóm các text button với nhau. Một nhóm button nên có một hành động chính và một hành động ít nổi bật hơn.
- ✗ Nhóm secondary button với text button, vì cả hai đều là hành động phụ.
- ✗ Nhóm hai primary button với nhau.

Lưu ý: bảng Do/Don't trên Confluence ghi “Left-align button groups on full-page layouts” ở cột Don't, mâu thuẫn với quy tắc Vị trí (layout toàn trang canh trái). Bài này theo quy tắc Vị trí.

### Accessibility

- ✓ Dùng được hoàn toàn bằng bàn phím (Tab để tới, Enter hoặc Space để kích hoạt) với focus ring nhìn thấy được.
- ✓ Icon button cần tên truy cập được (`aria-label`) khớp với tooltip.
- ✓ Đạt tương phản WCAG 2.1 AA: 4.5:1 cho chữ, 3:1 cho icon và đường viền.
- ✓ Vùng chạm tối thiểu 44 × 44 px.

## Pattern liên quan

- [Segmented Control](oxu-comp-segmented-control.md)
- [Contact button](oxu-comp-contact-button.md)
- [Focus](oxu-ui-focus.md)
