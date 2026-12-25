---
title: Date Picker
category: Form controls
description: Date Picker cho phép nhập hoặc chọn ngày, khoảng ngày từ lịch, với định dạng OXU và tuần bắt đầu từ thứ Hai.
updatedAt: 2026-12-25
tags: [OXU, UI Components, Form controls]
status: published
order: 118
series: Form controls
---

## Tổng quan

Date picker cho phép người dùng nhập hoặc chọn một ngày hay một khoảng ngày từ lịch. Người dùng luôn có thể gõ ngày vào trường thay vì dùng lịch.

Hiện ngày theo định dạng OXU (15 Oct, kèm năm khi khác năm hiện tại) và bắt đầu tuần từ thứ Hai cho người dùng châu Âu.

## Biến thể

| Biến thể | Cách dùng |
| --- | --- |
| Single date | Trường có icon lịch; lịch mở bên dưới trường. Dùng cho hạn chót, ngày bắt đầu và ngày hết hạn. |
| Date range | Hai trường liên kết (Start date, End date) với lịch hai tháng trên desktop. Dùng cho báo cáo, audit log và bộ lọc. |
| Preset ranges | Danh sách lối tắt cạnh lịch: Today, Yesterday, Last 7 days, Last 30 days, Custom. Dùng trong bộ lọc analytics và log. |
| Date and time | Date picker kèm trường giờ (định dạng 24 giờ). Dùng cho lịch gửi và khung giờ bảo trì. |

## Trạng thái

| Trạng thái | Mô tả |
| --- | --- |
| Default | Trường trống có gợi ý định dạng, hoặc ngày đã chọn. |
| Hover | Trường hoặc một ngày trong lịch được làm nổi. |
| Focused | Focus ring nhìn thấy được trên trường hoặc ngày đang focus. |
| Open | Lịch đang hiện. Hôm nay có viền; ngày đã chọn tô màu Primary. |
| Range in progress | Sau khi chọn ngày bắt đầu, các ngày tới vị trí con trỏ được làm nổi. |
| Disabled days | Ngày ngoài khoảng cho phép bị làm xám và không chọn được. |
| Error | Ngày gõ vào không hợp lệ hoặc ngoài khoảng; thông báo lỗi giải thích khoảng cho phép. |
| Disabled | Toàn bộ trường không dùng được. |

## Cách dùng

- Dùng date picker khi người dùng cần nhìn lịch (thứ trong tuần, khoảng ngày). Với ngày ai cũng nhớ như ngày sinh, một text field thường sẽ nhanh hơn.
- Chấp nhận ngày gõ ở các định dạng phổ biến và chuyển sang định dạng OXU.
- Giữ lịch trong viewport; trên mobile, mở lịch trong bottom sheet.

Lưu ý: trang Date input trong cụm Forms (UX) dùng mẫu MM/DD/YYYY, khác với định dạng OXU (15 Oct) ở đây.

## Best practices

### Chọn ngày

- ✓ Đóng lịch sau khi chọn một ngày. ![Nên: Đóng lịch sau khi chọn một ngày.](images/date-picker/do-dong-lich-sau-khi-chon-mot.png)
- ✓ Hiện nút Cancel và Apply cho khoảng ngày. ![Nên: Hiện nút Cancel và Apply cho khoảng ngày.](images/date-picker/do-hien-nut-cancel-va-apply-cho.png)
- ✓ Giới hạn ngày chọn được trong khoảng hợp lệ (ví dụ không cho chọn ngày quá khứ khi đặt lịch). ![Nên: Giới hạn ngày chọn được trong khoảng hợp lệ (ví dụ không cho chọn ngày quá khứ khi đặt lịch).](images/date-picker/do-gioi-han-ngay-chon-duoc-trong.png)
- ✗ Bắt người dùng bấm qua nhiều tháng; hãy thêm bộ chọn tháng và năm. ![Không nên: Bắt người dùng bấm qua nhiều tháng; hãy thêm bộ chọn tháng và năm.](images/date-picker/dont-bat-nguoi-dung-bam-qua-nhieu.png)

### Định dạng

- ✗ Dùng định dạng số dễ hiểu nhầm như 03/04. ![Không nên: Dùng định dạng số dễ hiểu nhầm như 03/04.](images/date-picker/dont-dung-dinh-dang-so-de-hieu.png)

### Accessibility

- ✓ Trường có nhãn nhìn thấy được; nút lịch có tên truy cập được, như Choose date. ![Nên: Trường có nhãn nhìn thấy được; nút lịch có tên truy cập được, như Choose date.](images/date-picker/do-truong-co-nhan-nhin-thay-duoc.png)
- ✓ Phím mũi tên di chuyển giữa các ngày, Page Up / Page Down đổi tháng, Enter để chọn và Esc để đóng lịch. ![Nên: Phím mũi tên di chuyển giữa các ngày, Page Up / Page Down đổi tháng, Enter để chọn và Esc để đóng lịch.](images/date-picker/do-phim-mui-ten-di-chuyen-giua.png)
- ✓ Thông báo ngày đã chọn đầy đủ (ví dụ “Wednesday, 15 October”). ![Nên: Thông báo ngày đã chọn đầy đủ (ví dụ “Wednesday, 15 October”).](images/date-picker/do-thong-bao-ngay-da-chon-day.png)
- ✓ Người dùng luôn có thể gõ ngày mà không cần mở lịch. ![Nên: Người dùng luôn có thể gõ ngày mà không cần mở lịch.](images/date-picker/do-nguoi-dung-luon-co-the-go.png)

## Pattern liên quan

- [Date input](oxu-forms-date-input.md)
- [Filter panel](oxu-data-filter-panel.md)
- [Text input](oxu-comp-text-input.md)
