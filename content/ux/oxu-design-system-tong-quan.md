---
title: "OXU Design System: Tổng quan"
category: OXU Design System
description: OXU Design System là gì, áp dụng cho sản phẩm nào, mỗi vai trò nên đọc gì trước và cách dùng hệ thống cho đúng.
updatedAt: 2026-12-22
tags: [Design system, OXU, Tổng quan]
status: published
order: 3
readTime: 5
series: OXU Design System
---

## OXU Design System là gì?

OXU Design System là bộ **nguyên tắc, hướng dẫn, component và flow** dùng chung mà Silver Tiger dùng để thiết kế và xây dựng **hệ sinh thái OXU**, gồm Workspace, Identity, Pass, Guard, Access, KMS, Drive, Note, Chat, Mail, Copilot, Data, Marketplace và các sản phẩm khác.

Nhiều nhóm cùng xây sản phẩm OXU song song. Nếu không có một hệ thống chung, mỗi nhóm sẽ tự thiết kế lại cùng một nút bấm, cùng một bảng dữ liệu, cùng một thông báo lỗi. Kết quả là sản phẩm thiếu nhất quán và tốn thời gian.

Design system giải quyết việc đó: các nhóm dùng lại những phần đã có, nhờ vậy sản phẩm trông và hoạt động giống nhau, và nhóm có thời gian tập trung vào **vấn đề thật của khách hàng**.

> Nói đơn giản: đừng thiết kế lại thứ đã có. Hãy dùng lại, và dành sức cho vấn đề của người dùng.

## Phạm vi áp dụng

- **Sản phẩm:** mọi web app, admin console, email và trang marketing có hiển thị giao diện OXU.
- **Khách hàng:** doanh nghiệp B2B ở châu Âu. Giao diện **chỉ dùng tiếng Anh** (chính tả US English), giá hiển thị bằng **USD**.
- **Khả năng tiếp cận:** mọi sản phẩm hướng tới chuẩn **WCAG 2.1 AA**.

## Bạn nên đọc gì trước?

Mỗi vai trò có một lộ trình đọc riêng. Đọc theo thứ tự từ trái sang phải.

| Bạn là | Nên đọc |
| --- | --- |
| **Product designer** | Design Principles → UI Foundation → UI Components → UX Patterns |
| **Developer** | UI Foundation (màu, chữ, spacing, elevation) → UI Components (trạng thái và accessibility) |
| **Product manager** | UX Patterns → Flow Guidelines |
| **Người viết nội dung giao diện** | UX Writing Guideline và các trang chi tiết của nó |
| **Marketing** | Branding Guideline |

## Bộ hướng dẫn gồm những gì?

Hệ thống chia thành 8 phần. Phần **Design Foundation** chỉ là trang tổng hợp, dẫn sang 5 phần nền tảng bên dưới; Components và Flows là hai phần thực hành.

| Phần | Nội dung | Dùng để |
| --- | --- | --- |
| **Design Principles** | Các nguyên tắc đứng sau mọi quyết định thiết kế. | Chọn giữa các phương án và giải thích vì sao chọn. |
| **UX Patterns** | Cách giải quyết lặp lại cho các vấn đề B2B phổ biến: điều hướng, bảng, form, phản hồi, hành động phá huỷ, phân quyền, AI. | Giải quyết cùng một vấn đề theo cùng một cách ở mọi sản phẩm. |
| **UX Writing** | Giọng văn, ngữ pháp, định dạng (ngày, giờ, USD) và câu chữ mẫu cho các tình huống thường gặp. | Viết mọi đoạn chữ trên giao diện, email và thông báo. |
| **UI Foundation** | Màu, typography, layout, page template, elevation, border, focus, overlay, motion, icon, logo, minh hoạ. | Áp dụng nền tảng thị giác cho đúng. |
| **Branding** | Kiến trúc thương hiệu, tên sản phẩm, cách dùng logo, màu thương hiệu, mascot. | Dùng thương hiệu OXU, tên sản phẩm và logo cho đúng. |
| **UI Components** | Toàn bộ component OXU kèm biến thể, trạng thái, cách dùng và accessibility. | Chọn và dùng component có sẵn. |
| **Flow Guidelines** | Các luồng người dùng từng bước (đăng nhập, mời thành viên, import/export, AI) kèm nhánh lỗi. | Thiết kế luồng hoàn chỉnh, không bỏ sót trường hợp lỗi. |

## File thiết kế

Toàn bộ foundations, component, page template và branding nằm trong thư viện **Figma** của design system.

Khi hướng dẫn và Figma khác nhau, **Figma là nguồn chuẩn**. Hãy báo cho người phụ trách trang để cập nhật lại hướng dẫn.

## Cách dùng design system

1. Bắt đầu từ một **page template**, **pattern** hoặc **flow** có sẵn, trước khi thiết kế từ đầu.
2. Dùng **component** trong thư viện Figma đúng như nó vốn có. Không detach, không tự đổi style.
3. Viết mọi chữ trên giao diện theo **UX Writing Guideline**.
4. Kiểm tra accessibility: độ tương phản, thao tác bằng bàn phím, focus và nhãn.
5. Chỉ tạo cái mới khi không có phần nào sẵn có giải quyết được nhu cầu của người dùng, và đề xuất nó vào design system (xem bên dưới).

## Đóng góp và phản hồi

- **Thấy lỗi hoặc thiếu sót?** Bình luận trên trang hướng dẫn hoặc liên hệ người phụ trách trang đó.
- **Cần component, pattern hoặc flow mới?** Gửi cho người phụ trách trang ba thứ: vấn đề của người dùng, ví dụ tham khảo và bản thiết kế nháp. Người phụ trách sẽ review cùng nhóm design system trước khi đưa vào Figma và vào hướng dẫn.

## Tóm tắt

- OXU Design System giúp nhiều nhóm làm ra sản phẩm **nhất quán** mà không phải thiết kế lại từ đầu.
- Áp dụng cho sản phẩm B2B, giao diện tiếng Anh, giá USD, chuẩn WCAG 2.1 AA.
- Luôn bắt đầu từ thứ có sẵn: template, pattern, flow, component. Figma là nguồn chuẩn.
- Các bài tiếp theo trong series đi lần lượt qua từng phần: Principles, UX Patterns, UX Writing, Flows (mục UX) và UI Foundation, Branding, Components (mục UI).
