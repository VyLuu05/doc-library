---
title: Popover
category: Content Management
description: Popover hiện ngữ cảnh hoặc hành động tập trung mà không rời khỏi trang.
updatedAt: 2026-12-24
tags: [OXU, Content Management, User flow]
status: published
order: 60
series: Content Management
---

## Tổng quan

Popover hiện **ngữ cảnh hoặc hành động tập trung** mà không rời khỏi trang. Dùng cho hướng dẫn nhanh, lối tắt hoặc các quyết định nhẹ. Luồng làm việc chính vẫn hiện và vẫn tương tác được.

## Khi nào dùng

Popover đưa ngữ cảnh và hành động nhanh ra mà không kéo người dùng khỏi màn hình chính.

### Nên dùng khi

- ✓ Chỉ hiện hướng dẫn cho một trường khi cần.
- ✓ Đưa ra hành động nhanh như tuỳ chọn chỉnh sửa hoặc control bổ sung.
- ✓ Giữ bộ lọc và settings ở gần luồng làm việc.
- ✓ Xem trước nhẹ khi hover hoặc focus.

### Không nên dùng khi

- ✗ Thông tin quan trọng cần luôn hiển thị.
- ✗ Form lớn hoặc flow phức tạp: dùng modal.
- ✗ Cần sự rõ ràng tuyệt đối: dùng một trang đầy đủ.

## Best practices

### Content

- ✓ Nội dung ngắn gọn, tập trung. ![Nên: Nội dung ngắn gọn, tập trung.](images/popover/do-noi-dung-ngan-gon-tap-trung.png)
- ✓ Hành động chính dễ với tới. ![Nên: Hành động chính dễ với tới.](images/popover/do-hanh-dong-chinh-de-voi-toi.png)
- ✓ Nhãn control rõ ràng. ![Nên: Nhãn control rõ ràng.](images/popover/do-nhan-control-ro-rang.png)
- ✗ Nhồi nhiều thông tin. ![Không nên: Nhồi nhiều thông tin.](images/popover/dont-nhoi-nhieu-thong-tin.png)
- ✗ Đặt điều hướng hoặc form trong popover. Dùng modal. ![Không nên: Đặt điều hướng hoặc form trong popover. Dùng modal.](images/popover/dont-dat-dieu-huong-hoac-form-trong.png)
- ✗ Nội dung dài phải cuộn. ![Không nên: Nội dung dài phải cuộn.](images/popover/dont-noi-dung-dai-phai-cuon.png)

### Accessibility

- ✓ Hỗ trợ bàn phím với Tab và Esc. ![Nên: Hỗ trợ bàn phím với Tab và Esc.](images/popover/do-ho-tro-ban-phim-voi-tab.png)
- ✓ Dùng ARIA state như `aria-haspopup` và `aria-expanded`. ![Nên: Dùng ARIA state như aria-haspopup và aria-expanded.](images/popover/do-dung-aria-state-nhu-aria-haspopup.png)
- ✓ Quản lý focus khi mở và khi đóng. ![Nên: Quản lý focus khi mở và khi đóng.](images/popover/do-quan-ly-focus-khi-mo-va.png)
- ✗ Chỉ mở được bằng hover. ![Không nên: Chỉ mở được bằng hover.](images/popover/dont-chi-mo-duoc-bang-hover.png)
- ✗ Ẩn trạng thái focus. ![Không nên: Ẩn trạng thái focus.](images/popover/dont-an-trang-thai-focus.png)

### Visual design

- ✓ Tách popover khỏi nền trang. ![Nên: Tách popover khỏi nền trang.](images/popover/do-tach-popover-khoi-nen-trang.png)
- ✓ Bóng đổ và chuyển cảnh nhẹ. ![Nên: Bóng đổ và chuyển cảnh nhẹ.](images/popover/do-bong-do-va-chuyen-canh-nhe.png)
- ✓ Chỉ rõ về phía nút kích hoạt. ![Nên: Chỉ rõ về phía nút kích hoạt.](images/popover/do-chi-ro-ve-phia-nut-kich.png)
- ✗ Animation gây mất tập trung. ![Không nên: Animation gây mất tập trung.](images/popover/dont-animation-gay-mat-tap-trung.png)
- ✗ Hoà lẫn vào nền trang. ![Không nên: Hoà lẫn vào nền trang.](images/popover/dont-hoa-lan-vao-nen-trang.png)

### Layout & positioning

- ✓ Đặt popover gần nút kích hoạt. ![Nên: Đặt popover gần nút kích hoạt.](images/popover/do-dat-popover-gan-nut-kich-hoat.png)
- ✓ Nội dung chính vẫn nhìn thấy được. ![Nên: Nội dung chính vẫn nhìn thấy được.](images/popover/do-noi-dung-chinh-van-nhin-thay.png)
- ✓ Điều chỉnh layout theo thiết bị. ![Nên: Điều chỉnh layout theo thiết bị.](images/popover/do-dieu-chinh-layout-theo-thiet-bi.png)
- ✗ Để popover tràn ra ngoài màn hình. ![Không nên: Để popover tràn ra ngoài màn hình.](images/popover/dont-de-popover-tran-ra-ngoai-man.png)
- ✗ Che điều hướng quan trọng. ![Không nên: Che điều hướng quan trọng.](images/popover/dont-che-dieu-huong-quan-trong.png)

## Pattern liên quan

- [Popup (modal dialog)](oxu-content-popup.md)
- [Bottom sheet](oxu-content-bottom-sheet.md)
- [Filter panel](oxu-data-filter-panel.md)
