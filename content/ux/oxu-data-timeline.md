---
title: Timeline
category: Data Display
description: Timeline giúp nhóm theo dõi sự kiện, xem lịch sử hoạt động và kiểm tra tiến độ quy trình theo đúng thứ tự.
updatedAt: 2026-12-24
tags: [OXU, Data Display, User flow]
status: published
order: 54
series: Data Display
---

## Tổng quan

Timeline giúp nhóm **theo dõi sự kiện, xem lịch sử hoạt động** và kiểm tra tiến độ quy trình theo đúng thứ tự. Dùng để giảm ma sát mà vẫn giữ rõ trạng thái, quy tắc và lối thoát.

## Khi nào dùng

### Nên dùng khi

- ✓ Lịch sử hoạt động và audit.
- ✓ Mốc dự án.
- ✓ Diễn tiến release và sự cố.

### Không nên dùng khi

- ✗ Dữ liệu không có thứ tự thời gian.
- ✗ So sánh giá trị: dùng bảng hoặc biểu đồ.
- ✗ Log thời gian thực khối lượng lớn: dùng log viewer.

## Best practices

### Content

- ✓ Mỗi sự kiện cho biết **ai làm gì, khi nào**. ![Nên: Mỗi sự kiện cho biết ai làm gì, khi nào.](images/timeline/do-moi-su-kien-cho-biet-ai.png)
- ✓ Dùng thời gian tương đối (2h ago), hover thì thấy ngày chính xác. ![Nên: Dùng thời gian tương đối (2h ago), hover thì thấy ngày chính xác.](images/timeline/do-dung-thoi-gian-tuong-doi-2h.png)
- ✓ Nhóm sự kiện theo ngày. ![Nên: Nhóm sự kiện theo ngày.](images/timeline/do-nhom-su-kien-theo-ngay.png)
- ✗ Hiện timestamp thô hoặc mã hệ thống. ![Không nên: Hiện timestamp thô hoặc mã hệ thống.](images/timeline/dont-hien-timestamp-tho-hoac-ma-he.png)
- ✗ Trộn múi giờ mà không nói rõ đang dùng múi giờ nào. ![Không nên: Trộn múi giờ mà không nói rõ đang dùng múi giờ nào.](images/timeline/dont-tron-mui-gio-ma-khong-noi.png)

### Accessibility

- ✓ Dùng danh sách có thứ tự với thẻ `time`. ![Nên: Dùng danh sách có thứ tự với thẻ time.](images/timeline/do-dung-danh-sach-co-thu-tu.png)
- ✓ Icon trạng thái có nhãn chữ. ![Nên: Icon trạng thái có nhãn chữ.](images/timeline/do-icon-trang-thai-co-nhan-chu.png)
- ✗ Chỉ dựa vào màu hoặc icon để thể hiện trạng thái. ![Không nên: Chỉ dựa vào màu hoặc icon để thể hiện trạng thái.](images/timeline/dont-chi-dua-vao-mau-hoac-icon.png)
- ✗ Tự cuộn khi có sự kiện mới. ![Không nên: Tự cuộn khi có sự kiện mới.](images/timeline/dont-tu-cuon-khi-co-su-kien.png)

### Visual design

- ✓ Đường dọc rõ ràng với các điểm đánh dấu sự kiện. ![Nên: Đường dọc rõ ràng với các điểm đánh dấu sự kiện.](images/timeline/do-duong-doc-ro-rang-voi-cac.png)
- ✓ Làm nổi sự kiện quan trọng (lỗi, phê duyệt). ![Nên: Làm nổi sự kiện quan trọng (lỗi, phê duyệt).](images/timeline/do-lam-noi-su-kien-quan-trong.png)
- ✗ Để mọi sự kiện trông quan trọng như nhau. ![Không nên: Để mọi sự kiện trông quan trọng như nhau.](images/timeline/dont-de-moi-su-kien-trong-quan.png)
- ✗ Dùng quá nhiều kiểu điểm đánh dấu. ![Không nên: Dùng quá nhiều kiểu điểm đánh dấu.](images/timeline/dont-dung-qua-nhieu-kieu-diem-danh.png)

### Behavior

- ✓ Sự kiện mới nhất lên đầu, trừ khi thứ tự quan trọng. ![Nên: Sự kiện mới nhất lên đầu, trừ khi thứ tự quan trọng.](images/timeline/do-su-kien-moi-nhat-len-dau.png)
- ✓ Tải sự kiện cũ hơn bằng Load more. ![Nên: Tải sự kiện cũ hơn bằng Load more.](images/timeline/do-tai-su-kien-cu-hon-bang.png)
- ✓ Có bộ lọc theo loại sự kiện. ![Nên: Có bộ lọc theo loại sự kiện.](images/timeline/do-co-bo-loc-theo-loai-su.png)
- ✗ Tải toàn bộ lịch sử một lần. ![Không nên: Tải toàn bộ lịch sử một lần.](images/timeline/dont-tai-toan-bo-lich-su-mot.png)
- ✗ Làm người dùng mất vị trí khi có sự kiện mới. ![Không nên: Làm người dùng mất vị trí khi có sự kiện mới.](images/timeline/dont-lam-nguoi-dung-mat-vi-tri.png)

### Layout & positioning

- ✓ Timestamp căn thẳng trong một cột. ![Nên: Timestamp căn thẳng trong một cột.](images/timeline/do-timestamp-can-thang-trong-mot-cot.png)
- ✓ Mobile dùng layout một cột. ![Nên: Mobile dùng layout một cột.](images/timeline/do-mobile-dung-layout-mot-cot.png)
- ✗ Xếp sự kiện xen kẽ trái/phải trên màn hình hẹp. ![Không nên: Xếp sự kiện xen kẽ trái/phải trên màn hình hẹp.](images/timeline/dont-xep-su-kien-xen-ke-trai.png)

## Pattern liên quan

- [Data table](oxu-data-data-table.md)
- [oxu-nav-load-more](oxu-nav-load-more.md)
- [Dashboard layout](oxu-data-dashboard-layout.md)
