---
title: Breadcrumbs
category: Navigation components
description: Breadcrumbs cho biết người dùng đang ở đâu trong ứng dụng, dùng trên Tablet lg và Desktop, với độ rộng tối đa và quy tắc cắt nhãn.
updatedAt: 2026-12-23
tags: [OXU, UI Components, Navigation]
status: published
order: 130
series: Navigation components
---

## Tổng quan

Breadcrumbs cho người dùng biết họ đang ở đâu trong site hoặc ứng dụng. Dùng breadcrumbs trên màn hình Tablet lg và Desktop. Trên Mobile và Tablet md, dùng link quay lại trang trước.

Breadcrumbs giúp người dùng điều hướng nội dung lồng nhau và hiểu vị trí của mình. Breadcrumbs bổ sung, không thay thế điều hướng chính, bằng cách hiện đường đi từ trang đầu của ứng dụng tới trang hiện tại.

## Biến thể

| Biến thể | Cách dùng |
| --- | --- |
| Breadcrumb trail | Dùng trên Tablet lg và Desktop. |
| Quick access menu | Dùng trên Tablet md và Mobile thay cho breadcrumb trail. Canh trái với icon dấu ba chấm và giữ khoảng cách dọc 4 px. |

## Trạng thái

| Trạng thái | Mô tả |
| --- | --- |
| Default | Các mục có link cho các cấp trước. |
| Hover / Focused | Các mục có link hiện style hover và focus ring nhìn thấy được. |
| Current page | Mục cuối không phải link và được trình bày như vị trí hiện tại. |
| Truncated | Nhãn dài được rút gọn bằng “…” khi chạm độ rộng tối đa. |

## Cách dùng

### Các phần

| Phần | Mô tả |
| --- | --- |
| Item name | Trang hoặc section trong đường đi, thường là link. |
| Separator | Dấu gạch chéo (/) giữa các mục để làm rõ đường đi. |
| Icon hoặc avatar (tuỳ chọn) | Hình ảnh đặt trước hoặc sau tên mục. |

### Khi nào và ở đâu

- Dùng breadcrumbs khi người dùng tới từ nguồn bên ngoài, như kết quả tìm kiếm hoặc link được chia sẻ.
- Trong website lớn và ứng dụng phức tạp, hiện cấu trúc phân cấp để người dùng biết mình đang ở đâu.
- Trong ứng dụng, điều chỉnh breadcrumbs theo trạng thái điều hướng: expanded, collapsed hoặc auto-collapse.
- Giữ breadcrumbs kín đáo về thị giác, đặt ở góc trên bên trái, phía trên tiêu đề trang.
- Trong ứng dụng, bỏ breadcrumb cấp cao nhất trừ khi sidebar điều hướng đang thu gọn.

### Độ rộng tối đa

- Cắt nhãn của cấp hiện tại khi breadcrumbs chạm 844 px trên desktop hoặc 700 px trên Tablet lg.
- Rút ngắn nhãn dài để tránh bị cắt và giữ đường đi rõ ràng.
- Khi tràn, cắt nhãn hiện tại bằng “…”. Nếu cần, rút ngắn cả nhãn trước đó cho tới khi vừa.

## Best practices

### Link

- ✓ Gắn link cho mỗi mục breadcrumb tới trang của nó, trừ trang hiện tại.
- ✓ Dùng breadcrumbs cho cấu trúc phân cấp nhiều hơn hai cấp.
- ✗ Dùng breadcrumbs cho điều hướng phẳng, chỉ một cấp.

### Vị trí

- ✗ Thay điều hướng chính bằng breadcrumbs. Đặt breadcrumbs bên dưới làm điều hướng phụ.
- ✗ Dùng nhãn dài đẩy breadcrumbs vượt độ rộng tối đa 844 px.

### Accessibility

- ✓ Bọc breadcrumbs trong phần tử `nav` có nhãn “Breadcrumb”.
- ✓ Đánh dấu trang hiện tại bằng `aria-current="page"`.
- ✓ Ẩn dấu phân cách khỏi trình đọc màn hình.

## Pattern liên quan

- [Side navigation](oxu-comp-side-navigation.md)
- [Navigation Bar](oxu-comp-navigation-bar.md)
- [Layout: Grid và spacing](oxu-ui-layout.md)
