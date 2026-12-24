---
title: Tag input
category: Forms
description: Tag input cho phép gõ từ khoá tự do rồi biến chúng thành tag có thể xoá.
updatedAt: 2026-12-24
tags: [OXU, Forms, User flow]
status: published
order: 35
series: Forms
---

## Tổng quan

Tag input cho phép gõ **từ khoá tự do** rồi biến chúng thành tag có thể xoá. Dùng cho nhãn, kỹ năng, người nhận hoặc từ khoá, khi giá trị không đến từ một danh sách cố định.

## Khi nào dùng

### Nên dùng khi

- ✓ Từ khoá tự do do người dùng tạo, như nhãn hoặc kỹ năng.
- ✓ Người nhận email hoặc các danh sách giá trị ngắn khác.
- ✓ Từ khoá tìm kiếm kết hợp nhiều từ.

### Không nên dùng khi

- ✗ Chọn từ danh sách cố định: dùng Multi-select input.
- ✗ Chỉ một giá trị: dùng text input.
- ✗ Chữ dài hoặc cả câu: dùng text area.

## Best practices

### Content & usability

- ✓ Tạo tag khi nhấn Enter hoặc dấu phẩy. ![Nên: Tạo tag khi nhấn Enter hoặc dấu phẩy.](images/tag-input/do-tao-tag-khi-nhan-enter-hoac.png)
- ✓ Gợi ý tag đã có khi người dùng gõ. ![Nên: Gợi ý tag đã có khi người dùng gõ.](images/tag-input/do-goi-y-tag-da-co-khi.png)
- ✓ Hiện giới hạn từ đầu, như số tag hoặc số ký tự tối đa. ![Nên: Hiện giới hạn từ đầu, như số tag hoặc số ký tự tối đa.](images/tag-input/do-hien-gioi-han-tu-dau-nhu.png)
- ✗ Tạo tag trùng lặp. ![Không nên: Tạo tag trùng lặp.](images/tag-input/dont-tao-tag-trung-lap.png)
- ✗ Tự ý thay đổi những gì người dùng đã gõ. ![Không nên: Tự ý thay đổi những gì người dùng đã gõ.](images/tag-input/dont-tu-y-thay-doi-nhung-gi.png)
- ✗ Cho phép tag rỗng. ![Không nên: Cho phép tag rỗng.](images/tag-input/dont-cho-phep-tag-rong.png)

### Accessibility

- ✓ Gắn nhãn cho input và thông báo tag được thêm hoặc xoá bằng live region. ![Nên: Gắn nhãn cho input và thông báo tag được thêm hoặc xoá bằng live region.](images/tag-input/do-gan-nhan-cho-input-va-thong.png)
- ✓ Mỗi nút xoá có nhãn như "Remove tag: Design". ![Nên: Mỗi nút xoá có nhãn như "Remove tag: Design".](images/tag-input/do-moi-nut-xoa-co-nhan-nhu.png)
- ✓ Backspace xoá tag cuối khi ô nhập đang trống. ![Nên: Backspace xoá tag cuối khi ô nhập đang trống.](images/tag-input/do-backspace-xoa-tag-cuoi-khi-o.png)
- ✗ Chỉ cho thao tác với tag bằng chuột. Ẩn tag với trình đọc màn hình. ![Không nên: Chỉ cho thao tác với tag bằng chuột. Ẩn tag với trình đọc màn hình.](images/tag-input/dont-chi-cho-thao-tac-voi-tag.png)

### Visual design

- ✓ Chip đồng nhất, có icon xoá (×) rõ ràng. ![Nên: Chip đồng nhất, có icon xoá (×) rõ ràng.](images/tag-input/do-chip-dong-nhat-co-icon-xoa.png)
- ✓ Tag không hợp lệ có style lỗi và thông báo. ![Nên: Tag không hợp lệ có style lỗi và thông báo.](images/tag-input/do-tag-khong-hop-le-co-style.png)
- ✗ Chỉ dùng màu để báo tag không hợp lệ. ![Không nên: Chỉ dùng màu để báo tag không hợp lệ.](images/tag-input/dont-chi-dung-mau-de-bao-tag.png)
- ✗ Thu nhỏ nút xoá dưới kích thước chạm. ![Không nên: Thu nhỏ nút xoá dưới kích thước chạm.](images/tag-input/dont-thu-nho-nut-xoa-duoi-kich.png)

### Layout & positioning

- ✓ Tag xuống dòng bên trong trường nhập. ![Nên: Tag xuống dòng bên trong trường nhập.](images/tag-input/do-tag-xuong-dong-ben-trong-truong.png)
- ✓ Gợi ý hiện dưới input. ![Nên: Gợi ý hiện dưới input.](images/tag-input/do-goi-y-hien-duoi-input.png)
- ✓ Đặt chiều cao tối đa và cho cuộn khi có nhiều tag. ![Nên: Đặt chiều cao tối đa và cho cuộn khi có nhiều tag.](images/tag-input/do-dat-chieu-cao-toi-da-va.png)
- ✗ Để trường nhập cao mãi không giới hạn. ![Không nên: Để trường nhập cao mãi không giới hạn.](images/tag-input/dont-de-truong-nhap-cao-mai-khong.png)
- ✗ Đặt tag bên ngoài trường mà không có liên kết rõ ràng. ![Không nên: Đặt tag bên ngoài trường mà không có liên kết rõ ràng.](images/tag-input/dont-dat-tag-ben-ngoai-truong-ma.png)

## Pattern liên quan

- [Multi-select input](oxu-forms-multi-select-input.md)
- [Search field](oxu-forms-search-field.md)
- [File input](oxu-forms-file-input.md)
