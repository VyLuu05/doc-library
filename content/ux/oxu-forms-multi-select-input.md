---
title: Multi-select input
category: Forms
description: Multi-select input cho phép chọn nhiều giá trị có sẵn từ một danh sách được kiểm soát.
updatedAt: 2026-12-24
tags: [OXU, Forms, User flow]
status: published
order: 33
series: Forms
---

## Tổng quan

Multi-select input cho phép chọn **nhiều giá trị có sẵn** từ một danh sách được kiểm soát. Các mục đã chọn thường hiện thành tag hoặc chip có thể xoá, các lựa chọn còn lại nằm trong dropdown.

## Khi nào dùng

### Nên dùng khi

- ✓ **Gán category và tag:** gắn tag, nhãn hoặc danh mục cho nội dung.
- ✓ **Quản lý quyền và vai trò:** chọn nhiều vai trò cho một người dùng.
- ✓ **Bảng lọc:** áp dụng nhiều bộ lọc cùng lúc.
- ✓ **Chọn người nhận:** chọn nhiều người nhận email từ danh bạ.
- ✓ **Chọn tính năng:** cấu hình module nào được bật.

### Không nên dùng khi

- ✗ **Chữ tự do có gợi ý:** dùng Autocomplete.
- ✗ **Chọn một giá trị trong danh sách nhỏ:** dùng Select/Dropdown hoặc Radio group.
- ✗ **Lựa chọn có/không:** dùng Checkbox.
- ✗ **Danh sách rất lớn (hơn 1000 mục):** dùng danh sách ảo hoá hoặc cách tìm kiếm trước.

## Best practices

### Content & usability

- ✓ Hiện mục đã chọn thành tag có thể xoá. ![Nên: Hiện mục đã chọn thành tag có thể xoá.](images/multi-select-input/do-hien-muc-da-chon-thanh-tag.png)
- ✓ Thêm ô tìm khi có hơn 10 lựa chọn. ![Nên: Thêm ô tìm khi có hơn 10 lựa chọn.](images/multi-select-input/do-them-o-tim-khi-co-hon.png)
- ✓ Có Select all khi người dùng hay chọn hàng loạt. ![Nên: Có Select all khi người dùng hay chọn hàng loạt.](images/multi-select-input/do-co-select-all-khi-nguoi-dung.png)
- ✓ Hiện số lượng đã chọn với danh sách dài. ![Nên: Hiện số lượng đã chọn với danh sách dài.](images/multi-select-input/do-hien-so-luong-da-chon-voi.png)
- ✓ Xoá tag ngay khi bấm ×. ![Nên: Xoá tag ngay khi bấm ×.](images/multi-select-input/do-xoa-tag-ngay-khi-bam.png)
- ✓ Backspace xoá tag cuối khi ô tìm đang trống. ![Nên: Backspace xoá tag cuối khi ô tìm đang trống.](images/multi-select-input/do-backspace-xoa-tag-cuoi-khi-o.png)
- ✓ Làm nổi lựa chọn đang focus trong dropdown. ![Nên: Làm nổi lựa chọn đang focus trong dropdown.](images/multi-select-input/do-lam-noi-lua-chon-dang-focus.png)
- ✓ Đóng dropdown khi bấm ra ngoài hoặc nhấn Escape. ![Nên: Đóng dropdown khi bấm ra ngoài hoặc nhấn Escape.](images/multi-select-input/do-dong-dropdown-khi-bam-ra-ngoai.png)
- ✗ Dùng `<select multiple>` (Ctrl+click rất khó dùng). ![Không nên: Dùng <select multiple> (Ctrl+click rất khó dùng).](images/multi-select-input/dont-dung-select-multiple-ctrl-click-rat.png)
- ✗ Bỏ ô tìm với danh sách hơn 10 mục. ![Không nên: Bỏ ô tìm với danh sách hơn 10 mục.](images/multi-select-input/dont-bo-o-tim-voi-danh-sach.png)
- ✗ Chặn bỏ chọn mà không hướng dẫn rõ. ![Không nên: Chặn bỏ chọn mà không hướng dẫn rõ.](images/multi-select-input/dont-chan-bo-chon-ma-khong-huong.png)
- ✗ Đóng dropdown sau mỗi lần chọn. ![Không nên: Đóng dropdown sau mỗi lần chọn.](images/multi-select-input/dont-dong-dropdown-sau-moi-lan-chon.png)
- ✗ Hiện hơn năm tag (dùng badge "+N" cho phần dư). ![Không nên: Hiện hơn năm tag (dùng badge "+N" cho phần dư).](images/multi-select-input/dont-hien-hon-nam-tag-dung-badge.png)

### Accessibility

