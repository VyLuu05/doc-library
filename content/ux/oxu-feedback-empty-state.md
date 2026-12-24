---
title: Empty state
category: User Feedback
description: Empty state biến một màn hình trống hoặc không có kết quả thành một bước tiếp theo rõ ràng.
updatedAt: 2026-12-24
tags: [OXU, User Feedback, User flow]
status: published
order: 81
series: User Feedback
---

## Tổng quan

Empty state biến một màn hình **trống hoặc không có kết quả** thành **một bước tiếp theo rõ ràng** cho người dùng B2B. Dùng để giảm ma sát mà vẫn giữ rõ trạng thái, quy tắc và lối thoát.

## Khi nào dùng

### Nên dùng khi

- ✓ Dashboard và hộp thư lần đầu dùng.
- ✓ Tìm kiếm hoặc bộ lọc không có kết quả.
- ✓ Hàng đợi đã xử lý xong hoặc danh sách đã được dọn sạch.

### Không nên dùng khi

- ✗ Nội dung đang tải: dùng skeleton loader.
- ✗ Lỗi: dùng thông báo lỗi có cách khắc phục.
- ✗ Vùng rất nhỏ, nơi một dòng chữ là đủ.

## Best practices

### Content

- ✓ Giải thích vì sao trống trong một dòng ngắn. ![Nên: Giải thích vì sao trống trong một dòng ngắn.](images/empty-state/do-giai-thich-vi-sao-trong-trong.png)
- ✓ Đưa ra một hành động tiếp theo rõ ràng (Create, Import, Clear filters). ![Nên: Đưa ra một hành động tiếp theo rõ ràng (Create, Import, Clear filters).](images/empty-state/do-dua-ra-mot-hanh-dong-tiep.png)
- ✓ Dùng câu chữ khác nhau cho lần đầu dùng, không có kết quả và đã xong hết. ![Nên: Dùng câu chữ khác nhau cho lần đầu dùng, không có kết quả và đã xong hết.](images/empty-state/do-dung-cau-chu-khac-nhau-cho.png)
- ✗ Hiện vùng trống không có giải thích. ![Không nên: Hiện vùng trống không có giải thích.](images/empty-state/dont-hien-vung-trong-khong-co-giai.png)
- ✗ Đổ lỗi cho người dùng vì chưa có dữ liệu. ![Không nên: Đổ lỗi cho người dùng vì chưa có dữ liệu.](images/empty-state/dont-do-loi-cho-nguoi-dung-vi.png)
- ✗ Đưa ra nhiều hành động tranh giành nhau. ![Không nên: Đưa ra nhiều hành động tranh giành nhau.](images/empty-state/dont-dua-ra-nhieu-hanh-dong-tranh.png)

### Accessibility

- ✓ Tiêu đề empty state là heading thật. ![Nên: Tiêu đề empty state là heading thật.](images/empty-state/do-tieu-de-empty-state-la-heading.png)
- ✓ Hành động là nút hoặc link thật. ![Nên: Hành động là nút hoặc link thật.](images/empty-state/do-hanh-dong-la-nut-hoac-link.png)
- ✗ Đặt chữ quan trọng bên trong hình minh hoạ. ![Không nên: Đặt chữ quan trọng bên trong hình minh hoạ.](images/empty-state/dont-dat-chu-quan-trong-ben-trong.png)
- ✗ Chỉ dựa vào hình minh hoạ để giải thích trạng thái. ![Không nên: Chỉ dựa vào hình minh hoạ để giải thích trạng thái.](images/empty-state/dont-chi-dua-vao-hinh-minh-hoa.png)

### Visual design

- ✓ Hình minh hoạ hoặc icon đơn giản, hợp ngữ cảnh. ![Nên: Hình minh hoạ hoặc icon đơn giản, hợp ngữ cảnh.](images/empty-state/do-hinh-minh-hoa-hoac-icon-don.png)
- ✓ Căn giữa empty state trong vùng nội dung. ![Nên: Căn giữa empty state trong vùng nội dung.](images/empty-state/do-can-giua-empty-state-trong-vung.png)
- ✗ Ảnh trang trí lớn đẩy hành động xuống dưới màn hình đầu. ![Không nên: Ảnh trang trí lớn đẩy hành động xuống dưới màn hình đầu.](images/empty-state/dont-anh-trang-tri-lon-day-hanh.png)
- ✗ Dùng màu lỗi cho trạng thái trống bình thường. ![Không nên: Dùng màu lỗi cho trạng thái trống bình thường.](images/empty-state/dont-dung-mau-loi-cho-trang-thai.png)

### Layout & positioning

- ✓ Hiện empty state bên trong cùng container với dữ liệu. ![Nên: Hiện empty state bên trong cùng container với dữ liệu.](images/empty-state/do-hien-empty-state-ben-trong-cung.png)
- ✓ Giữ header trang và bộ lọc luôn hiện. ![Nên: Giữ header trang và bộ lọc luôn hiện.](images/empty-state/do-giu-header-trang-va-bo-loc.png)
- ✗ Thay cả trang bằng empty state. ![Không nên: Thay cả trang bằng empty state.](images/empty-state/dont-thay-ca-trang-bang-empty-state.png)
- ✗ Ẩn bộ lọc khi không có kết quả. ![Không nên: Ẩn bộ lọc khi không có kết quả.](images/empty-state/dont-an-bo-loc-khi-khong-co.png)

## Pattern liên quan

- [Data table](oxu-data-data-table.md)
- [Filter panel](oxu-data-filter-panel.md)
- [Error pages](oxu-feedback-error-pages.md)
