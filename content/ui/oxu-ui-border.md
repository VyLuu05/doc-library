---
title: Border
category: UI Foundation
description: Độ dày, màu viền theo trạng thái và quy tắc dùng viền liền, viền nét đứt trong OXU.
updatedAt: 2026-12-31
tags: [OXU, UI Foundation]
status: published
order: 14
series: UI Foundation
---

## Tổng quan

Viền dùng để tách vùng và bao quanh control. Figma dùng viền **1 px** màu `#E8EBED` (color style `Main-color/line-color`) cho header, sidebar và card.

## Giá trị viền

| Dùng cho | Giá trị | Vị trí |
| --- | --- | --- |
| Độ dày mặc định | 1 px | Đường phân cách, card, ô nhập, ô bảng, vùng bố cục. |
| Độ dày đậm | 2 px | Card đã chọn, tab đang mở, vùng thả file của file uploader khi hover. |
| Màu mặc định | `#E8EBED` Gray 100 | Đường phân cách và viền bố cục. |
| Màu ô nhập | `#B2BBC4` Gray 200 | Viền input, select, checkbox và radio khi đứng yên. |
| Màu hover | `#8E9BA8` Gray 300 | Ô nhập và card outlined khi hover. |
| Màu đã chọn | `#026EEE` Blue 500 | Control đã chọn và đang focus. |
| Màu lỗi | `#DC2626` Red 500 | Trường bị lỗi. |

## Best practices

### Kiểu viền

- ✓ Dùng viền **liền** trong UI. ![Nên: Dùng viền liền trong UI.](images/border/do-dung-vien-lien-trong-ui.png)
- ✗ Dùng viền nét đứt ngoài vùng thả file (dropzone) và placeholder trống. ![Không nên: Dùng viền nét đứt ngoài vùng thả file (dropzone) và placeholder trống.](images/border/dont-dung-vien-net-dut-ngoai-vung.png)

### Kết hợp

- ✗ Dùng cùng lúc viền và shadow đậm trên cùng một card. ![Không nên: Dùng cùng lúc viền và shadow đậm trên cùng một card.](images/border/dont-dung-cung-luc-vien-va-shadow.png)

## Pattern liên quan

- [Elevation và shadow](oxu-ui-elevation.md)
- [Focus](oxu-ui-focus.md)
- [Color](oxu-ui-color.md)