- ✓ Input là combobox với đúng các ARIA state. ![Nên: Input là combobox với đúng các ARIA state.](images/multi-select-input/do-input-la-combobox-voi-dung-cac.png)
- ✓ Dropdown là listbox cho phép chọn nhiều. ![Nên: Dropdown là listbox cho phép chọn nhiều.](images/multi-select-input/do-dropdown-la-listbox-cho-phep-chon.png)
- ✓ Mỗi lựa chọn có `aria-selected`. ![Nên: Mỗi lựa chọn có aria-selected.](images/multi-select-input/do-moi-lua-chon-co-aria-selected.png)
- ✓ Theo dõi focus bằng `aria-activedescendant`. ![Nên: Theo dõi focus bằng aria-activedescendant.](images/multi-select-input/do-theo-doi-focus-bang-aria-activedescendant.png)
- ✓ Thông báo thay đổi lựa chọn bằng `aria-live`. ![Nên: Thông báo thay đổi lựa chọn bằng aria-live.](images/multi-select-input/do-thong-bao-thay-doi-lua-chon.png)
- ✗ Ẩn tag đã chọn với trình đọc màn hình. ![Không nên: Ẩn tag đã chọn với trình đọc màn hình.](images/multi-select-input/dont-an-tag-da-chon-voi-trinh.png)
- ✗ Bỏ `aria-selected` trên các lựa chọn. ![Không nên: Bỏ aria-selected trên các lựa chọn.](images/multi-select-input/dont-bo-aria-selected-tren-cac-lua.png)
- ✗ Chỉ thể hiện trạng thái chọn bằng hình ảnh. ![Không nên: Chỉ thể hiện trạng thái chọn bằng hình ảnh.](images/multi-select-input/dont-chi-the-hien-trang-thai-chon.png)

### Visual design

- ✓ Tag rõ ràng, tương phản cao. ![Nên: Tag rõ ràng, tương phản cao.](images/multi-select-input/do-tag-ro-rang-tuong-phan-cao.png)
- ✓ Lựa chọn đã chọn có dấu tick nhẹ. ![Nên: Lựa chọn đã chọn có dấu tick nhẹ.](images/multi-select-input/do-lua-chon-da-chon-co-dau.png)
- ✓ Trạng thái đã chọn khác biệt rõ. ![Nên: Trạng thái đã chọn khác biệt rõ.](images/multi-select-input/do-trang-thai-da-chon-khac-biet.png)
- ✓ Màu của tag và dropdown thống nhất. ![Nên: Màu của tag và dropdown thống nhất.](images/multi-select-input/do-mau-cua-tag-va-dropdown-thong.png)
- ✗ Thu nhỏ nút xoá dưới kích thước chạm. ![Không nên: Thu nhỏ nút xoá dưới kích thước chạm.](images/multi-select-input/dont-thu-nho-nut-xoa-duoi-kich.png)
- ✗ Chỉ dùng màu để thể hiện đã chọn. ![Không nên: Chỉ dùng màu để thể hiện đã chọn.](images/multi-select-input/dont-chi-dung-mau-de-the-hien.png)
- ✗ Tag quá nặng nề về thị giác. ![Không nên: Tag quá nặng nề về thị giác.](images/multi-select-input/dont-tag-qua-nang-ne-ve-thi.png)

### Layout & positioning

- ✓ Tag tự xuống dòng khi chọn thêm. ![Nên: Tag tự xuống dòng khi chọn thêm.](images/multi-select-input/do-tag-tu-xuong-dong-khi-chon.png)
- ✓ Dropdown căn dưới input. ![Nên: Dropdown căn dưới input.](images/multi-select-input/do-dropdown-can-duoi-input.png)
- ✓ Lật dropdown lên trên để không tràn màn hình. ![Nên: Lật dropdown lên trên để không tràn màn hình.](images/multi-select-input/do-lat-dropdown-len-tren-de-khong.png)
- ✓ Dùng bottom sheet trên mobile. ![Nên: Dùng bottom sheet trên mobile.](images/multi-select-input/do-dung-bottom-sheet-tren-mobile.png)
- ✗ Để vùng tag cao mãi không có giới hạn. ![Không nên: Để vùng tag cao mãi không có giới hạn.](images/multi-select-input/dont-de-vung-tag-cao-mai-khong.png)
- ✗ Hiện dropdown thành danh sách ngang. ![Không nên: Hiện dropdown thành danh sách ngang.](images/multi-select-input/dont-hien-dropdown-thanh-danh-sach-ngang.png)

## Pattern liên quan

- [Tag input](oxu-forms-tag-input.md)
- [Search field](oxu-forms-search-field.md)
- [Date input](oxu-forms-date-input.md)
