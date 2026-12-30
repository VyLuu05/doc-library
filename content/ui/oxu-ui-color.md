---
title: Color
category: UI Foundation
description: Bảng màu OXU: màu cốt lõi, màu ngữ nghĩa, màu thương hiệu, thang màu 50–900 và quy tắc tương phản.
updatedAt: 2026-12-30
tags: [OXU, UI Foundation]
status: published
order: 10
series: UI Foundation
---

## Tổng quan

Màu trong OXU có vai trò rõ ràng: **Primary** cho hành động quan trọng nhất, **neutral** (đen, xám) cho chữ và bề mặt, **semantic** chỉ để báo trạng thái, và **brand colors** cho nhận diện sản phẩm, danh mục và biểu đồ.

## Màu cốt lõi

| Tên | Hex | Dùng cho |
| --- | --- | --- |
| Primary / Blue | `#026EEE` | Hành động chính, link, trạng thái đã chọn, focus. |
| Dark | `#0B0809` | Chữ chính và tiêu đề. |
| Gray | `#444746` | Chữ phụ và icon. |

## Màu ngữ nghĩa

| Tên | Hex | Dùng cho |
| --- | --- | --- |
| Success | `#2FA304` | Thông báo thành công, trạng thái hoàn tất. |
| Warning | `#FF9500` | Cảnh báo và trạng thái rủi ro. |
| Destructive / Error | `#DC2626` | Lỗi và hành động phá huỷ. |

## Màu thương hiệu

Dùng cho nhận diện sản phẩm, danh mục, biểu đồ và minh hoạ. Mỗi màu có thang đầy đủ 50–900 (xem phần Thang màu).

| Tên | Hex | Tên | Hex |
| --- | --- | --- | --- |
| Gray | `#4C6075` | Gold | `#FAAD14` |
| Blue | `#026EEE` | Lime | `#A0D911` |
| Green | `#2FA304` | Volcano | `#FA541C` |
| Orange | `#FF9500` | Purple | `#9333EA` |
| Red | `#DC2626` | Magenta | `#EB2F96` |
| Yellow | `#FFDA44` | Indigo | `#5856D6` |
| Teal | `#30B0C7` | Brown | `#A2845E` |
| Cyan | `#13C2C2` |  |  |

## Gradient và màu hover

| Tên | Giá trị | Dùng cho |
| --- | --- | --- |
| Gradient 1 | `#0168ED` → `#00A4D5` | Vùng hero và điểm nhấn thương hiệu. |
| bg-primary-hover | `#F6F9FD` | Nền hover cho hàng và mục trung tính. |
| bg-variant-blue-hover | `#E8F2FF` | Nền hover cho mục màu xanh (đã chọn). |
| bg-variant-grey-hover | `#E6E6E6` | Nền hover cho mục màu xám. |

Figma còn có **Product Color Palette** (bảng màu và UI template riêng cho từng sản phẩm) và **Menu States**. Lấy trực tiếp từ Figma khi thiết kế cho một sản phẩm cụ thể.

## Thang màu

Bước **500** là màu gốc của mỗi thang, ví dụ Blue 500 `#026EEE`.

