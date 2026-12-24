---
title: Dashboard layout
category: Data Display
description: Dashboard layout gom chỉ số chính, trạng thái và hành động vào một màn hình sẵn sàng cho cấp quản lý.
updatedAt: 2026-12-24
tags: [OXU, Data Display, User flow]
status: published
order: 51
series: Data Display
---

## Tổng quan

Dashboard layout gom **chỉ số chính, trạng thái và hành động** vào một màn hình sẵn sàng cho cấp quản lý. Dùng để hỗ trợ ra quyết định nhanh mà không giấu quy tắc, trạng thái hay lối thoát.

## Khi nào dùng

### Nên dùng khi

- ✓ Tổng quan cho lãnh đạo.
- ✓ Giám sát vận hành.
- ✓ Tóm tắt workspace cá nhân.

### Không nên dùng khi

- ✗ Một chỉ số hoặc báo cáo một lần: dùng một trang đơn giản.
- ✗ Quy trình tạo mới hoặc chỉnh sửa.
- ✗ Bản ghi chi tiết: dùng Data table.

## Best practices

### Content

- ✓ Bắt đầu từ **quyết định** người dùng cần đưa ra. ![Nên: Bắt đầu từ quyết định người dùng cần đưa ra.](images/dashboard-layout/do-bat-dau-tu-quyet-dinh-nguoi.png)
- ✓ Hiện 3–5 chỉ số chính ở trên cùng, kèm kỳ và so sánh. ![Nên: Hiện 3–5 chỉ số chính ở trên cùng, kèm kỳ và so sánh.](images/dashboard-layout/do-hien-3-5-chi-so-chinh.png)
- ✓ Giải thích mỗi chỉ số bằng tooltip hoặc định nghĩa. ![Nên: Giải thích mỗi chỉ số bằng tooltip hoặc định nghĩa.](images/dashboard-layout/do-giai-thich-moi-chi-so-bang.png)
- ✗ Hiện chỉ số không có ngữ cảnh (kỳ, mục tiêu, xu hướng). ![Không nên: Hiện chỉ số không có ngữ cảnh (kỳ, mục tiêu, xu hướng).](images/dashboard-layout/dont-hien-chi-so-khong-co-ngu.png)
- ✗ Thêm biểu đồ chỉ để lấp chỗ trống. ![Không nên: Thêm biểu đồ chỉ để lấp chỗ trống.](images/dashboard-layout/dont-them-bieu-do-chi-de-lap.png)
- ✗ Dùng từ viết tắt không giải thích. ![Không nên: Dùng từ viết tắt không giải thích.](images/dashboard-layout/dont-dung-tu-viet-tat-khong-giai.png)

### Accessibility

- ✓ Biểu đồ có tóm tắt bằng chữ hoặc bảng dữ liệu. ![Nên: Biểu đồ có tóm tắt bằng chữ hoặc bảng dữ liệu.](images/dashboard-layout/do-bieu-do-co-tom-tat-bang.png)
- ✓ Thứ tự focus hợp lý giữa các widget. ![Nên: Thứ tự focus hợp lý giữa các widget.](images/dashboard-layout/do-thu-tu-focus-hop-ly-giua.png)
- ✓ Thông báo làm mới dữ liệu một cách nhẹ nhàng. ![Nên: Thông báo làm mới dữ liệu một cách nhẹ nhàng.](images/dashboard-layout/do-thong-bao-lam-moi-du-lieu.png)
- ✗ Chỉ dựa vào màu trong biểu đồ. ![Không nên: Chỉ dựa vào màu trong biểu đồ.](images/dashboard-layout/dont-chi-dua-vao-mau-trong-bieu.png)
- ✗ Tự làm mới theo cách làm focus bị dịch chuyển. ![Không nên: Tự làm mới theo cách làm focus bị dịch chuyển.](images/dashboard-layout/dont-tu-lam-moi-theo-cach-lam.png)

### Visual design

- ✓ Thứ bậc rõ ràng: KPI, rồi xu hướng, rồi chi tiết. ![Nên: Thứ bậc rõ ràng: KPI, rồi xu hướng, rồi chi tiết.](images/dashboard-layout/do-thu-bac-ro-rang-kpi-roi.png)
- ✓ Chừa chỗ cho trạng thái loading và trống. ![Nên: Chừa chỗ cho trạng thái loading và trống.](images/dashboard-layout/do-chua-cho-cho-trang-thai-loading.png)
- ✓ Màu biểu đồ nhất quán giữa các widget. ![Nên: Màu biểu đồ nhất quán giữa các widget.](images/dashboard-layout/do-mau-bieu-do-nhat-quan-giua.png)
- ✗ Để mọi widget có độ nổi bật như nhau. ![Không nên: Để mọi widget có độ nổi bật như nhau.](images/dashboard-layout/dont-de-moi-widget-co-do-noi.png)
- ✗ Dùng trang trí cạnh tranh với dữ liệu. ![Không nên: Dùng trang trí cạnh tranh với dữ liệu.](images/dashboard-layout/dont-dung-trang-tri-canh-tranh-voi.png)

### Interaction

- ✓ Có khoảng ngày và bộ lọc chung áp dụng cho mọi widget. ![Nên: Có khoảng ngày và bộ lọc chung áp dụng cho mọi widget.](images/dashboard-layout/do-co-khoang-ngay-va-bo-loc.png)
- ✓ Cho đi sâu từ một chỉ số xuống chi tiết. ![Nên: Cho đi sâu từ một chỉ số xuống chi tiết.](images/dashboard-layout/do-cho-di-sau-tu-mot-chi.png)
- ✓ Hiện thời điểm cập nhật gần nhất. ![Nên: Hiện thời điểm cập nhật gần nhất.](images/dashboard-layout/do-hien-thoi-diem-cap-nhat-gan.png)
- ✗ Để các widget dùng khoảng ngày khác nhau mà không nói rõ. ![Không nên: Để các widget dùng khoảng ngày khác nhau mà không nói rõ.](images/dashboard-layout/dont-de-cac-widget-dung-khoang-ngay.png)
- ✗ Giấu hành động chính sau hover. ![Không nên: Giấu hành động chính sau hover.](images/dashboard-layout/dont-giau-hanh-dong-chinh-sau-hover.png)

### Layout & positioning

- ✓ Lưới 12 cột, kích thước card nhất quán. ![Nên: Lưới 12 cột, kích thước card nhất quán.](images/dashboard-layout/do-luoi-12-cot-kich-thuoc-card.png)
- ✓ Trên mobile, xếp widget theo thứ tự ưu tiên. ![Nên: Trên mobile, xếp widget theo thứ tự ưu tiên.](images/dashboard-layout/do-tren-mobile-xep-widget-theo-thu.png)
- ✗ Để widget nhảy vị trí giữa các breakpoint. ![Không nên: Để widget nhảy vị trí giữa các breakpoint.](images/dashboard-layout/dont-de-widget-nhay-vi-tri-giua.png)
- ✗ Bắt cuộn ngang mới thấy chỉ số chính. ![Không nên: Bắt cuộn ngang mới thấy chỉ số chính.](images/dashboard-layout/dont-bat-cuon-ngang-moi-thay-chi.png)

## Pattern liên quan

- [Data table](oxu-data-data-table.md)
- [Filter panel](oxu-data-filter-panel.md)
- [Timeline](oxu-data-timeline.md)
