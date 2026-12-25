---
title: Select group
category: Form controls
description: Select group hiển thị các lựa chọn liên quan dưới dạng tile để người dùng so sánh và chọn một.
updatedAt: 2026-12-25
tags: [OXU, UI Components, Form controls]
status: published
order: 113
series: Form controls
---

## Tổng quan

Select group hiển thị các lựa chọn liên quan dưới dạng **tile có thể chọn**, để người dùng so sánh và chọn một. Các lựa chọn loại trừ nhau; dùng select group để làm nổi một lựa chọn duy nhất và giúp so sánh nhanh.

## Biến thể

| Biến thể | Cách dùng |
| --- | --- |
| Vertical selection group | Khuyến nghị cho form control vì dễ lướt và dễ đọc hơn. |
| Horizontal selection group | Chỉ dùng cho ít lựa chọn, thường dưới 4. Nhiều hơn thì dùng bố cục dọc. |

## Trạng thái

| Trạng thái | Mô tả |
| --- | --- |
| Default | Lựa chọn chưa được chọn. |
| Hover / Focused | Style hover và focus ring nhìn thấy được. |
| Selected | Lựa chọn đã chọn được làm nổi rõ ràng. |
| Disabled | Lựa chọn không khả dụng. |

## Best practices

### Khi nào dùng

- ✓ Dùng khi việc so sánh và chuyển giữa các lựa chọn mang lại giá trị. ![Nên: Dùng khi việc so sánh và chuyển giữa các lựa chọn mang lại giá trị.](images/select-group/do-dung-khi-viec-so-sanh-va.png)
- ✗ Dùng cho chỉ một lựa chọn. ![Không nên: Dùng cho chỉ một lựa chọn.](images/select-group/dont-dung-cho-chi-mot-lua-chon.png)
- ✗ Dùng cho danh sách dài hoặc khi việc chuyển đổi ít giá trị. ![Không nên: Dùng cho danh sách dài hoặc khi việc chuyển đổi ít giá trị.](images/select-group/dont-dung-cho-danh-sach-dai-hoac.png)

### Lựa chọn

- ✓ Chỉ cho phép chọn một. ![Nên: Chỉ cho phép chọn một.](images/select-group/do-chi-cho-phep-chon-mot.png)
- ✗ Cho phép chọn nhiều; hãy dùng checkbox. ![Không nên: Cho phép chọn nhiều; hãy dùng checkbox.](images/select-group/dont-cho-phep-chon-nhieu-hay-dung.png)

### Bố cục

- ✓ Luôn hiện tất cả lựa chọn, xuống dòng khi cần. ![Nên: Luôn hiện tất cả lựa chọn, xuống dòng khi cần.](images/select-group/do-luon-hien-tat-ca-lua-chon.png)
- ✓ Giữ khoảng cách dọc 32 px với các component khác. ![Nên: Giữ khoảng cách dọc 32 px với các component khác.](images/select-group/do-giu-khoang-cach-doc-32-px.png)
- ✗ Giấu lựa chọn trong thanh cuộn ngang trên viewport nhỏ. ![Không nên: Giấu lựa chọn trong thanh cuộn ngang trên viewport nhỏ.](images/select-group/dont-giau-lua-chon-trong-thanh-cuon.png)

### Accessibility

- ✓ Dùng ngữ nghĩa radio (`role="radiogroup"`) để trình đọc màn hình thông báo đây là lựa chọn duy nhất. ![Nên: Dùng ngữ nghĩa radio (role="radiogroup") để trình đọc màn hình thông báo đây là lựa chọn duy nhất.](images/select-group/do-dung-ngu-nghia-radio-role-radiogroup.png)
- ✓ Mỗi lựa chọn cần nhãn nhìn thấy được. ![Nên: Mỗi lựa chọn cần nhãn nhìn thấy được.](images/select-group/do-moi-lua-chon-can-nhan-nhin.png)
- ✓ Dùng được hoàn toàn bằng bàn phím (Tab để tới, Enter hoặc Space để kích hoạt) với focus ring nhìn thấy được. ![Nên: Dùng được hoàn toàn bằng bàn phím (Tab để tới, Enter hoặc Space để kích hoạt) với focus ring nhìn thấy được.](images/select-group/do-dung-duoc-hoan-toan-bang-ban.png)

## Pattern liên quan

- [Radio Button](oxu-comp-radio-button.md)
- [Checkbox](oxu-comp-checkbox.md)
- [Multi-step wizard](oxu-workflow-multi-step-wizard.md)
