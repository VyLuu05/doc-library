---
title: Typography
category: UI Foundation
description: Font Inter, thang chữ Display/Heading/Paragraph, độ đậm và cách định dạng nhấn mạnh trong OXU.
updatedAt: 2026-12-30
tags: [OXU, UI Foundation]
status: published
order: 11
series: UI Foundation
---

## Tổng quan

OXU dùng **Inter**, một typeface thiết kế cho màn hình với nét chữ rõ ở cỡ nhỏ. Mọi style đều dùng **line height 140%**. Mỗi style có 4 độ đậm: **Regular (400)**, **Medium (500)**, **Semi Bold (600)** và **Bold (700)**. Tên style trong Figma theo mẫu `Body Text/Large/Bold`.

## Thang chữ

| Style | Cỡ | Line height | Dùng cho |
| --- | --- | --- | --- |
| Display 1–10 | 80, 76, 72, 68, 64, 60, 56, 52, 48, 44 px | 140% | Chỉ cho hero marketing và landing page. |
| Heading H1 | 40 px | 140% | Tiêu đề trang. |
| Heading H2 | 36 px | 140% | Section chính. |
| Heading H3 | 32 px | 140% | Section con. |
| Heading H4 | 28 px | 140% | Tiêu đề card và panel. |
| Heading H5 | 24 px | 140% | Tiêu đề modal và section nhỏ. |
| Heading H6 | 20 px | 140% | Nhãn nhóm và tiêu đề nhỏ. |
| Paragraph Large | 18 px | 140% | Đoạn mở đầu và nội dung cần nhấn mạnh. |
| Paragraph Medium | 16 px | 140% | Chữ nội dung mặc định. |
| Paragraph Medium-15 | 15 px | 140% | Nội dung dày đặc. |
| Paragraph Small | 14 px | 140% | Chữ UI: nút, ô nhập, ô bảng. |
| Paragraph Small-13 | 13 px | 140% | Bảng gọn và metadata. |
| Paragraph XSmall | 12 px | 140% | Helper text, chú thích, badge. |
| Paragraph XXSmall | 10 px | 140% | Chỉ cho nhãn rất nhỏ; tránh dùng cho thông tin quan trọng. |

Không dùng chữ nhỏ hơn 16 px trong ô nhập của form trên mobile, để trình duyệt không tự phóng to.

## Định dạng nhấn mạnh

| Định dạng | Hướng dẫn | Ví dụ OXU |
| --- | --- | --- |
| Strong (Semi Bold / Bold) | Làm nổi thông tin chính, như tên mục sắp bị xoá hoặc số mục bị ảnh hưởng. | Delete Acme Portal? 12 projects will be removed. |
| Soft (chữ xám) | Dùng màu xám cho placeholder, giải thích, empty state, metadata và UI bị vô hiệu. | Gợi ý của trường và empty state. |
| Hyperlink | Dùng màu Primary kèm gạch chân. | View details |

## Best practices

### Headings

- ✓ Dùng H1 một lần mỗi trang; giữ thứ tự H1 → H6, không nhảy cấp. ![Nên: Dùng H1 một lần mỗi trang; giữ thứ tự H1 → H6, không nhảy cấp.](images/typography/do-dung-h1-mot-lan-moi-trang.png)
- ✗ Chọn cấp heading theo kích thước; hãy dùng đúng cấp và đúng style. ![Không nên: Chọn cấp heading theo kích thước; hãy dùng đúng cấp và đúng style.](images/typography/dont-chon-cap-heading-theo-kich-thuoc.png)

### Body

- ✓ Dùng Paragraph Medium (16 px) cho chữ để đọc; giữ mỗi dòng khoảng 60–80 ký tự. ![Nên: Dùng Paragraph Medium (16 px) cho chữ để đọc; giữ mỗi dòng khoảng 60–80 ký tự.](images/typography/do-dung-paragraph-medium-16-px-cho.png)
- ✗ Dùng Bold cho đoạn văn dài. ![Không nên: Dùng Bold cho đoạn văn dài.](images/typography/dont-dung-bold-cho-doan-van-dai.png)

### UI text

- ✓ Dùng Paragraph Small (14 px) Medium hoặc Semi Bold cho nút, badge, link, header bảng, phân trang và giá trị trong card. ![Nên: Dùng Paragraph Small (14 px) Medium hoặc Semi Bold cho nút, badge, link, header bảng, phân trang và giá trị trong card.](images/typography/do-dung-paragraph-small-14-px-medium.png)
- ✗ Dùng style chữ UI làm heading. ![Không nên: Dùng style chữ UI làm heading.](images/typography/dont-dung-style-chu-ui-lam-heading.png)

### Numbers

- ✓ Dùng chữ số đều độ rộng (tính năng `tnum` của Inter) trong bảng để các chữ số thẳng hàng. ![Nên: Dùng chữ số đều độ rộng (tính năng tnum của Inter) trong bảng để các chữ số thẳng hàng.](images/typography/do-dung-chu-so-deu-do-rong.png)
- ✗ Dùng chữ số tỉ lệ (proportional) trong bảng. ![Không nên: Dùng chữ số tỉ lệ (proportional) trong bảng.](images/typography/dont-dung-chu-so-ti-le-proportional.png)

## Pattern liên quan

- [Color](oxu-ui-color.md)
- [Layout: Grid và spacing](oxu-ui-layout.md)
- [Focus](oxu-ui-focus.md)