| Màu | 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| blue | `#EBF5FF` | `#CFE2FA` | `#92C1F8` | `#60A4F4` | `#3088F1` | `#026EEE` | `#025ECA` | `#014EA9` | `#013F88` | `#01316B` |
| gray | `#F4F4F4` | `#E8EBED` | `#B2BBC4` | `#8E9BA8` | `#6D7E91` | `#4C6075` | `#415263` | `#364453` | `#2B3743` | `#222B35` |
| black | `#ECEFF3` | `#BDC2C8` | `#92989F` | `#6E747B` | `#51565C` | `#3A3E44` | `#2A2D32` | `#1D1F23` | `#111315` | `#0B0809` |
| green | `#F0F9EC` | `#CDE9C3` | `#A6D793` | `#7CC561` | `#54B431` | `#2FA304` | `#288B03` | `#217403` | `#1B5D02` | `#154902` |
| orange | `#FFF7ED` | `#FFEACB` | `#FFD191` | `#FFBC5E` | `#FFA82E` | `#FF9500` | `#D97F00` | `#B56A00` | `#915500` | `#734300` |
| red | `#FFF2F2` | `#FFE6E6` | `#F5B0B0` | `#E97676` | `#E24D4D` | `#DC2626` | `#BB2020` | `#9C1B1B` | `#7D1616` | `#631111` |
| yellow | `#FDF7E6` | `#FAEDC4` | `#F6DE95` | `#F2CF63` | `#EEC134` | `#EAB308` | `#C79807` | `#A67F06` | `#856605` | `#695104` |
| teal | `#EAF7F9` | `#CDECF2` | `#A6DDE7` | `#7DCDDC` | `#55BED1` | `#30B0C7` | `#2996A9` | `#227D8D` | `#1B6471` | `#164F5A` |
| cyan | `#E7F9F9` | `#C6F0F0` | `#9AE5E5` | `#6AD9D9` | `#3DCDCD` | `#13C2C2` | `#10A5A5` | `#0D8A8A` | `#0B6F6F` | `#095757` |
| gold | `#FFF7E8` | `#FEEBC7` | `#FDDC9A` | `#FCCB6B` | `#FBBC3E` | `#FAAD14` | `#D59311` | `#B27B0E` | `#8F630B` | `#704E09` |
| lime | `#F6FBE7` | `#E8F6C6` | `#D6EF99` | `#C3E769` | `#B1E03C` | `#A0D911` | `#88B80E` | `#729A0C` | `#5B7C0A` | `#486208` |
| volcano | `#FFEEE8` | `#FED6C9` | `#FDB59D` | `#FC9370` | `#FB7345` | `#FA541C` | `#D54718` | `#B23C14` | `#8F3010` | `#70260D` |
| purple | `#F4EBFD` | `#E5CEFA` | `#D1A7F6` | `#BB7EF2` | `#A658EE` | `#9333EA` | `#7D2BC7` | `#6824A6` | `#541D85` | `#421769` |
| magenta | `#FDEAF5` | `#FACDE6` | `#F6A6D2` | `#F27CBD` | `#EF54A9` | `#EB2F96` | `#C82880` | `#A7216B` | `#861B56` | `#6A1544` |
| indigo | `#EEEEFB` | `#D7D6F5` | `#B7B6ED` | `#9695E5` | `#7674DD` | `#5856D6` | `#4B49B6` | `#3E3D98` | `#32317A` | `#282760` |
| brown | `#F6F3EF` | `#E9E1D8` | `#D7CABA` | `#C4B29A` | `#B39A7B` | `#A2845E` | `#8A7050` | `#735E43` | `#5C4B36` | `#493B2A` |

Thang gray có thêm các bước rất nhạt: 1000 `#ECEFF3`, 1100 `#E5E9EE`, 1200 `#F9F9F9`, dùng cho nền trang và bề mặt.

Lưu ý: Yellow trong bảng màu thương hiệu là `#FFDA44`, nhưng bước 500 của thang yellow là `#EAB308`. Hai giá trị này đang khác nhau trên Confluence.

## Tương phản

So với nền trắng. WCAG 2.1 AA yêu cầu 4.5:1 cho chữ thường và 3:1 cho chữ lớn và thành phần UI.

| Màu | Tương phản trên nền trắng | Dùng cho chữ |
| --- | --- | --- |
| Primary `#026EEE` | 4.7:1 | Đạt cho chữ và nút chữ trắng nền xanh. |
| Dark `#0B0809` | 19.9:1 | Đạt. |
| Gray `#444746` | 9.4:1 | Đạt. |
| Error `#DC2626` | 4.8:1 | Đạt. |
| Success `#2FA304` | 3.3:1 | Chỉ cho icon và chữ lớn. Với chữ, dùng green 700 `#217403` (5.9:1). |
| Warning `#FF9500` | 2.2:1 | Không dùng cho chữ. Với chữ, dùng orange 800 `#915500` (6.0:1). |

## Best practices

### Primary

