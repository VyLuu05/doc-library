---
title: File input
category: Forms
description: File input cho phép người dùng chọn và tải lên một hoặc nhiều file từ thiết bị một cách an toàn.
updatedAt: 2026-12-24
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

- ✓ Hiện loại file và giới hạn dung lượng ngay từ đầu. ![Nên: Hiện loại file và giới hạn dung lượng ngay từ đầu.](images/file-input/do-hien-loai-file-va-gioi-han.png)
- ✓ Liệt kê file đã chọn với tên, dung lượng và nút xoá. ![Nên: Liệt kê file đã chọn với tên, dung lượng và nút xoá.](images/file-input/do-liet-ke-file-da-chon-voi.png)
- ✓ Có xem trước cho ảnh. ![Nên: Có xem trước cho ảnh.](images/file-input/do-co-xem-truoc-cho-anh.png)
- ✓ Hiện tiến độ với upload lâu. ![Nên: Hiện tiến độ với upload lâu.](images/file-input/do-hien-tien-do-voi-upload-lau.png)
- ✓ Cho xoá file trước khi gửi. ![Nên: Cho xoá file trước khi gửi.](images/file-input/do-cho-xoa-file-truoc-khi-gui.png)
- ✓ Kiểm tra loại và dung lượng ngay trên trình duyệt. ![Nên: Kiểm tra loại và dung lượng ngay trên trình duyệt.](images/file-input/do-kiem-tra-loai-va-dung-luong.png)
- ✓ Kéo thả là phần bổ sung, không phải cách duy nhất. ![Nên: Kéo thả là phần bổ sung, không phải cách duy nhất.](images/file-input/do-keo-tha-la-phan-bo-sung.png)
- ✗ Ẩn tên file đã chọn. ![Không nên: Ẩn tên file đã chọn.](images/file-input/dont-an-ten-file-da-chon.png)
- ✗ Tự upload trước khi người dùng xem lại. ![Không nên: Tự upload trước khi người dùng xem lại.](images/file-input/dont-tu-upload-truoc-khi-nguoi-dung.png)
- ✗ Bỏ `<input type="file">` native làm phương án dự phòng. ![Không nên: Bỏ <input type="file"> native làm phương án dự phòng.](images/file-input/dont-bo-input-type-file-native-lam.png)
- ✗ Đợi đến lúc submit mới báo file quá lớn. ![Không nên: Đợi đến lúc submit mới báo file quá lớn.](images/file-input/dont-doi-den-luc-submit-moi-bao.png)
- ✗ Bỏ lựa chọn bấm để duyệt file. ![Không nên: Bỏ lựa chọn bấm để duyệt file.](images/file-input/dont-bo-lua-chon-bam-de-duyet.png)

### Accessibility

- ✓ Nhãn nhìn thấy được, gắn với input file. ![Nên: Nhãn nhìn thấy được, gắn với input file.](images/file-input/do-nhan-nhin-thay-duoc-gan-voi.png)
- ✓ Vùng thả dùng được bằng bàn phím. ![Nên: Vùng thả dùng được bằng bàn phím.](images/file-input/do-vung-tha-dung-duoc-bang-ban.png)
- ✓ Thông báo tên file đã chọn bằng `aria-live`. ![Nên: Thông báo tên file đã chọn bằng aria-live.](images/file-input/do-thong-bao-ten-file-da-chon.png)
- ✓ Dùng progressbar truy cập được cho trạng thái upload. ![Nên: Dùng progressbar truy cập được cho trạng thái upload.](images/file-input/do-dung-progressbar-truy-cap-duoc-cho.png)
- ✓ Thông báo hoàn tất và lỗi. ![Nên: Thông báo hoàn tất và lỗi.](images/file-input/do-thong-bao-hoan-tat-va-loi.png)
- ✓ Nút xoá có nhãn "Remove [filename]". ![Nên: Nút xoá có nhãn "Remove filename".](images/file-input/do-nut-xoa-co-nhan-remove-filename.png)
- ✗ Chỉ dựa vào kéo thả. ![Không nên: Chỉ dựa vào kéo thả.](images/file-input/dont-chi-dua-vao-keo-tha.png)
- ✗ Tách nút ra khỏi hỗ trợ bàn phím. ![Không nên: Tách nút ra khỏi hỗ trợ bàn phím.](images/file-input/dont-tach-nut-ra-khoi-ho-tro.png)
- ✗ Thông báo tiến độ quá dày. ![Không nên: Thông báo tiến độ quá dày.](images/file-input/dont-thong-bao-tien-do-qua-day.png)

### Visual design

- ✓ Vùng thả có viền nét đứt rõ ràng. ![Nên: Vùng thả có viền nét đứt rõ ràng.](images/file-input/do-vung-tha-co-vien-net-dut.png)
- ✓ Làm nổi vùng thả khi đang kéo. ![Nên: Làm nổi vùng thả khi đang kéo.](images/file-input/do-lam-noi-vung-tha-khi-dang.png)
- ✓ Icon file cho PDF, ảnh và tài liệu. ![Nên: Icon file cho PDF, ảnh và tài liệu.](images/file-input/do-icon-file-cho-pdf-anh-va.png)
- ✓ Trạng thái thành công rõ sau khi upload. ![Nên: Trạng thái thành công rõ sau khi upload.](images/file-input/do-trang-thai-thanh-cong-ro-sau.png)
- ✓ Trạng thái lỗi có retry. ![Nên: Trạng thái lỗi có retry.](images/file-input/do-trang-thai-loi-co-retry.png)
- ✗ Để vùng thả là hành động duy nhất. ![Không nên: Để vùng thả là hành động duy nhất.](images/file-input/dont-de-vung-tha-la-hanh-dong.png)
- ✗ Viền tương phản thấp. ![Không nên: Viền tương phản thấp.](images/file-input/dont-vien-tuong-phan-thap.png)
- ✗ Vùng thả quá nhỏ, khó dùng. ![Không nên: Vùng thả quá nhỏ, khó dùng.](images/file-input/dont-vung-tha-qua-nho-kho-dung.png)

### Layout & positioning

- ✓ Danh sách file đặt dưới vùng thả. ![Nên: Danh sách file đặt dưới vùng thả.](images/file-input/do-danh-sach-file-dat-duoi-vung.png)
- ✓ Loại file và giới hạn dung lượng đặt gần input. ![Nên: Loại file và giới hạn dung lượng đặt gần input.](images/file-input/do-loai-file-va-gioi-han-dung.png)
- ✓ Với ảnh, hiện ảnh hiện tại cùng các control. ![Nên: Với ảnh, hiện ảnh hiện tại cùng các control.](images/file-input/do-voi-anh-hien-anh-hien-tai.png)
- ✗ Đặt nút xoá xa từng file. ![Không nên: Đặt nút xoá xa từng file.](images/file-input/dont-dat-nut-xoa-xa-tung-file.png)
- ✗ Chỉ hiện số lượng file (phải hiện tên file). ![Không nên: Chỉ hiện số lượng file (phải hiện tên file).](images/file-input/dont-chi-hien-so-luong-file-phai.png)

## Pattern liên quan

- [Date input](oxu-forms-date-input.md)
- [Tag input](oxu-forms-tag-input.md)
- [Multi-select input](oxu-forms-multi-select-input.md)
