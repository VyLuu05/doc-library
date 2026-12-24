---
title: Comparison table
category: Data Display
description: Comparison table giúp người dùng so sánh gói, tính năng hoặc chính sách cạnh nhau.
updatedAt: 2026-12-24
tags: [OXU, Data Display, User flow]
status: published
order: 50
series: Data Display
---

## Tổng quan

Comparison table giúp người dùng **so sánh gói, tính năng hoặc chính sách** cạnh nhau. Dùng để giảm khó khăn khi ra quyết định, mà vẫn giữ rõ các quy tắc, trạng thái và lối thoát.

## Khi nào dùng

### Nên dùng khi

- ✓ So sánh các gói và bộ tính năng.
- ✓ Đánh giá nhà cung cấp hoặc công cụ.
- ✓ Hỗ trợ chọn sản phẩm rõ ràng.

### Không nên dùng khi

- ✗ Chỉ so sánh một hoặc hai giá trị: dùng một danh sách đơn giản.
- ✗ Hơn 5 lựa chọn: dùng bộ lọc và data table.
- ✗ Tác vụ tạo mới hoặc chỉnh sửa.

## Best practices

### Content

- ✓ Tiêu chí quan trọng nhất đặt lên đầu. ![Nên: Tiêu chí quan trọng nhất đặt lên đầu.](images/comparison-table/do-tieu-chi-quan-trong-nhat-dat.png)
- ✓ Đơn vị nhất quán, ký hiệu ✓ / – có chữ thay thế. ![Nên: Đơn vị nhất quán, ký hiệu ✓ / – có chữ thay thế.](images/comparison-table/do-don-vi-nhat-quan-ky-hieu.png)
- ✓ Đánh dấu rõ lựa chọn được khuyến nghị. ![Nên: Đánh dấu rõ lựa chọn được khuyến nghị.](images/comparison-table/do-danh-dau-ro-lua-chon-duoc.png)
- ✗ So sánh hơn 4–5 lựa chọn cùng lúc. ![Không nên: So sánh hơn 4–5 lựa chọn cùng lúc.](images/comparison-table/dont-so-sanh-hon-4-5-lua.png)
- ✗ Dùng biệt ngữ mà không có tooltip hoặc chú thích. ![Không nên: Dùng biệt ngữ mà không có tooltip hoặc chú thích.](images/comparison-table/dont-dung-biet-ngu-ma-khong-co.png)
- ✗ Giấu giới hạn quan trọng trong chữ nhỏ. ![Không nên: Giấu giới hạn quan trọng trong chữ nhỏ.](images/comparison-table/dont-giau-gioi-han-quan-trong-trong.png)

### Accessibility

- ✓ Dùng bảng semantic có tiêu đề hàng và cột. ![Nên: Dùng bảng semantic có tiêu đề hàng và cột.](images/comparison-table/do-dung-bang-semantic-co-tieu-de.png)
- ✓ Icon có chữ thay thế (Included / Not included). ![Nên: Icon có chữ thay thế (Included / Not included).](images/comparison-table/do-icon-co-chu-thay-the-included.png)
- ✗ Chỉ dựa vào màu hoặc icon. ![Không nên: Chỉ dựa vào màu hoặc icon.](images/comparison-table/dont-chi-dua-vao-mau-hoac-icon.png)
- ✗ Dựng bảng bằng div. ![Không nên: Dựng bảng bằng div.](images/comparison-table/dont-dung-bang-bang-div.png)

### Visual design

- ✓ Giữ hàng tiêu đề cố định khi cuộn. ![Nên: Giữ hàng tiêu đề cố định khi cuộn.](images/comparison-table/do-giu-hang-tieu-de-co-dinh.png)
- ✓ Làm nổi điểm khác nhau giữa các lựa chọn. ![Nên: Làm nổi điểm khác nhau giữa các lựa chọn.](images/comparison-table/do-lam-noi-diem-khac-nhau-giua.png)
- ✓ Dùng hàng xen màu (zebra) để dễ lướt. ![Nên: Dùng hàng xen màu (zebra) để dễ lướt.](images/comparison-table/do-dung-hang-xen-mau-zebra-de.png)
- ✗ Để mọi hàng trông quan trọng như nhau. ![Không nên: Để mọi hàng trông quan trọng như nhau.](images/comparison-table/dont-de-moi-hang-trong-quan-trong.png)
- ✗ Dùng màu làm nổi có tương phản thấp. ![Không nên: Dùng màu làm nổi có tương phản thấp.](images/comparison-table/dont-dung-mau-lam-noi-co-tuong.png)

### Mobile & touch

- ✓ Trên mobile, cho người dùng chọn 2 lựa chọn để so sánh. ![Nên: Trên mobile, cho người dùng chọn 2 lựa chọn để so sánh.](images/comparison-table/do-tren-mobile-cho-nguoi-dung-chon.png)
- ✓ Giữ cột đầu cố định khi cuộn ngang. ![Nên: Giữ cột đầu cố định khi cuộn ngang.](images/comparison-table/do-giu-cot-dau-co-dinh-khi.png)
- ✗ Ép nguyên bảng desktop lên mobile. ![Không nên: Ép nguyên bảng desktop lên mobile.](images/comparison-table/dont-ep-nguyen-bang-desktop-len-mobile.png)

### Layout & positioning

- ✓ Đặt CTA ở đầu và cuối mỗi cột. ![Nên: Đặt CTA ở đầu và cuối mỗi cột.](images/comparison-table/do-dat-cta-o-dau-va-cuoi.png)
- ✓ Gom tiêu chí thành các section có thể thu gọn. ![Nên: Gom tiêu chí thành các section có thể thu gọn.](images/comparison-table/do-gom-tieu-chi-thanh-cac-section.png)
- ✗ Tách CTA khỏi lựa chọn mà nó thuộc về. ![Không nên: Tách CTA khỏi lựa chọn mà nó thuộc về.](images/comparison-table/dont-tach-cta-khoi-lua-chon-ma.png)

## Pattern liên quan

- [Data table](oxu-data-data-table.md)
- [Filter panel](oxu-data-filter-panel.md)
- [Dashboard layout](oxu-data-dashboard-layout.md)