- ✓ Dùng Primary cho hành động quan trọng nhất và trạng thái đã chọn chính, như Create workspace hoặc Submit request. ![Nên: Dùng Primary cho hành động quan trọng nhất và trạng thái đã chọn chính, như Create workspace hoặc Submit request.](images/color/do-dung-primary-cho-hanh-dong-quan.png)
- ✗ Dùng Primary để trang trí, cho hành động phụ hoặc các thành phần tranh giành sự chú ý. ![Không nên: Dùng Primary để trang trí, cho hành động phụ hoặc các thành phần tranh giành sự chú ý.](images/color/dont-dung-primary-de-trang-tri-cho.png)

### Neutrals

- ✓ Dùng thang đen và xám cho chữ, viền, đường phân cách và bề mặt: Dark cho chữ chính, Gray cho chữ phụ, gray 1000–1200 cho nền. ![Nên: Dùng thang đen và xám cho chữ, viền, đường phân cách và bề mặt: Dark cho chữ chính, Gray cho chữ phụ, gray 1000–1200 cho nền.](images/color/do-dung-thang-den-va-xam-cho.png)
- ✗ Dùng màu thương hiệu cho chữ nội dung. ![Không nên: Dùng màu thương hiệu cho chữ nội dung.](images/color/dont-dung-mau-thuong-hieu-cho-chu.png)

### Semantic

- ✓ Chỉ dùng Success, Warning và Error để báo trạng thái, luôn kèm icon và chữ. ![Nên: Chỉ dùng Success, Warning và Error để báo trạng thái, luôn kèm icon và chữ.](images/color/do-chi-dung-success-warning-va-error.png)
- ✗ Dùng màu ngữ nghĩa để trang trí hoặc làm thương hiệu. ![Không nên: Dùng màu ngữ nghĩa để trang trí hoặc làm thương hiệu.](images/color/dont-dung-mau-ngu-nghia-de-trang.png)

### Brand colors

- ✓ Dùng màu thương hiệu cho nhận diện sản phẩm, danh mục, tag và biểu đồ: bước nhạt (50–100) cho nền, 500–700 cho icon và điểm nhấn. ![Nên: Dùng màu thương hiệu cho nhận diện sản phẩm, danh mục, tag và biểu đồ: bước nhạt (50–100) cho nền, 500–700 cho icon và điểm nhấn.](images/color/do-dung-mau-thuong-hieu-cho-nhan.png)
- ✗ Thêm màu hoặc biến thể chưa được duyệt làm loãng thương hiệu OXU. ![Không nên: Thêm màu hoặc biến thể chưa được duyệt làm loãng thương hiệu OXU.](images/color/dont-them-mau-hoac-bien-the-chua.png)

### Gradient

- ✓ Dùng Gradient 1 tiết chế, ở vùng hero và điểm nhấn thương hiệu. ![Nên: Dùng Gradient 1 tiết chế, ở vùng hero và điểm nhấn thương hiệu.](images/color/do-dung-gradient-1-tiet-che-o.png)
- ✗ Dùng gradient phía sau nội dung dày đặc hoặc dữ liệu quan trọng. ![Không nên: Dùng gradient phía sau nội dung dày đặc hoặc dữ liệu quan trọng.](images/color/dont-dung-gradient-phia-sau-noi-dung.png)

### Links

- ✓ Link trong đoạn văn dùng Primary kèm gạch chân, tách biệt rõ với chữ xung quanh. ![Nên: Link trong đoạn văn dùng Primary kèm gạch chân, tách biệt rõ với chữ xung quanh.](images/color/do-link-trong-doan-van-dung-primary.png)
- ✗ Chỉ dùng màu để nhận biết link. ![Không nên: Chỉ dùng màu để nhận biết link.](images/color/dont-chi-dung-mau-de-nhan-biet.png)

### Accessibility

- ✓ Luôn thêm icon, nhãn hoặc hoa văn bên cạnh màu. ![Nên: Luôn thêm icon, nhãn hoặc hoa văn bên cạnh màu.](images/color/do-luon-them-icon-nhan-hoac-hoa.png)
- ✗ Chỉ dựa vào màu để truyền tải thông tin. ![Không nên: Chỉ dựa vào màu để truyền tải thông tin.](images/color/dont-chi-dua-vao-mau-de-truyen.png)

## Pattern liên quan

- [Typography](oxu-ui-typography.md)
- [Gradient](oxu-ui-gradient.md)
- [Overlay](oxu-ui-overlay.md)
