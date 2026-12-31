---
title: Icons
category: UI Foundation
description: Bộ icon theo Lucide: 18 nhóm, các set Icon menu, Icon access, icon trạng thái và quy tắc dùng icon trong OXU.
updatedAt: 2026-12-31
tags: [OXU, UI Foundation]
status: published
order: 19
series: UI Foundation
---

## Tổng quan

**Icon** làm rõ ý tưởng, hành động và ngữ cảnh. Icon hệ thống của OXU theo bộ **Lucide** (kiểu nét). Trang Figma **Icon** gồm thư viện **Icons/Line** và hai set **Icon menu**, **Icon access**.

Thư viện Icons/Line chia thành 18 nhóm: General, Arrows, Charts, Communication, Users, Media & devices, Alerts & feedback, Shapes, Security, Layout, Files, Editor, Development, Images, Finance & e-commerce, Time, Maps & travel và Weather. Dùng tên Lucide làm tên icon (ví dụ `calendar-plus-2`).

## Các set icon

| Set | Kích thước | Hướng dẫn |
| --- | --- | --- |
| Icon menu | 20 × 20 px | Icon điều hướng có 2 trạng thái: mặc định (outline) và đang mở (filled). Chỉ dùng icon filled cho trang hiện tại. |
| Icon access | 16 × 16 px | Icon UI nhỏ: chevron, first/last, add, close, search, help, notifications, time, calendar, hiện/ẩn mật khẩu. |
| Icon trạng thái | 16 px | Success (xanh lá), warning (cam), alert (tam giác cam), error (đỏ) và info (xanh dương). Luôn kèm chữ. |

## Best practices

### Cách dùng

- ✓ Dùng icon tiết chế: hoàn thiện bố cục trước, rồi mới thêm icon ở nơi nhãn cần hỗ trợ thị giác. ![Nên: Dùng icon tiết chế: hoàn thiện bố cục trước, rồi mới thêm icon ở nơi nhãn cần hỗ trợ thị giác.](images/icons/do-dung-icon-tiet-che-hoan-thien.png)
- ✓ Chỉ dùng icon không nhãn cho hành động quen thuộc (Delete, Edit, Close) hoặc khi thiếu chỗ, và luôn thêm tooltip cùng tên truy cập được (accessible name). ![Nên: Chỉ dùng icon không nhãn cho hành động quen thuộc (Delete, Edit, Close) hoặc khi thiếu chỗ, và luôn thêm tooltip cùng tên truy cập được (accessible name).](images/icons/do-chi-dung-icon-khong-nhan-cho.png)
- ✓ Dùng icon kèm nhãn để làm nổi một khái niệm hoặc củng cố nhãn. ![Nên: Dùng icon kèm nhãn để làm nổi một khái niệm hoặc củng cố nhãn.](images/icons/do-dung-icon-kem-nhan-de-lam.png)

### Kích thước

- ✓ 16 px cho hành động inline và phụ, mục dropdown, icon trong ô nhập. ![Nên: 16 px cho hành động inline và phụ, mục dropdown, icon trong ô nhập.](images/icons/do-16-px-cho-hanh-dong-inline.png)
- ✓ 20 px cho mục điều hướng, menu và nút. ![Nên: 20 px cho mục điều hướng, menu và nút.](images/icons/do-20-px-cho-muc-dieu-huong.png)

### Style

- ✗ Trộn icon outline và filled trong cùng một nhóm, trừ mục menu đang mở. ![Không nên: Trộn icon outline và filled trong cùng một nhóm, trừ mục menu đang mở.](images/icons/dont-tron-icon-outline-va-filled-trong.png)

### Màu

- ✓ Dùng một màu đặc khớp với nhãn. Icon tương tác mặc định dùng Gray `#444746` và Primary `#026EEE` khi đang mở. ![Nên: Dùng một màu đặc khớp với nhãn. Icon tương tác mặc định dùng Gray #444746 và Primary #026EEE khi đang mở.](images/icons/do-dung-mot-mau-dac-khop-voi.png)
- ✓ Giữ màu ngữ nghĩa cho icon trạng thái. ![Nên: Giữ màu ngữ nghĩa cho icon trạng thái.](images/icons/do-giu-mau-ngu-nghia-cho-icon.png)

### Canh lề

- ✓ Khớp với line height của nhãn và giữ khoảng cách đều giữa icon và nhãn. ![Nên: Khớp với line height của nhãn và giữ khoảng cách đều giữa icon và nhãn.](images/icons/do-khop-voi-line-height-cua-nhan.png)
- ✓ Canh giữa icon với nhãn ngắn; canh trên trái khi đặt cạnh chữ nhiều dòng. ![Nên: Canh giữa icon với nhãn ngắn; canh trên trái khi đặt cạnh chữ nhiều dòng.](images/icons/do-canh-giua-icon-voi-nhan-ngan.png)

## Pattern liên quan

- [Color](oxu-ui-color.md)
- [Logos](oxu-ui-logos.md)
- [Focus](oxu-ui-focus.md)
