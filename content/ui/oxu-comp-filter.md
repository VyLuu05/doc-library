---
title: Filter
category: Data display
description: Filter giúp thu hẹp tập dữ liệu bằng dropdown hoặc ô tìm kiếm, với bộ lọc đang áp dụng hiện thành badge bỏ được.
updatedAt: 2026-12-29
tags: [OXU, UI Components, Data display]
status: published
order: 168
series: Data display
---

## Tổng quan

Filter giúp người dùng thu hẹp một tập dữ liệu bằng cách hiện hoặc ẩn các mục, đặc biệt hữu ích với tập dữ liệu lớn. Component filter cho phép tinh chỉnh một tập dữ liệu bằng dropdown hoặc ô tìm kiếm. Bộ lọc đang áp dụng hiện thành multi-input badge.

## Biến thể

| Biến thể | Cách dùng |
| --- | --- |
| Dropdown filter | Người dùng chọn giá trị lọc từ dropdown. |
| Search filter | Người dùng gõ để tìm và áp dụng giá trị lọc. |

## Trạng thái

| Trạng thái | Mô tả |
| --- | --- |
| Default | Chưa áp dụng bộ lọc. |
| Active | Bộ lọc đang áp dụng hiện thành badge bỏ được. |
| No results | Giải thích không có gì khớp và cho xoá bộ lọc. |

## Best practices

### Khi nào dùng

- ✓ Dùng filter để giúp người dùng duyệt tập dữ liệu lớn. ![Nên: Dùng filter để giúp người dùng duyệt tập dữ liệu lớn.](images/filter/do-dung-filter-de-giup-nguoi-dung.png)

### Badge bộ lọc

- ✓ Khi các badge bộ lọc vượt quá một dòng, xuống dòng tiếp theo. ![Nên: Khi các badge bộ lọc vượt quá một dòng, xuống dòng tiếp theo.](images/filter/do-khi-cac-badge-bo-loc-vuot.png)
- ✗ Bắt đầu dòng badge mới khi dòng hiện tại chưa đầy. ![Không nên: Bắt đầu dòng badge mới khi dòng hiện tại chưa đầy.](images/filter/dont-bat-dau-dong-badge-moi-khi.png)
- ✗ Để badge tràn hoặc bị container cắt mất. ![Không nên: Để badge tràn hoặc bị container cắt mất.](images/filter/dont-de-badge-tran-hoac-bi-container.png)

### Accessibility

- ✓ Thông báo số kết quả sau khi bộ lọc thay đổi. ![Nên: Thông báo số kết quả sau khi bộ lọc thay đổi.](images/filter/do-thong-bao-so-ket-qua-sau.png)
- ✓ Badge bộ lọc bỏ được cần tên truy cập được. ![Nên: Badge bộ lọc bỏ được cần tên truy cập được.](images/filter/do-badge-bo-loc-bo-duoc-can.png)
- ✓ Dùng được hoàn toàn bằng bàn phím (Tab để tới, Enter hoặc Space để kích hoạt) với focus ring nhìn thấy được. ![Nên: Dùng được hoàn toàn bằng bàn phím (Tab để tới, Enter hoặc Space để kích hoạt) với focus ring nhìn thấy được.](images/filter/do-dung-duoc-hoan-toan-bang-ban.png)

## Pattern liên quan

- [Filter panel](oxu-data-filter-panel.md)
- [Badge](oxu-comp-badge.md)
- [Table](oxu-comp-table.md)
