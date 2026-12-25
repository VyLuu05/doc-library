---
title: Dropdown
category: Form controls
description: Dropdown là danh sách để chọn một hoặc nhiều lựa chọn, dùng cho form và lọc nội dung.
updatedAt: 2026-12-25
tags: [OXU, UI Components, Form controls]
status: published
order: 114
series: Form controls
---

## Tổng quan

Dropdown là danh sách để người dùng chọn một hoặc nhiều lựa chọn. Dropdown dùng để nhận dữ liệu trong form và để lọc nội dung.

## Biến thể

| Biến thể | Cách dùng |
| --- | --- |
| Single selection | Người dùng chọn một lựa chọn trong danh sách. |
| Multiple selection | Người dùng chọn một hoặc nhiều lựa chọn. Các lựa chọn đã chọn hiện thành tag trong trường và bỏ được bằng icon xoá. |

## Trạng thái

| Trạng thái | Mô tả |
| --- | --- |
| Default | Đang đóng, hiện nhãn hoặc placeholder. |
| Hover | Con trỏ đang ở trên trường. |
| Focused | Focus ring nhìn thấy được. |
| Open | Danh sách lựa chọn đang hiện. |
| Selected | Hiện giá trị đã chọn, hoặc các tag với multi-select. |
| Error | Lựa chọn không hợp lệ hoặc còn thiếu. |
| Disabled | Dropdown không khả dụng. |

## Cách dùng

Với danh sách dài, bắt đầu cuộn sau lựa chọn thứ sáu. Có thể điều chỉnh theo trường hợp, nhưng luôn hiện khoảng 50% lựa chọn cuối cùng để báo hiệu còn nội dung bên dưới.

## Best practices

### Khi nào dùng

- ✓ Dùng dropdown cho danh sách lựa chọn dài hoặc khi thiếu chỗ. ![Nên: Dùng dropdown cho danh sách lựa chọn dài hoặc khi thiếu chỗ.](images/dropdown/do-dung-dropdown-cho-danh-sach-lua.png)
- ✗ Dùng dropdown cho chỉ hai lựa chọn; hãy dùng radio button. ![Không nên: Dùng dropdown cho chỉ hai lựa chọn; hãy dùng radio button.](images/dropdown/dont-dung-dropdown-cho-chi-hai-lua.png)
- ✗ Trộn dropdown single-select và multi-select trong cùng một nhóm. ![Không nên: Trộn dropdown single-select và multi-select trong cùng một nhóm.](images/dropdown/dont-tron-dropdown-single-select-va-multi.png)

### Bố cục

- ✓ Canh khung trường theo grid. ![Nên: Canh khung trường theo grid.](images/dropdown/do-canh-khung-truong-theo-grid.png)
- ✓ Giữ 32 px giữa các dropdown để có chỗ cho helper text và thông báo lỗi. ![Nên: Giữ 32 px giữa các dropdown để có chỗ cho helper text và thông báo lỗi.](images/dropdown/do-giu-32-px-giua-cac-dropdown.png)
- ✗ Để trường hoặc chữ trong trường phá vỡ canh lề grid. ![Không nên: Để trường hoặc chữ trong trường phá vỡ canh lề grid.](images/dropdown/dont-de-truong-hoac-chu-trong-truong.png)

### Nội dung

- ✓ Dùng nhãn rõ ràng mô tả các lựa chọn có sẵn. ![Nên: Dùng nhãn rõ ràng mô tả các lựa chọn có sẵn.](images/dropdown/do-dung-nhan-ro-rang-mo-ta.png)
- ✓ Dùng helper text cho hướng dẫn không quan trọng. ![Nên: Dùng helper text cho hướng dẫn không quan trọng.](images/dropdown/do-dung-helper-text-cho-huong-dan.png)
- ✓ Giữ nhãn lựa chọn ngắn để tránh xuống dòng. ![Nên: Giữ nhãn lựa chọn ngắn để tránh xuống dòng.](images/dropdown/do-giu-nhan-lua-chon-ngan-de.png)
- ✗ Dùng nhãn, helper text hoặc thông báo lỗi dài hoặc bị cắt. ![Không nên: Dùng nhãn, helper text hoặc thông báo lỗi dài hoặc bị cắt.](images/dropdown/dont-dung-nhan-helper-text-hoac-thong.png)
- ✗ Cắt chữ của lựa chọn; làm dropdown đủ rộng để hiện đầy đủ. ![Không nên: Cắt chữ của lựa chọn; làm dropdown đủ rộng để hiện đầy đủ.](images/dropdown/dont-cat-chu-cua-lua-chon-lam.png)

### Accessibility

- ✓ Liên kết nhãn với trường. ![Nên: Liên kết nhãn với trường.](images/dropdown/do-lien-ket-nhan-voi-truong.png)
- ✓ Hỗ trợ phím mũi tên để di chuyển qua các lựa chọn, Enter để chọn và Esc để đóng. ![Nên: Hỗ trợ phím mũi tên để di chuyển qua các lựa chọn, Enter để chọn và Esc để đóng.](images/dropdown/do-ho-tro-phim-mui-ten-de.png)
- ✓ Thông báo giá trị đã chọn và số mục đã chọn với multi-select. ![Nên: Thông báo giá trị đã chọn và số mục đã chọn với multi-select.](images/dropdown/do-thong-bao-gia-tri-da-chon.png)
- ✓ Liên kết helper text và thông báo lỗi với trường. ![Nên: Liên kết helper text và thông báo lỗi với trường.](images/dropdown/do-lien-ket-helper-text-va-thong.png)

## Pattern liên quan

- [Multi-select input](oxu-forms-multi-select-input.md)
- [Radio Button](oxu-comp-radio-button.md)
- [Text input](oxu-comp-text-input.md)
