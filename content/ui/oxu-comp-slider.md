---
title: Slider
category: Form controls
description: Slider cho phép chọn một giá trị hoặc một khoảng trên thanh trượt: standard, centered và range.
updatedAt: 2026-12-25
tags: [OXU, UI Components, Form controls]
status: published
order: 119
series: Form controls
---

## Tổng quan

Slider cho phép người dùng chọn một giá trị hoặc một khoảng trên thanh trượt, như âm lượng, độ sáng hoặc mức lọc. Dùng icon hoặc nhãn để thể hiện thang số hoặc thang tương đối, và áp dụng thay đổi ngay khi người dùng kéo tay cầm.

## Biến thể

| Biến thể | Cách dùng |
| --- | --- |
| Standard | Chọn một giá trị trong một khoảng. Dùng khi khoảng bắt đầu từ 0 hoặc từ đầu một chuỗi. |
| Centered | Chọn giá trị trong khoảng âm và dương. Dùng khi 0 hoặc giá trị mặc định nằm ở giữa. |
| Range | Đặt giá trị nhỏ nhất và lớn nhất trên một control. Giữ range slider nằm ngang để giảm tải nhận thức và đúng kỳ vọng của người dùng. |

## Trạng thái

| Trạng thái | Mô tả |
| --- | --- |
| Default | Trạng thái đứng yên. |
| Hover | Con trỏ đang ở trên tay cầm. |
| Focused | Focus ring nhìn thấy được trên tay cầm. |
| Dragging | Tay cầm đang được kéo; hiện giá trị hiện tại. |
| Disabled | Slider không khả dụng. |

## Best practices

### Khi nào dùng

- ✓ Chỉ dùng slider chỉ có icon khi biểu tượng đã rõ nghĩa mà không cần nhãn, như âm lượng hoặc độ sáng. ![Nên: Chỉ dùng slider chỉ có icon khi biểu tượng đã rõ nghĩa mà không cần nhãn, như âm lượng hoặc độ sáng.](images/slider/do-chi-dung-slider-chi-co-icon.png)
- ✗ Dùng slider cho khoảng rất nhỏ hoặc rất lớn, như 1–3 hoặc 1–1000. Hãy dùng dropdown hoặc trường nhập. ![Không nên: Dùng slider cho khoảng rất nhỏ hoặc rất lớn, như 1–3 hoặc 1–1000. Hãy dùng dropdown hoặc trường nhập.](images/slider/dont-dung-slider-cho-khoang-rat-nho.png)

### Bố cục

- ✓ Dùng range slider nằm ngang. ![Nên: Dùng range slider nằm ngang.](images/slider/do-dung-range-slider-nam-ngang.png)
- ✓ Trên mobile, làm slider toàn chiều rộng để chọn chính xác. ![Nên: Trên mobile, làm slider toàn chiều rộng để chọn chính xác.](images/slider/do-tren-mobile-lam-slider-toan-chieu.png)
- ✓ Thêm helper text khi người dùng cần hướng dẫn. ![Nên: Thêm helper text khi người dùng cần hướng dẫn.](images/slider/do-them-helper-text-khi-nguoi-dung.png)
- ✗ Dùng range slider dọc; tải nhận thức tăng thêm làm chúng khó dùng hơn. ![Không nên: Dùng range slider dọc; tải nhận thức tăng thêm làm chúng khó dùng hơn.](images/slider/dont-dung-range-slider-doc-tai-nhan.png)
- ✗ Đặt slider trên nền Gray 100, vì trùng màu với thanh trượt. ![Không nên: Đặt slider trên nền Gray 100, vì trùng màu với thanh trượt.](images/slider/dont-dat-slider-tren-nen-gray-100.png)

### Accessibility

- ✓ Dùng `role="slider"` với giá trị hiện tại, nhỏ nhất và lớn nhất. ![Nên: Dùng role="slider" với giá trị hiện tại, nhỏ nhất và lớn nhất.](images/slider/do-dung-role-slider-voi-gia-tri.png)
- ✓ Phím mũi tên đổi giá trị; Home và End nhảy tới hai đầu. ![Nên: Phím mũi tên đổi giá trị; Home và End nhảy tới hai đầu.](images/slider/do-phim-mui-ten-doi-gia-tri.png)
- ✓ Hiện giá trị bằng chữ, không chỉ bằng vị trí tay cầm. ![Nên: Hiện giá trị bằng chữ, không chỉ bằng vị trí tay cầm.](images/slider/do-hien-gia-tri-bang-chu-khong.png)

## Pattern liên quan

- [Number input](oxu-comp-number-input.md)
- [Filter panel](oxu-data-filter-panel.md)
- [Dropdown](oxu-comp-dropdown.md)
