---
title: Data import & export
category: Workflows
description: Data import & export cho phép đưa dữ liệu vào từ file và xuất ra theo định dạng chuẩn.
updatedAt: 2026-12-24
tags: [OXU, Workflows, User flow]
status: published
order: 74
series: Workflows
---

## Tổng quan

Data import & export cho phép người dùng **đưa dữ liệu vào từ file** và **xuất ra theo định dạng chuẩn**. Dùng cho thiết lập hàng loạt, chuyển đổi hệ thống và báo cáo.

## Khi nào dùng

### Nên dùng khi

- ✓ Import hàng loạt từ CSV / Excel.
- ✓ Export bảng hoặc báo cáo.

### Không nên dùng khi

- ✗ Một bản ghi đơn lẻ: dùng form.
- ✗ Đồng bộ thời gian thực: dùng integration.

## Luồng các bước

| Bước | Điều gì xảy ra |
| --- | --- |
| 1. Chọn | Người dùng chọn Import hoặc Export và loại dữ liệu. |
| 2. Template (import) | Cung cấp file mẫu tải về và quy tắc định dạng. |
| 3. Tải lên và ghép cột | Người dùng tải file lên và ghép cột với trường dữ liệu. |
| 4. Xem trước và kiểm tra | Hiện bản xem trước, kèm lỗi theo từng dòng. |
| 5. Chạy | Chạy job có hiện tiến độ. Cho phép rời trang. |
| 6. Kết quả | Hiện tóm tắt (đã import, bỏ qua, thất bại) và cho tải file lỗi. |

## Edge case

| Edge case | Cách xử lý |
| --- | --- |
| Dòng không hợp lệ | Import các dòng hợp lệ, bỏ qua dòng lỗi và cung cấp file lỗi. |
| Trùng lặp | Cho người dùng chọn Skip, Update hoặc Create new. |
| File lớn | Xử lý ở chế độ nền và thông báo khi xong. |
| Export dữ liệu lớn | Gửi link tải qua email khi sẵn sàng. |

## Best practices

### Content

- ✓ Nói rõ loại file, giới hạn dung lượng và các cột bắt buộc. ![Nên: Nói rõ loại file, giới hạn dung lượng và các cột bắt buộc.](images/data-import-export/do-noi-ro-loai-file-gioi-han.png)
- ✓ Giải thích chuyện gì xảy ra với dữ liệu trùng. ![Nên: Giải thích chuyện gì xảy ra với dữ liệu trùng.](images/data-import-export/do-giai-thich-chuyen-gi-xay-ra.png)
- ✗ Làm hỏng cả lần import vì vài dòng lỗi mà không giải thích. ![Không nên: Làm hỏng cả lần import vì vài dòng lỗi mà không giải thích.](images/data-import-export/dont-lam-hong-ca-lan-import-vi.png)

### Accessibility

- ✓ Thông báo tiến độ và kết quả. ![Nên: Thông báo tiến độ và kết quả.](images/data-import-export/do-thong-bao-tien-do-va-ket.png)
- ✓ Bước ghép cột dùng được bằng bàn phím. ![Nên: Bước ghép cột dùng được bằng bàn phím.](images/data-import-export/do-buoc-ghep-cot-dung-duoc-bang.png)
- ✗ Chỉ dùng màu để báo dòng lỗi. ![Không nên: Chỉ dùng màu để báo dòng lỗi.](images/data-import-export/dont-chi-dung-mau-de-bao-dong.png)

### Layout & positioning

- ✓ Dùng wizard cho các bước import. ![Nên: Dùng wizard cho các bước import.](images/data-import-export/do-dung-wizard-cho-cac-buoc-import.png)
- ✓ Đặt Export gần dữ liệu mà nó xuất ra. ![Nên: Đặt Export gần dữ liệu mà nó xuất ra.](images/data-import-export/do-dat-export-gan-du-lieu-ma.png)
- ✗ Giấu kết quả import sau khi job chạy xong. ![Không nên: Giấu kết quả import sau khi job chạy xong.](images/data-import-export/dont-giau-ket-qua-import-sau-khi.png)

## Pattern liên quan

- [File input](oxu-forms-file-input.md)
- [Multi-step wizard](oxu-workflow-multi-step-wizard.md)
- [Data table](oxu-data-data-table.md)
