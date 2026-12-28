---
title: Tags
category: Data display
description: Tags cho phép nhập, sắp xếp hoặc phân loại nội dung bằng từ khoá: filter tag và input tag.
updatedAt: 2026-12-28
tags: [OXU, UI Components, Data display]
status: published
order: 163
series: Data display
---

## Tổng quan

Tags cho phép người dùng nhập, sắp xếp hoặc phân loại nội dung bằng từ khoá. Dùng tags để sắp xếp và lọc metadata hỗ trợ, như danh mục, thuộc tính và chủ đề. Với tín hiệu quan trọng như trạng thái, mức ưu tiên hoặc quyền, hãy dùng semantic badge.

Hiện tags trong một **tag group** để bộ sưu tập luôn thẳng hàng, dễ lướt và nhất quán.

## Biến thể

| Biến thể | Cách dùng |
| --- | --- |
| Filter tags | Giúp thu hẹp dữ liệu theo một hoặc nhiều danh mục. Chọn mô hình chọn phù hợp: **chọn một** (chọn tag khác sẽ bỏ tag trước) hoặc **chọn nhiều** (chọn nhiều tag, chọn lại một tag để bỏ chọn). |
| Input tags | Biến thông tin người dùng nhập thành tag. Kèm hành động bỏ để người dùng dễ hoàn tác. |

## Trạng thái

| Trạng thái | Mô tả |
| --- | --- |
| Default | Trạng thái đứng yên. |
| Hover / Focused | Style hover và focus ring nhìn thấy được. |
| Selected | Filter tag đang được áp dụng. |
| Disabled | Tag không khả dụng. |

## Best practices

### Dùng đúng component

- ✓ Dùng tags cho metadata hỗ trợ: danh mục, thuộc tính, chủ đề. ![Nên: Dùng tags cho metadata hỗ trợ: danh mục, thuộc tính, chủ đề.](images/tags/do-dung-tags-cho-metadata-ho-tro.png)
- ✗ Dùng tags cho trạng thái, mức ưu tiên hoặc quyền; hãy dùng semantic badge. ![Không nên: Dùng tags cho trạng thái, mức ưu tiên hoặc quyền; hãy dùng semantic badge.](images/tags/dont-dung-tags-cho-trang-thai-muc.png)

### Accessibility

- ✓ Hành động bỏ cần tên truy cập được có kèm nhãn của tag. ![Nên: Hành động bỏ cần tên truy cập được có kèm nhãn của tag.](images/tags/do-hanh-dong-bo-can-ten-truy.png)
- ✓ Thông báo trạng thái đã chọn của filter tag. ![Nên: Thông báo trạng thái đã chọn của filter tag.](images/tags/do-thong-bao-trang-thai-da-chon.png)
- ✓ Dùng được hoàn toàn bằng bàn phím (Tab để tới, Enter hoặc Space để kích hoạt) với focus ring nhìn thấy được. ![Nên: Dùng được hoàn toàn bằng bàn phím (Tab để tới, Enter hoặc Space để kích hoạt) với focus ring nhìn thấy được.](images/tags/do-dung-duoc-hoan-toan-bang-ban.png)

## Pattern liên quan

- [Tag input](oxu-forms-tag-input.md)
- [Badge](oxu-comp-badge.md)
- [Chips](oxu-comp-chips.md)
