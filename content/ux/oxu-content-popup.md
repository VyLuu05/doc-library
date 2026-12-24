---
title: Popup (modal dialog)
category: Content Management
description: Popup giữ người dùng tập trung vào một việc, quyết định hoặc thông báo bắt buộc trước khi quay lại luồng chính.
updatedAt: 2026-12-24
tags: [OXU, Content Management, User flow]
status: published
order: 61
series: Content Management
---

## Tổng quan

Popup (modal dialog) giữ người dùng **tập trung vào một việc, một quyết định hoặc một thông báo bắt buộc**, trước khi họ quay lại luồng làm việc chính.

> Lưu ý: trang gốc lấy ví dụ nhãn nút theo kiểu Title Case ("Delete Project", "Discard Changes"). Theo quy tắc sentence case ở bài UX Writing (2), trên giao diện OXU nên viết "Delete project", "Discard changes". Trang này dùng sentence case.

## Khi nào dùng

### Nên dùng khi

- ✓ **Xác nhận quan trọng:** hành động phá huỷ hoặc không đảo ngược được (ví dụ xoá tài khoản, bỏ thay đổi chưa lưu).
- ✓ **Việc phụ tập trung:** flow ngắn, khép kín, cần sự chú ý trọn vẹn mà không phải rời trang (ví dụ thêm địa chỉ mới, settings nhanh).
- ✓ **Cảnh báo hệ thống khẩn:** trạng thái hoặc lỗi hệ thống ưu tiên cao, cần người dùng xác nhận ngay.

### Không nên dùng khi

- ✗ **Thông báo không quan trọng:** dùng toast hoặc banner để không chặn luồng của người dùng.
- ✗ **Flow phức tạp hoặc dài:** tránh nhúng form nhiều bước hay nội dung nặng. Dùng trang riêng hoặc màn hình toàn phần.
- ✗ **Thông tin tham khảo:** không dùng popup cho chi tiết mà người dùng cần đọc trong lúc thao tác với giao diện chính.

## Best practices

### Content

- ✓ Nhãn hành động rõ, nói đúng kết quả, như **Delete project** hoặc **Discard changes**. ![Nên: Nhãn hành động rõ, nói đúng kết quả, như Delete project hoặc Discard changes.](images/popup/do-nhan-hanh-dong-ro-noi-dung.png)
- ✓ Nội dung chỉ xoay quanh một yêu cầu hoặc một quyết định. ![Nên: Nội dung chỉ xoay quanh một yêu cầu hoặc một quyết định.](images/popup/do-noi-dung-chi-xoay-quanh-mot.png)
- ✓ Căn trái nội dung khi dài nhiều dòng cho dễ đọc. Nội dung một dòng có thể căn trái hoặc giữa tuỳ layout. ![Nên: Căn trái nội dung khi dài nhiều dòng cho dễ đọc. Nội dung một dòng có thể căn trái hoặc giữa tuỳ layout.](images/popup/do-can-trai-noi-dung-khi-dai.png)
- ✗ Dùng nút mơ hồ như OK, Yes hay Cancel cho hành động phá huỷ. ![Không nên: Dùng nút mơ hồ như OK, Yes hay Cancel cho hành động phá huỷ.](images/popup/dont-dung-nut-mo-ho-nhu-ok.png)
- ✗ Nhồi popup bằng chữ dài, nhiều việc khác nhau hoặc link thừa. ![Không nên: Nhồi popup bằng chữ dài, nhiều việc khác nhau hoặc link thừa.](images/popup/dont-nhoi-popup-bang-chu-dai-nhieu.png)

### Accessibility

- ✓ Khi popup mở, đặt focus đầu tiên vào input hoặc hành động chính. ![Nên: Khi popup mở, đặt focus đầu tiên vào input hoặc hành động chính.](images/popup/do-khi-popup-mo-dat-focus-dau.png)
- ✓ Dùng focus trap để Tab chỉ di chuyển bên trong modal. ![Nên: Dùng focus trap để Tab chỉ di chuyển bên trong modal.](images/popup/do-dung-focus-trap-de-tab-chi.png)
- ✓ Cho Esc đóng các popup không quan trọng. ![Nên: Cho Esc đóng các popup không quan trọng.](images/popup/do-cho-esc-dong-cac-popup-khong.png)
- ✗ Để mất focus sau khi đóng. Trả focus về nút kích hoạt. ![Không nên: Để mất focus sau khi đóng. Trả focus về nút kích hoạt.](images/popup/dont-de-mat-focus-sau-khi-dong.png)
- ✗ Chỉ dùng màu để báo lỗi hoặc cảnh báo. ![Không nên: Chỉ dùng màu để báo lỗi hoặc cảnh báo.](images/popup/dont-chi-dung-mau-de-bao-loi.png)

### Visual design

- ✓ Lớp nền mờ (scrim) nhẹ để giữ sự chú ý vào popup. ![Nên: Lớp nền mờ (scrim) nhẹ để giữ sự chú ý vào popup.](images/popup/do-lop-nen-mo-scrim-nhe-de.png)
- ✓ Thứ bậc rõ giữa tiêu đề, nội dung và hành động. ![Nên: Thứ bậc rõ giữa tiêu đề, nội dung và hành động.](images/popup/do-thu-bac-ro-giua-tieu-de.png)
- ✗ Nền trang trí cạnh tranh với nội dung. ![Không nên: Nền trang trí cạnh tranh với nội dung.](images/popup/dont-nen-trang-tri-canh-tranh-voi.png)
- ✗ Trộn tín hiệu thị giác mâu thuẫn, như dùng màu đỏ cho hành động chính an toàn. ![Không nên: Trộn tín hiệu thị giác mâu thuẫn, như dùng màu đỏ cho hành động chính an toàn.](images/popup/dont-tron-tin-hieu-thi-giac-mau.png)

### Layout & positioning

- ✓ Căn giữa popup để trải nghiệm desktop nhất quán. ![Nên: Căn giữa popup để trải nghiệm desktop nhất quán.](images/popup/do-can-giua-popup-de-trai-nghiem.png)
- ✓ Đặt hành động chính ở vị trí nổi bật. ![Nên: Đặt hành động chính ở vị trí nổi bật.](images/popup/do-dat-hanh-dong-chinh-o-vi.png)
- ✓ Căn trái nội dung khi dài nhiều dòng. Nội dung một dòng có thể căn trái hoặc giữa tuỳ layout. ![Nên: Căn trái nội dung khi dài nhiều dòng. Nội dung một dòng có thể căn trái hoặc giữa tuỳ layout.](images/popup/do-can-trai-noi-dung-khi-dai-nhieu.png)
- ✗ Để popup tràn khỏi viewport. Cho phần nội dung cuộn. ![Không nên: Để popup tràn khỏi viewport. Cho phần nội dung cuộn.](images/popup/dont-de-popup-tran-khoi-viewport-cho.png)
- ✗ Chồng nhiều popup lên nhau. ![Không nên: Chồng nhiều popup lên nhau.](images/popup/dont-chong-nhieu-popup-len-nhau.png)

## Pattern liên quan

- [Popover](oxu-content-popover.md)
- [Bottom sheet](oxu-content-bottom-sheet.md)
- [Account deletion](oxu-auth-account-deletion.md)
