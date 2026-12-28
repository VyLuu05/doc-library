---
title: Chips
category: Data display
description: Chips giúp nhập thông tin, chọn, lọc nội dung hoặc kích hoạt hành động: assist, filter, input và suggestion chip.
updatedAt: 2026-12-28
tags: [OXU, UI Components, Data display]
status: published
order: 162
series: Data display
---

## Tổng quan

Chips giúp người dùng nhập thông tin, chọn lựa, lọc nội dung hoặc kích hoạt hành động, để hoàn thành việc nhanh hơn.

## Biến thể

| Mục đích | Biến thể | Cách dùng |
| --- | --- | --- |
| Hành động | Assist chip | Đại diện cho hành động thông minh hoặc tự động, có thể trải qua nhiều ứng dụng. |
| Lọc | Filter chip | Dùng với tag hoặc từ mô tả để thu hẹp danh sách và kết quả tìm kiếm; là phương án thay thế segmented button và checkbox. Khi chọn, nhãn có dấu tick ở đầu. Dùng danh từ chỉ danh mục để mô tả kết quả; tránh nhãn phủ định như “Exclude images”. |
| Thông tin do người dùng tạo | Input chip | Đại diện cho từng mẩu thông tin riêng lẻ người dùng nhập vào. |
| Thông tin do sản phẩm tạo | Suggestion chip | Giúp thu hẹp ý định của người dùng bằng các gợi ý được tạo động. |

## Trạng thái

| Trạng thái | Mô tả |
| --- | --- |
| Default | Trạng thái đứng yên. |
| Hover | Con trỏ đang ở trên chip. |
| Focused | Focus ring nhìn thấy được khi tới bằng bàn phím. |
| Selected | Filter chip có dấu tick ở đầu. |
| Disabled | Chip không khả dụng. |

## Best practices

### Khi nào dùng

- ✓ Dùng chips cho lựa chọn theo ngữ cảnh, bổ sung. ![Nên: Dùng chips cho lựa chọn theo ngữ cảnh, bổ sung.](images/chips/do-dung-chips-cho-lua-chon-theo.png)
- ✓ Dùng chips cho lựa chọn theo việc, và button cho hành động tuyến tính, cố định. ![Nên: Dùng chips cho lựa chọn theo việc, và button cho hành động tuyến tính, cố định.](images/chips/do-dung-chips-cho-lua-chon-theo-viec.png)
- ✓ Dùng button cho bước cuối cùng của một việc. ![Nên: Dùng button cho bước cuối cùng của một việc.](images/chips/do-dung-button-cho-buoc-cuoi-cung.png)
- ✗ Thay hành động chính bằng chips. Hành động đưa người dùng tới bước sau hoặc bước trước luôn là button. ![Không nên: Thay hành động chính bằng chips. Hành động đưa người dùng tới bước sau hoặc bước trước luôn là button.](images/chips/dont-thay-hanh-dong-chinh-bang-chips.png)
- ✗ Dùng chips để hoàn thành hoặc chuyển tiếp một việc. ![Không nên: Dùng chips để hoàn thành hoặc chuyển tiếp một việc.](images/chips/dont-dung-chips-de-hoan-thanh-hoac.png)

### Bố cục

- ✓ Hiện chips thành một bộ và cho cuộn ngang khi thiếu chỗ. ![Nên: Hiện chips thành một bộ và cho cuộn ngang khi thiếu chỗ.](images/chips/do-hien-chips-thanh-mot-bo-va.png)
- ✗ Hiện một chip đứng một mình. ![Không nên: Hiện một chip đứng một mình.](images/chips/dont-hien-mot-chip-dung-mot-minh.png)

### Nhãn

- ✓ Giữ nhãn chip ngắn. ![Nên: Giữ nhãn chip ngắn.](images/chips/do-giu-nhan-chip-ngan.png)
- ✗ Dùng nhãn chip dài hơn 20 ký tự. ![Không nên: Dùng nhãn chip dài hơn 20 ký tự.](images/chips/dont-dung-nhan-chip-dai-hon-20.png)

### Accessibility

- ✓ Dùng được hoàn toàn bằng bàn phím (Tab để tới, Enter hoặc Space để kích hoạt) với focus ring nhìn thấy được. ![Nên: Dùng được hoàn toàn bằng bàn phím (Tab để tới, Enter hoặc Space để kích hoạt) với focus ring nhìn thấy được.](images/chips/do-dung-duoc-hoan-toan-bang-ban.png)
- ✓ Thông báo trạng thái đã chọn của filter chip (`aria-pressed` hoặc `aria-selected`). ![Nên: Thông báo trạng thái đã chọn của filter chip (aria-pressed hoặc aria-selected).](images/chips/do-thong-bao-trang-thai-da-chon.png)
- ✓ Chip bỏ được cần hành động bỏ có tên truy cập được. ![Nên: Chip bỏ được cần hành động bỏ có tên truy cập được.](images/chips/do-chip-bo-duoc-can-hanh-dong.png)

## Pattern liên quan

- [Tags](oxu-comp-tags.md)
- [Filter](oxu-comp-filter.md)
- [AI suggestions](oxu-ai-suggestions.md)
