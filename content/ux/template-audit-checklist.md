---
title: "Audit Checklist"
category: Audit
description: Checklist soi một màn hình hoặc một flow: accessibility, câu chữ, UI, bối cảnh và kiến trúc thông tin.
updatedAt: 2026-12-30
tags: [Template, Checklist, Audit]
status: published
order: 14.3
series: "Template: Audit"
folder: "Bộ template UX"
---

## Dùng khi nào?

Khi bạn mở một màn hình ra và cần đi qua từng mục cho khỏi sót. Mỗi nhóm có ngưỡng đạt riêng. Đạt ngưỡng không có nghĩa là hết lỗi, mục nào chưa đạt vẫn phải ghi thành finding.

## 1. Product overview

| Field | Value |
| --- | --- |
| Product / Page / Flow / Version | `[ ]` |
| Goals (what we want to learn) | `[ ]` |
| Scope (platforms, devices, flows, pages) | `[ ]` |
| Heuristic set | `[Nielsen, WCAG, guideline nội bộ]` |
| Data sources | `[Analytics, session recordings, support tickets, user research, competitive benchmarks]` |

| Target user | Đặc điểm |
| --- | --- |
| First-time user | Không rành kỹ thuật, ít thời gian, vào lần đầu |
| Power user | Dùng hằng ngày, đã quen, cần nhanh |
| Mobile user | Dùng điện thoại, vùng chạm, màn hình nhỏ |

## 2. Accessibility

Đạt khi có 5/8 mục.

- ☐ Không chỉ dựa vào màu, tương phản của chữ đạt WCAG AA
- ☐ Dùng được bằng bàn phím từ đầu đến cuối
- ☐ Focus nhìn thấy được và đi theo thứ tự hợp lý
- ☐ Ô nhập có nhãn, lỗi được báo rõ
- ☐ Ảnh và icon có tên cho screen reader (alt / aria)
- ☐ Heading và landmark có cấu trúc
- ☐ Tương phản đạt cho cả chữ và thành phần không phải chữ
- ☐ Cỡ chữ đọc được, link và nút dễ nhận ra

> Ngưỡng 5/8 chỉ dùng để sàng lọc nhanh. Đạt ngưỡng này chưa phải là đạt chuẩn WCAG.

## 3. Content & UX writing

Đạt khi có 3/4 mục.

- ☐ CTA rõ ràng, nói đúng hành động
- ☐ Thông báo lỗi cụ thể và giúp được người dùng
- ☐ Empty state nói bước tiếp theo
- ☐ Giọng văn và thuật ngữ nhất quán

## 4. UI checking

Happy case đạt khi có 5/10 mục, edge case đạt khi có 2/4 mục.

### Component

- ☐ Đã liệt kê mọi phần tương tác: nút, link, ô nhập, select, checkbox, toggle, tab, accordion, modal, dropdown, context menu, slider
- ☐ Biết component nào có sẵn, component nào tự làm
- ☐ Component dùng đúng mục đích, ví dụ không dùng radio button cho lựa chọn nhiều đáp án
- ☐ Khoảng cách và căn lề theo design system
- ☐ Component hoạt động giống nhau ở mọi nơi

### Thao tác

- ☐ Bấm thử tất cả: mở mọi dialog, accordion, tab, switch, dropdown
- ☐ Chụp từng trạng thái: default, hover, active, open, closed, expanded, collapsed, selected, error
- ☐ Thử mọi form với dữ liệu đúng, dữ liệu sai và để trống. Thử từng ô riêng
- ☐ Thử từng giá trị filter, từng tab, từng kiểu sort
- ☐ Xem mọi trang và dialog ở cả dark mode và light mode
- ☐ Xem ở ba bề rộng 1280px, 768px và 375px
- ☐ Đi bằng phím Tab, thử Enter, Space, Escape trên mọi phần tương tác
- ☐ Thử mọi mục trong context menu riêng của ứng dụng, nếu có

### Edge case

- ☐ 0, 1, 100 và 1000 mục thì sao?
- ☐ Chữ rất dài ở mọi ô thì sao?
- ☐ Mở cùng một trang ở hai tab, thao tác ở cả hai, có xung đột không?
- ☐ Đã gây ra mọi lỗi: validation, 404, không có quyền, timeout

## 5. Context

Đạt khi bạn trả lời được cả bốn câu.

- ☐ Mục tiêu của thiết kế này là gì?
- ☐ Người dùng mong thấy gì?
- ☐ Họ mong làm được gì?
- ☐ Họ mong cảm thấy thế nào? Tự tin, nhanh hay yên tâm?

## 6. Functional, reliable, usable

Đạt khi có 2/3 mục.

- ☐ Màn hình có đáp ứng mục tiêu của người dùng?
- ☐ Chức năng có chạy ổn định?
- ☐ Có dễ dùng?

## 7. Information architecture

### Organizing

- ☐ Thông tin trên màn hình sắp xếp hợp lý
- ☐ Người dùng tìm được thứ họ cần
- ☐ Người dùng đi lại được trong màn hình

### Terminology

Đạt khi có 1/2 mục.

- ☐ Thuật ngữ được định nghĩa rõ, dễ hiểu
- ☐ Thuật ngữ nhất quán

### Proximity, consistency, affordance

- ☐ Thông tin liên quan nằm gần nhau
- ☐ Phong cách, bố cục và vị trí nhất quán
- ☐ Nhìn là biết chỗ nào bấm được và bấm để làm gì

## 8. Executive summary

- Top issues: `[1]`, `[2]`, `[3]`
- Quick wins (1–2 tuần): `[ ]`
- Medium / long-term improvements: `[ ]`

## 9. Findings

Một finding là một vấn đề của người dùng. Chép khối này cho từng finding:

- Finding: `[Tên]`
- Severity: Critical / High / Medium / Low
- Where it happens: `[Flow / trang / component]`
- What's happening: `[ ]`
- Why it matters: `[Ảnh hưởng tới người dùng và công việc kinh doanh]`
- Evidence: `[Ảnh chụp hoặc bản ghi]`

## 10. Recommendations

| Item | Impact | Effort | Priority |
| --- | --- | --- | --- |
| `[ ]` |  |  |  |

Cần báo cáo đầy đủ để gửi đi thì chuyển sang [UX Audit Report](template-audit-report.md).
