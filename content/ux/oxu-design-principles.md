---
title: "OXU Design System: Design Principles"
category: OXU Design System
description: Bốn nguyên tắc đứng sau mọi quyết định thiết kế OXU và cách dùng chúng để chọn giữa các phương án.
updatedAt: 2026-12-22
tags: [Design system, OXU, Nguyên tắc]
status: published
order: 4
readTime: 4
series: OXU Design System
---

## Nguyên tắc dùng để làm gì?

Design Principles là **bốn nguyên tắc** đứng sau mọi quyết định thiết kế trong OXU. Khi có hai phương án đều "trông ổn", nguyên tắc giúp bạn chọn một phương án và **giải thích được vì sao**.

Bốn nguyên tắc gồm:

1. Design with confidence: thiết kế dựa trên hiểu biết.
2. Build trust: xây dựng niềm tin.
3. Simplicity: đơn giản.
4. Advocate for inclusivity: thiết kế cho tất cả mọi người.

## 1. Design with confidence

**Hiểu sản phẩm và người dùng** để tạo ra giải pháp **đúng vấn đề** và **có tác động thật**.

Tự tin ở đây không có nghĩa là làm theo cảm tính. Nó đến từ việc bạn biết rõ người dùng là ai, họ đang cố làm gì và sản phẩm đang giải quyết vấn đề nào.

Áp dụng:

- Trước khi vẽ, trả lời được: người dùng này là ai, họ cần hoàn thành việc gì, điều gì đang cản họ.
- Với OXU, người dùng là **doanh nghiệp B2B**: admin, IT, quản lý. Họ cần làm việc nhanh, chính xác và kiểm soát được.
- Mỗi quyết định thiết kế nên gắn với một nhu cầu người dùng hoặc một mục tiêu sản phẩm cụ thể.

> Nói đơn giản: hiểu rõ vấn đề trước, rồi mới thiết kế.

## 2. Build trust

Dùng **pattern nhất quán** để đáp ứng đúng kỳ vọng của người dùng và **củng cố niềm tin**.

Người dùng OXU chuyển qua lại giữa nhiều sản phẩm: Drive, Mail, Chat, Identity, Guard... Nếu cùng một việc (xoá một mục, lọc một bảng, xác nhận một hành động) mà mỗi sản phẩm làm một kiểu, người dùng phải học lại từ đầu và bắt đầu nghi ngờ hệ thống.

Áp dụng:

- Dùng **UX Patterns** có sẵn cho các tình huống quen thuộc, thay vì tự nghĩ cách mới.
- Dùng **component** trong thư viện Figma đúng như vốn có, không tự đổi style.
- Hành động quan trọng hoặc không hoàn tác được phải luôn được xác nhận theo cùng một cách.

> Nói đơn giản: cùng một việc thì làm cùng một cách, ở mọi sản phẩm.

## 3. Simplicity

Đơn giản là **bỏ đi những gì không cần thiết** và tập trung vào điều cốt lõi. Thiết kế **trực quan** là thiết kế ai cũng hiểu được.

Áp dụng:

- **Điều hướng rõ ràng**, giao diện tối giản và **tương tác trực quan** giúp giảm tải nhận thức, để người dùng tự tin ra quyết định.
- Dùng **màu sắc, typography và thứ bậc thông tin** nhất quán để sản phẩm vừa đẹp vừa dễ dùng. **Less is more**: ít hơn nhưng rõ hơn.
- Đưa ra **lựa chọn đơn giản** và dùng **màu có mục đích** để vạch ra một con đường rõ ràng cho người dùng. Ví dụ: mỗi màn hình chỉ có một nút primary.

> Nói đơn giản: mỗi thứ trên màn hình phải có lý do để ở đó.

## 4. Advocate for inclusivity

Đưa **accessibility** vào mọi sản phẩm để **ai cũng dùng được**.

Accessibility không phải bước kiểm tra cuối cùng. Nó là một phần của thiết kế ngay từ đầu.

Áp dụng:

- Mọi sản phẩm OXU hướng tới chuẩn **WCAG 2.1 AA**.
- Kiểm tra độ tương phản màu, thao tác bằng bàn phím, trạng thái focus và nhãn cho mọi trường nhập liệu.
- Không truyền tải thông tin chỉ bằng màu sắc. Luôn kèm chữ hoặc icon.

> Nói đơn giản: thiết kế sao cho cả người dùng bàn phím, trình đọc màn hình hay thị lực kém đều dùng được.

## Dùng nguyên tắc khi review thiết kế

Khi review một thiết kế, hãy hỏi bốn câu tương ứng với bốn nguyên tắc:

| Nguyên tắc | Câu hỏi khi review |
| --- | --- |
| **Design with confidence** | Thiết kế này giải quyết vấn đề nào của người dùng? Có bằng chứng không? |
| **Build trust** | Có pattern hoặc component sẵn cho việc này chưa? Thiết kế có giống cách các sản phẩm OXU khác đang làm không? |
| **Simplicity** | Có thể bỏ bớt gì mà người dùng vẫn hoàn thành được việc không? |
| **Advocate for inclusivity** | Người dùng chỉ dùng bàn phím, hoặc dùng trình đọc màn hình, có hoàn thành được việc này không? |

## Tóm tắt

- Bốn nguyên tắc: **hiểu người dùng, nhất quán, đơn giản, cho tất cả mọi người**.
- Nguyên tắc giúp chọn giữa các phương án và giải thích lý do.
- Bài tiếp theo: **UX Patterns**, nơi các nguyên tắc này được biến thành cách giải quyết cụ thể cho từng tình huống B2B.
