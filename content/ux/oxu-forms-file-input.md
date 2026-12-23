---
title: File input
category: Forms
description: File input cho phép người dùng chọn và tải lên một hoặc nhiều file từ thiết bị một cách an toàn.
updatedAt: 2026-12-23
tags: [OXU, Forms, User flow]
status: published
order: 32
series: Forms
---

## Tổng quan

File input cho phép người dùng chọn và tải lên **một hoặc nhiều file** từ thiết bị một cách an toàn. Dùng cho tải tài liệu, ảnh đại diện, ảnh sản phẩm và tệp đính kèm trong quy trình B2B.

## Khi nào dùng

### Nên dùng khi

- ✓ **Ảnh đại diện:** người dùng chọn ảnh cho tài khoản.
- ✓ **Nộp tài liệu:** form cần đính kèm PDF, hợp đồng hoặc giấy tờ tuỳ thân.
- ✓ **Tải media:** ảnh hoặc video cho mạng xã hội, sản phẩm thương mại điện tử, thư viện ảnh.
- ✓ **Import hàng loạt:** file CSV hoặc JSON để nhập dữ liệu.
- ✓ **Đính kèm email:** ứng dụng web mail.

### Không nên dùng khi

- ✗ **Chụp ảnh trên mobile:** dùng `<input type="file" capture="environment">` hoặc `capture="user"` để mở camera trực tiếp.
- ✗ **Chọn file trên cloud:** trình chọn của Google Drive hay Dropbox cần SDK riêng.
- ✗ **File rất lớn:** cân nhắc API upload chia nhỏ thay vì input file của form.
- ✗ **Nội dung phát trực tiếp:** không phù hợp cho luồng âm thanh, video trực tiếp.

## Best practices

### Content & usability

- ✓ Hiện loại file và giới hạn dung lượng ngay từ đầu.
- ✓ Liệt kê file đã chọn với tên, dung lượng và nút xoá.
- ✓ Có xem trước cho ảnh.
- ✓ Hiện tiến độ với upload lâu.
- ✓ Cho xoá file trước khi gửi.
- ✓ Kiểm tra loại và dung lượng ngay trên trình duyệt.
- ✓ Kéo thả là phần bổ sung, không phải cách duy nhất.
- ✗ Ẩn tên file đã chọn.
- ✗ Tự upload trước khi người dùng xem lại.
- ✗ Bỏ `<input type="file">` native làm phương án dự phòng.
- ✗ Đợi đến lúc submit mới báo file quá lớn.
- ✗ Bỏ lựa chọn bấm để duyệt file.

### Accessibility

- ✓ Nhãn nhìn thấy được, gắn với input file.
- ✓ Vùng thả dùng được bằng bàn phím.
- ✓ Thông báo tên file đã chọn bằng `aria-live`.
- ✓ Dùng progressbar truy cập được cho trạng thái upload.
- ✓ Thông báo hoàn tất và lỗi.
- ✓ Nút xoá có nhãn "Remove [filename]".
- ✗ Chỉ dựa vào kéo thả.
- ✗ Tách nút ra khỏi hỗ trợ bàn phím.
- ✗ Thông báo tiến độ quá dày.

### Visual design

- ✓ Vùng thả có viền nét đứt rõ ràng.
- ✓ Làm nổi vùng thả khi đang kéo.
- ✓ Icon file cho PDF, ảnh và tài liệu.
- ✓ Trạng thái thành công rõ sau khi upload.
- ✓ Trạng thái lỗi có retry.
- ✗ Để vùng thả là hành động duy nhất.
- ✗ Viền tương phản thấp.
- ✗ Vùng thả quá nhỏ, khó dùng.

### Layout & positioning

- ✓ Danh sách file đặt dưới vùng thả.
- ✓ Loại file và giới hạn dung lượng đặt gần input.
- ✓ Với ảnh, hiện ảnh hiện tại cùng các control.
- ✗ Đặt nút xoá xa từng file.
- ✗ Chỉ hiện số lượng file (phải hiện tên file).

## Pattern liên quan

- [Date input](oxu-forms-date-input.md)
- [Tag input](oxu-forms-tag-input.md)
- [Multi-select input](oxu-forms-multi-select-input.md)
