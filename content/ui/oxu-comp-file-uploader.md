---
title: File Uploader
category: Form controls
description: File Uploader cho phép tải file lên, bằng vùng kéo thả trên desktop hoặc button trên mobile.
updatedAt: 2026-12-25
tags: [OXU, UI Components, Form controls]
status: published
order: 120
series: Form controls
---

## Tổng quan

File uploader cho phép người dùng tải file của mình lên, thường gặp nhất trong form. Người dùng có thể kéo thả file hoặc duyệt để chọn file.

## Biến thể

| Biến thể | Cách dùng |
| --- | --- |
| Drag-and-drop uploader | Vùng thả (dropzone) kèm nút Choose file. Khuyến nghị trên desktop. Người dùng kéo một hoặc nhiều file vào vùng thả để bắt đầu tải lên, hoặc chọn Choose file để mở trình chọn file. |
| Button uploader | Primary hoặc secondary button mở trình chọn file cho một hoặc nhiều file. Khuyến nghị trên mobile. Dùng secondary nếu trang hoặc form đã có primary button. |

## Trạng thái

| Trạng thái | Mô tả |
| --- | --- |
| Default | Vùng thả hoặc button đã sẵn sàng. |
| Hover / Drag over | Viền dày hơn và có màu cho thấy vùng thả sẵn sàng nhận file. |
| Uploading | Hiện tiến độ của từng file. |
| Uploaded | Hiện tên file kèm hành động xoá. |
| Error | File tải lỗi hoặc không đúng giới hạn dung lượng hay loại file; giải thích lý do. |
| Disabled | Không tải lên được. |

## Best practices

### Hành vi

- ✓ Cho phép một hoặc nhiều file, tuỳ theo việc cần làm. ![Nên: Cho phép một hoặc nhiều file, tuỳ theo việc cần làm.](images/file-uploader/do-cho-phep-mot-hoac-nhieu-file.png)
- ✓ Dùng kéo thả trên desktop và button trên mobile. ![Nên: Dùng kéo thả trên desktop và button trên mobile.](images/file-uploader/do-dung-keo-tha-tren-desktop-va.png)

### Nội dung

- ✓ Nói rõ giới hạn dung lượng và loại file. ![Nên: Nói rõ giới hạn dung lượng và loại file.](images/file-uploader/do-noi-ro-gioi-han-dung-luong.png)

### Bố cục

- ✗ Dùng độ rộng khác nhau cho vùng thả và các mục file đã tải lên. ![Không nên: Dùng độ rộng khác nhau cho vùng thả và các mục file đã tải lên.](images/file-uploader/dont-dung-do-rong-khac-nhau-cho.png)

### Accessibility

- ✓ Vùng thả cũng phải dùng được bằng bàn phím thông qua nút Choose file. ![Nên: Vùng thả cũng phải dùng được bằng bàn phím thông qua nút Choose file.](images/file-uploader/do-vung-tha-cung-phai-dung-duoc.png)
- ✓ Thông báo tiến độ tải lên và lỗi cho trình đọc màn hình. ![Nên: Thông báo tiến độ tải lên và lỗi cho trình đọc màn hình.](images/file-uploader/do-thong-bao-tien-do-tai-len.png)
- ✓ Mỗi hành động xoá cần tên truy cập được có kèm tên file. ![Nên: Mỗi hành động xoá cần tên truy cập được có kèm tên file.](images/file-uploader/do-moi-hanh-dong-xoa-can-ten.png)

## Pattern liên quan

- [File input](oxu-forms-file-input.md)
- [Data import/export](oxu-workflow-data-import-export.md)
- [Form](oxu-comp-form.md)
