---
title: Load more
category: Navigation
description: Load more cho phép người dùng yêu cầu thêm nội dung thay vì tải tất cả ngay từ đầu.
updatedAt: 2026-12-24
tags: [OXU, Navigation, User flow]
status: published
order: 42
series: Navigation
---

## Tổng quan

Load more cho phép người dùng **yêu cầu thêm nội dung** thay vì tải tất cả ngay từ đầu. Cách này giúp trang tải lần đầu nhanh hơn và cho người dùng thêm nội dung khi họ cần.

> Lưu ý: trang gốc viết nhãn nút Load more theo kiểu Title Case ("Load More", "Show More"). Theo quy tắc sentence case ở bài UX Writing (2), trên giao diện OXU nên viết "Load more", "Show more". Trang này dùng sentence case.

## Khi nào dùng

Dùng Load more khi người dùng cần truy cập thêm nội dung từng bước, có kiểm soát, mà không làm trang quá tải. Khi đã tải hết, **bỏ nút Load more** hoặc hiện "No more results".

### Nên dùng khi

- ✓ Tập nội dung lớn cần tải theo đợt.
- ✓ Hiệu năng tốt hơn khi tải ít mục trước.
- ✓ Người dùng nên được kiểm soát, thay vì infinite scroll.

### Không nên dùng khi

- ✗ Danh sách nhỏ, tải hết từ đầu được.
- ✗ Cần so sánh các mục: dùng phân trang.
- ✗ Nội dung thời gian thực cần cập nhật liên tục.

## Best practices

### Content

- ✓ Báo hiệu rõ là còn nội dung. ![Nên: Báo hiệu rõ là còn nội dung.](images/load-more/do-bao-hieu-ro-la-con-noi.png)
- ✓ Dùng nhãn trực tiếp: Load more, Show more hoặc See more results. ![Nên: Dùng nhãn trực tiếp: Load more, Show more hoặc See more results.](images/load-more/do-dung-nhan-truc-tiep-load-more.png)
- ✓ Chuyển cảnh khi tải mượt mà. ![Nên: Chuyển cảnh khi tải mượt mà.](images/load-more/do-chuyen-canh-khi-tai-muot-ma.png)
- ✗ Dùng nhãn mơ hồ như Click here. ![Không nên: Dùng nhãn mơ hồ như Click here.](images/load-more/dont-dung-nhan-mo-ho-nhu-click.png)
- ✗ Tải quá nhiều mục trong một đợt. ![Không nên: Tải quá nhiều mục trong một đợt.](images/load-more/dont-tai-qua-nhieu-muc-trong-mot.png)
- ✗ Để layout bị xáo trộn khi nội dung được tải. ![Không nên: Để layout bị xáo trộn khi nội dung được tải.](images/load-more/dont-de-layout-bi-xao-tron-khi.png)

### Accessibility

- ✓ Hỗ trợ bàn phím với Tab và Enter. ![Nên: Hỗ trợ bàn phím với Tab và Enter.](images/load-more/do-ho-tro-ban-phim-voi-tab.png)
- ✓ Thông báo cập nhật bằng `aria-live`. ![Nên: Thông báo cập nhật bằng aria-live.](images/load-more/do-thong-bao-cap-nhat-bang-aria.png)
- ✓ Phản hồi loading rõ ràng. ![Nên: Phản hồi loading rõ ràng.](images/load-more/do-phan-hoi-loading-ro-rang.png)
- ✓ Chuyển focus tới nội dung vừa tải. ![Nên: Chuyển focus tới nội dung vừa tải.](images/load-more/do-chuyen-focus-toi-noi-dung-vua.png)
- ✗ Giữ chặt focus ở nút. ![Không nên: Giữ chặt focus ở nút.](images/load-more/dont-giu-chat-focus-o-nut.png)
- ✗ Dùng infinite scroll mà không có Load more dự phòng. ![Không nên: Dùng infinite scroll mà không có Load more dự phòng.](images/load-more/dont-dung-infinite-scroll-ma-khong-co.png)
- ✗ Chỉ dựa vào màu. ![Không nên: Chỉ dựa vào màu.](images/load-more/dont-chi-dua-vao-mau.png)

### Visual design

- ✓ Đặt Load more dưới nội dung. ![Nên: Đặt Load more dưới nội dung.](images/load-more/do-dat-load-more-duoi-noi-dung.png)
- ✓ Phản hồi loading rõ ràng. ![Nên: Phản hồi loading rõ ràng.](images/load-more/do-phan-hoi-loading-ro-rang-2.png)
- ✓ Khoảng cách và căn chỉnh nhất quán. ![Nên: Khoảng cách và căn chỉnh nhất quán.](images/load-more/do-khoang-cach-va-can-chinh-nhat.png)
- ✗ Nút khó bấm trên mobile. ![Không nên: Nút khó bấm trên mobile.](images/load-more/dont-nut-kho-bam-tren-mobile.png)
- ✗ Layout bị nhảy đột ngột. ![Không nên: Layout bị nhảy đột ngột.](images/load-more/dont-layout-bi-nhay-dot-ngot.png)

### Layout & positioning

- ✓ Đặt Load more ở các điểm ngắt hợp lý. ![Nên: Đặt Load more ở các điểm ngắt hợp lý.](images/load-more/do-dat-load-more-o-cac-diem.png)
- ✓ Thêm mục mới **sau** nội dung hiện có. ![Nên: Thêm mục mới sau nội dung hiện có.](images/load-more/do-them-muc-moi-sau-noi-dung.png)
- ✓ Giữ nguyên vị trí đang xem trong danh sách. ![Nên: Giữ nguyên vị trí đang xem trong danh sách.](images/load-more/do-giu-nguyen-vi-tri-dang-xem.png)
- ✗ Chèn nội dung **phía trên** vùng đang xem. ![Không nên: Chèn nội dung phía trên vùng đang xem.](images/load-more/dont-chen-noi-dung-phia-tren-vung.png)
- ✗ Tải nội dung ngoài màn hình mà không có xác nhận bằng hình ảnh. ![Không nên: Tải nội dung ngoài màn hình mà không có xác nhận bằng hình ảnh.](images/load-more/dont-tai-noi-dung-ngoai-man-hinh.png)

## Pattern liên quan

- [Back to top](oxu-nav-back-to-top.md)
- [oxu-forms-search-field](oxu-forms-search-field.md)
- [Sidebar](oxu-nav-sidebar.md)
