---
title: Line check
category: Engagement
description: Line check cho phép kiểm tra tốc độ internet khả dụng tại một địa chỉ cụ thể: tốc độ, trạng thái 5G và gói nâng cấp.
updatedAt: 2026-12-30
tags: [OXU, UI Components, Engagement]
status: published
order: 182
series: Engagement
---

## Tổng quan

Line check cho phép người dùng kiểm tra tốc độ internet khả dụng tại một địa điểm cụ thể. Người dùng nhập địa chỉ để xem tốc độ upload/download, trạng thái 5G và các gói nâng cấp khả dụng.

Dùng phiên bản component được thiết kế cho từng viewport (mobile, tablet, desktop).

## Biến thể

Mỗi viewport (mobile, tablet, desktop) có phiên bản riêng.

## Trạng thái

| Trạng thái | Mô tả |
| --- | --- |
| Default | Trường địa chỉ trống. |
| Searching | Hiện chỉ báo loading trong khi kiểm tra. |
| Result | Hiện tốc độ, trạng thái 5G và các gói nâng cấp khả dụng. |
| Error / not found | Giải thích không kiểm tra được địa chỉ và người dùng nên làm gì tiếp theo. |

## Best practices

### Nhất quán

- ✓ Dùng component nhất quán trên mọi portal, và dùng đúng phiên bản cho từng viewport. ![Nên: Dùng component nhất quán trên mọi portal, và dùng đúng phiên bản cho từng viewport.](images/line-check/do-dung-component-nhat-quan-tren-moi.png)
- ✗ Đổi style hoặc hành vi của component. ![Không nên: Đổi style hoặc hành vi của component.](images/line-check/dont-doi-style-hoac-hanh-vi-cua.png)

### Nội dung

- ✗ Thêm chữ hoặc xuống dòng thủ công vào nội dung của component. ![Không nên: Thêm chữ hoặc xuống dòng thủ công vào nội dung của component.](images/line-check/dont-them-chu-hoac-xuong-dong-thu.png)

### Accessibility

- ✓ Liên kết trường địa chỉ với nhãn. ![Nên: Liên kết trường địa chỉ với nhãn.](images/line-check/do-lien-ket-truong-dia-chi-voi.png)
- ✓ Thông báo kết quả cho trình đọc màn hình khi kiểm tra xong. ![Nên: Thông báo kết quả cho trình đọc màn hình khi kiểm tra xong.](images/line-check/do-thong-bao-ket-qua-cho-trinh.png)
- ✓ Hiện tốc độ và tình trạng khả dụng bằng chữ, không chỉ bằng icon hoặc màu. ![Nên: Hiện tốc độ và tình trạng khả dụng bằng chữ, không chỉ bằng icon hoặc màu.](images/line-check/do-hien-toc-do-va-tinh-trang.png)

## Pattern liên quan

- [Text input](oxu-comp-text-input.md)
- [Loading](oxu-comp-loading.md)
- [Empty state](oxu-comp-empty-state.md)
