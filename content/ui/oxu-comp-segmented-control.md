---
title: Segmented Control
category: Actions
description: Segmented Control cho phép chuyển giữa các view thay thế của cùng một nội dung, với 2–5 lựa chọn ngang hàng.
updatedAt: 2026-12-24
tags: [OXU, UI Components, Actions]
status: published
order: 102
series: Actions
---

## Tổng quan

Segmented Control cho phép người dùng chuyển giữa các view thay thế của những nội dung liên quan chặt chẽ với nhau. Control nhóm **2–5 lựa chọn ngang hàng**, mỗi lúc chỉ một segment được chọn.

## Biến thể

Component này chỉ có một biến thể mặc định.

## Trạng thái

| Trạng thái | Mô tả |
| --- | --- |
| Default | Segment chưa được chọn. |
| Hover / Focused | Style hover và focus ring nhìn thấy được. |
| Active | Segment đang được chọn. |
| Disabled | Segment không khả dụng. |

## Best practices

### Lựa chọn

- ✓ Chỉ giữ một segment được chọn mỗi lúc. ![Nên: Chỉ giữ một segment được chọn mỗi lúc.](images/segmented-control/do-chi-giu-mot-segment-duoc-chon.png)
- ✓ Dùng cho các view liên quan chặt chẽ của cùng một nội dung. ![Nên: Dùng cho các view liên quan chặt chẽ của cùng một nội dung.](images/segmented-control/do-dung-cho-cac-view-lien-quan.png)
- ✓ Giữ độ dài nhãn tương đương nhau. ![Nên: Giữ độ dài nhãn tương đương nhau.](images/segmented-control/do-giu-do-dai-nhan-tuong-duong.png)
- ✗ Cho phép nhiều segment được chọn cùng lúc. ![Không nên: Cho phép nhiều segment được chọn cùng lúc.](images/segmented-control/dont-cho-phep-nhieu-segment-duoc-chon.png)
- ✗ Dùng quá 5 segment; trên mobile dùng ít hơn. ![Không nên: Dùng quá 5 segment; trên mobile dùng ít hơn.](images/segmented-control/dont-dung-qua-5-segment-tren-mobile.png)

### Dùng đúng component

- ✗ Dùng để điều hướng giữa các section không liên quan; hãy dùng Tabs. ![Không nên: Dùng để điều hướng giữa các section không liên quan; hãy dùng Tabs.](images/segmented-control/dont-dung-de-dieu-huong-giua-cac.png)
- ✗ Dùng thay cho radio button trong form. ![Không nên: Dùng thay cho radio button trong form.](images/segmented-control/dont-dung-thay-cho-radio-button-trong.png)

### Accessibility

- ✓ Thông báo segment đang chọn (`aria-pressed` hoặc `aria-selected`). ![Nên: Thông báo segment đang chọn (aria-pressed hoặc aria-selected).](images/segmented-control/do-thong-bao-segment-dang-chon-aria.png)
- ✓ Phím mũi tên di chuyển giữa các segment. ![Nên: Phím mũi tên di chuyển giữa các segment.](images/segmented-control/do-phim-mui-ten-di-chuyen-giua.png)
- ✓ Dùng được hoàn toàn bằng bàn phím (Tab để tới, Enter hoặc Space để kích hoạt) với focus ring nhìn thấy được. ![Nên: Dùng được hoàn toàn bằng bàn phím (Tab để tới, Enter hoặc Space để kích hoạt) với focus ring nhìn thấy được.](images/segmented-control/do-dung-duoc-hoan-toan-bang-ban.png)

## Pattern liên quan

- [Button](oxu-comp-button.md)
- [Tabs](oxu-comp-tabs.md)
- [Radio Button](oxu-comp-radio-button.md)
