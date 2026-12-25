---
title: Tooltips
category: Overlays
description: Tooltip giải thích thành phần hoặc chức năng UI, hiện khi hover, focus hoặc chạm; plain và rich tooltip.
updatedAt: 2026-12-25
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

- ✓ Dùng tooltip trên icon button để hiện nhãn của button. ![Nên: Dùng tooltip trên icon button để hiện nhãn của button.](images/tooltips/do-dung-tooltip-tren-icon-button-de.png)
- ✓ Dùng tooltip cho ngữ cảnh hữu ích nhưng không quan trọng, như phím tắt. ![Nên: Dùng tooltip cho ngữ cảnh hữu ích nhưng không quan trọng, như phím tắt.](images/tooltips/do-dung-tooltip-cho-ngu-canh-huu.png)
- ✓ Khi buộc phải cắt chữ, hiện đầy đủ nội dung trong tooltip. ![Nên: Khi buộc phải cắt chữ, hiện đầy đủ nội dung trong tooltip.](images/tooltips/do-khi-buoc-phai-cat-chu-hien.png)
- ✓ Chỉ dùng tooltip trên thành phần tương tác, như button, link và mục menu. ![Nên: Chỉ dùng tooltip trên thành phần tương tác, như button, link và mục menu.](images/tooltips/do-chi-dung-tooltip-tren-thanh-phan.png)
- ✗ Thêm tooltip cho button có nhãn khi hành động đã rõ ràng. ![Không nên: Thêm tooltip cho button có nhãn khi hành động đã rõ ràng.](images/tooltips/dont-them-tooltip-cho-button-co-nhan.png)
- ✗ Dùng tooltip trên thành phần không tương tác, như badge. ![Không nên: Dùng tooltip trên thành phần không tương tác, như badge.](images/tooltips/dont-dung-tooltip-tren-thanh-phan-khong.png)
- ✗ Dùng tooltip trên button bị vô hiệu; hãy giải thích lý do hành động không khả dụng ở chỗ khác. ![Không nên: Dùng tooltip trên button bị vô hiệu; hãy giải thích lý do hành động không khả dụng ở chỗ khác.](images/tooltips/dont-dung-tooltip-tren-button-bi-vo.png)

### Thông tin quan trọng

- ✓ Hiện thông tin quan trọng trực tiếp trên UI để luôn nhìn thấy. ![Nên: Hiện thông tin quan trọng trực tiếp trên UI để luôn nhìn thấy.](images/tooltips/do-hien-thong-tin-quan-trong-truc.png)
- ✓ Với yêu cầu nhập liệu, dùng thông báo validation hoặc hướng dẫn trên màn hình thay vì tooltip. ![Nên: Với yêu cầu nhập liệu, dùng thông báo validation hoặc hướng dẫn trên màn hình thay vì tooltip.](images/tooltips/do-voi-yeu-cau-nhap-lieu-dung.png)
- ✗ Giấu thông tin người dùng cần để hoàn thành việc trong tooltip. ![Không nên: Giấu thông tin người dùng cần để hoàn thành việc trong tooltip.](images/tooltips/dont-giau-thong-tin-nguoi-dung-can.png)
- ✗ Dùng tooltip làm nơi duy nhất chứa thông tin quan trọng. ![Không nên: Dùng tooltip làm nơi duy nhất chứa thông tin quan trọng.](images/tooltips/dont-dung-tooltip-lam-noi-duy-nhat.png)
- ✗ Cắt chữ mà không cho người dùng cách đọc đầy đủ. ![Không nên: Cắt chữ mà không cho người dùng cách đọc đầy đủ.](images/tooltips/dont-cat-chu-ma-khong-cho-nguoi.png)

### Nội dung và vị trí

- ✓ Giữ nội dung tooltip ngắn, đầy đủ thông tin, trong giới hạn ký tự. ![Nên: Giữ nội dung tooltip ngắn, đầy đủ thông tin, trong giới hạn ký tự.](images/tooltips/do-giu-noi-dung-tooltip-ngan-day.png)
- ✓ Đặt tooltip sao cho các thành phần quan trọng vẫn nhìn thấy được. ![Nên: Đặt tooltip sao cho các thành phần quan trọng vẫn nhìn thấy được.](images/tooltips/do-dat-tooltip-sao-cho-cac-thanh.png)
- ✗ Dùng tooltip cho nội dung dài hơn 150 ký tự; hãy dùng dialog cho mô tả chi tiết. ![Không nên: Dùng tooltip cho nội dung dài hơn 150 ký tự; hãy dùng dialog cho mô tả chi tiết.](images/tooltips/dont-dung-tooltip-cho-noi-dung-dai.png)
- ✗ Để tooltip che các thành phần quan trọng. ![Không nên: Để tooltip che các thành phần quan trọng.](images/tooltips/dont-de-tooltip-che-cac-thanh-phan.png)

Lưu ý: trang Menu trên Confluence gợi ý thêm tooltip giải thích lý do cho mục menu bị vô hiệu, trong khi trang này nói không dùng tooltip trên button bị vô hiệu.

### Accessibility

- ✓ Hiện tooltip cả khi focus bàn phím lẫn khi hover, và ẩn bằng Esc. ![Nên: Hiện tooltip cả khi focus bàn phím lẫn khi hover, và ẩn bằng Esc.](images/tooltips/do-hien-tooltip-ca-khi-focus-ban.png)
- ✓ Liên kết tooltip với thành phần bằng `aria-describedby`. ![Nên: Liên kết tooltip với thành phần bằng aria-describedby.](images/tooltips/do-lien-ket-tooltip-voi-thanh-phan.png)

## Pattern liên quan

- [Popover](oxu-content-popover.md)
- [Button](oxu-comp-button.md)
- [Menu](oxu-comp-menu.md)
