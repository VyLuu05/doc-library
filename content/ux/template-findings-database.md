---
title: "Findings Database"
category: Audit
description: Template gom finding của mọi sản phẩm về một bảng, theo dõi trạng thái và lỗi lặp lại.
updatedAt: 2026-12-30
tags: [Template, Database, Audit]
status: published
order: 14.5
series: "Template: Audit"
folder: "Bộ template UX"
---

## Dùng khi nào?

Khi bạn có từ hai báo cáo audit trở lên. Finding nằm rải rác trong từng báo cáo thì không ai thấy cùng một lỗi đang lặp ở nhiều sản phẩm.

## 1. Findings

| ID | Product | Screen / Flow | Finding | Severity | Category | Source | Owner | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `[PRODUCT-001]` | `[ ]` | `[ ]` | `[ ]` | `[ ]` | `[ ]` | `[ ]` | `[ ]` | Open |

- Category: một trong 10 heuristic, hoặc Cross-product consistency
- Source: product audit, research study, support escalation hoặc internal report

### Status

| Status | Nghĩa |
| --- | --- |
| Open | Đã ghi nhận, chưa lên lịch |
| Planned | Đã có trong kế hoạch |
| In progress | Đang sửa |
| Fixed | Đã sửa |
| Won't fix | Không sửa, bắt buộc ghi lý do |

### Trang riêng cho mỗi ID

- Screenshot: `[ ]`
- Steps to reproduce: `[ ]`
- Quote or data: `[ ]`
- Proposed fix: `[ ]`

## 2. Heuristic scorecard

Mỗi dòng là một heuristic, mỗi cột là một sản phẩm.

| Heuristic | [Sản phẩm A] | [Sản phẩm B] | [Sản phẩm C] | Average |
| --- | --- | --- | --- | --- |
| 1. Visibility of system status |  |  |  |  |
| 2. Match with the real world |  |  |  |  |
| 3. User control and freedom |  |  |  |  |
| 4. Consistency and standards |  |  |  |  |
| 5. Error prevention |  |  |  |  |
| 6. Recognition over recall |  |  |  |  |
| 7. Flexibility and efficiency |  |  |  |  |
| 8. Aesthetic and minimalist design |  |  |  |  |
| 9. Help users recover from errors |  |  |  |  |
| 10. Help and documentation |  |  |  |  |
| **Overall** |  |  |  |  |

Dòng thấp nhất là điểm yếu của cả bộ sản phẩm. Cột thấp nhất là sản phẩm cần làm trước.

## 3. Severity distribution

| Product | Critical | High | Medium | Low |
| --- | --- | --- | --- | --- |
| `[ ]` |  |  |  |  |

## 4. Recurring patterns

Cùng một finding ở từ hai sản phẩm trở lên thì ghi vào đây. Sửa một lần ở chuẩn chung sẽ gỡ được nhiều chỗ.

| Pattern | Seen in | Standard fix |
| --- | --- | --- |
| Hành động xóa chỉ ghi "Confirm" | `[ ]` | Nút xác nhận nhắc lại đúng hành động, ví dụ "Xóa 3 file" |
| Toggle chỉ để xem nhưng trông như bấm được | `[ ]` | Trạng thái chỉ xem thì dùng badge |
| Mỗi sản phẩm gọi một tên khác nhau | `[ ]` | Bảng thuật ngữ dùng chung |
