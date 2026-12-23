---
title: Tooltips
category: Overlays
description: Tooltip giải thích thành phần hoặc chức năng UI, hiện khi hover, focus hoặc chạm; plain và rich tooltip.
updatedAt: 2026-12-23
tags: [OXU, UI Components, Overlays]
status: published
order: 152
series: Overlays
---

## Tổng quan

Tooltip giải thích các thành phần hoặc chức năng của UI. Tooltip hiện khi người dùng hover, focus hoặc chạm vào một thành phần.

## Biến thể

| Biến thể | Cách dùng |
| --- | --- |
| Plain tooltip | Nhãn ngắn cho thành phần không có chữ hiển thị, như icon button. |
| Rich tooltip | Ngữ cảnh dài hơn, có thể kèm subhead, button hoặc link. Dùng cho định nghĩa hoặc giải thích dài hơn. |

## Trạng thái

| Trạng thái | Mô tả |
| --- | --- |
| Hidden | Trạng thái mặc định. |
| Visible | Hiện khi hover, focus bàn phím hoặc chạm; ẩn khi con trỏ hoặc focus rời đi, hoặc khi nhấn Esc. |

## Best practices

### Khi nào dùng

- ✓ Dùng tooltip trên icon button để hiện nhãn của button.
- ✓ Dùng tooltip cho ngữ cảnh hữu ích nhưng không quan trọng, như phím tắt.
- ✓ Khi buộc phải cắt chữ, hiện đầy đủ nội dung trong tooltip.
- ✓ Chỉ dùng tooltip trên thành phần tương tác, như button, link và mục menu.
- ✗ Thêm tooltip cho button có nhãn khi hành động đã rõ ràng.
- ✗ Dùng tooltip trên thành phần không tương tác, như badge.
- ✗ Dùng tooltip trên button bị vô hiệu; hãy giải thích lý do hành động không khả dụng ở chỗ khác.

### Thông tin quan trọng

- ✓ Hiện thông tin quan trọng trực tiếp trên UI để luôn nhìn thấy.
- ✓ Với yêu cầu nhập liệu, dùng thông báo validation hoặc hướng dẫn trên màn hình thay vì tooltip.
- ✗ Giấu thông tin người dùng cần để hoàn thành việc trong tooltip.
- ✗ Dùng tooltip làm nơi duy nhất chứa thông tin quan trọng.
- ✗ Cắt chữ mà không cho người dùng cách đọc đầy đủ.

### Nội dung và vị trí

- ✓ Giữ nội dung tooltip ngắn, đầy đủ thông tin, trong giới hạn ký tự.
- ✓ Đặt tooltip sao cho các thành phần quan trọng vẫn nhìn thấy được.
- ✗ Dùng tooltip cho nội dung dài hơn 150 ký tự; hãy dùng dialog cho mô tả chi tiết.
- ✗ Để tooltip che các thành phần quan trọng.

Lưu ý: trang Menu trên Confluence gợi ý thêm tooltip giải thích lý do cho mục menu bị vô hiệu, trong khi trang này nói không dùng tooltip trên button bị vô hiệu.

### Accessibility

- ✓ Hiện tooltip cả khi focus bàn phím lẫn khi hover, và ẩn bằng Esc.
- ✓ Liên kết tooltip với thành phần bằng `aria-describedby`.

## Pattern liên quan

- [Popover](oxu-content-popover.md)
- [Button](oxu-comp-button.md)
- [Menu](oxu-comp-menu.md)
