---
title: "Cross-Product Audit & Roadmap"
category: Audit
description: Template so sự nhất quán giữa các sản phẩm, rồi xếp ưu tiên thành roadmap và báo cáo quý.
updatedAt: 2026-12-30
tags: [Template, Roadmap, Audit]
status: published
order: 14.6
series: "Template: Audit"
folder: "Bộ template UX"
---

## Dùng khi nào?

Khi từng sản phẩm đã audit xong và bạn cần quyết định cho cả bộ. Trong một buổi làm việc, người dùng đi qua lại giữa nhiều sản phẩm. Mỗi chỗ lệch nhau làm họ chậm lại và bớt tin một chút.

## Part A. Consistency audit

### Navigation & IA

| Element | [Sản phẩm A] | [Sản phẩm B] | [Sản phẩm C] | Consistent? |
| --- | --- | --- | --- | --- |
| Primary nav position | Left / Top |  |  | ✅ / ❌ |
| Settings entry point | `[Vị trí]` |  |  | ✅ / ❌ |
| Search behavior | Global / per-product |  |  | ✅ / ❌ |
| Breadcrumb pattern | Yes / No, kiểu nào |  |  | ✅ / ❌ |

### Terminology

| Concept | [A] gọi là | [B] gọi là | [C] gọi là | Standardized term |
| --- | --- | --- | --- | --- |
| Một nhóm người dùng |  |  |  | `[Chốt]` |
| Mức quyền |  |  |  | `[Chốt]` |
| Chủ của một tài nguyên |  |  |  | `[Chốt]` |

### Components & interaction

| Pattern | Products checked | Issue found | Standard to enforce |
| --- | --- | --- | --- |
| Destructive confirm modal | `[ ]` | `[Câu chữ, thứ tự nút khác nhau]` | Nút xác nhận luôn nhắc lại hành động. Nút phá hủy bên trái không bao giờ là nút chính |
| Toggle switches | `[ ]` | `[Dùng cho trạng thái chỉ xem]` | Toggle chỉ dùng cho thứ sửa được |
| Empty states | `[ ]` | `[Nơi có CTA, nơi không]` | Empty state nào cũng có một bước tiếp theo rõ ràng |
| Success confirmations | `[ ]` | `[Nơi tự chuyển trang, nơi phải tự đóng]` | Người dùng tự quyết khi nào đi tiếp |

### Security & permissions

Chính sách đặt ở một nơi phải có hiệu lực giống nhau ở mọi nơi.

| Check | Result | Notes |
| --- | --- | --- |
| Chính sách 2FA áp dụng giống nhau ở mọi sản phẩm? | ✅ / ⚠️ / ❌ |  |
| Tên quyền (Viewer, Editor, Admin) giống nhau ở mọi nơi? | ✅ / ⚠️ / ❌ |  |
| Xóa một người dùng thì quyền truy cập ở các sản phẩm khác mất ngay? | ✅ / ⚠️ / ❌ |  |

### Consistency findings

| ID | Issue | Products affected | Severity | Recommendation |
| --- | --- | --- | --- | --- |
| XP-001 | `[ ]` | `[ ]` | 🔴 / 🟠 / 🟡 | `[ ]` |

Chép các dòng này sang [Findings Database](template-findings-database.md) với Category là Cross-product consistency.

## Part B. Prioritized roadmap

RICE score = Reach × Impact × Confidence ÷ Effort.

| Field | Scale |
| --- | --- |
| Reach | Số người dùng bị ảnh hưởng mỗi quý |
| Impact | 0.25 (rất nhỏ) đến 3 (rất lớn) |
| Confidence | 50% / 80% / 100% |
| Effort | Person-weeks |

| Recommendation | Product(s) | Reach | Impact | Confidence | Effort | RICE | Priority |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `[ ]` | `[ ]` |  |  |  |  |  | P0 |
| `[ ]` |  |  |  |  |  |  | P1 |

| Sprint | Deliverables | Products touched |
| --- | --- | --- |
| Sprint 1 | `[Quick win: đổi nhãn, sửa nút xác nhận]` | `[ ]` |
| Sprint 2 | `[Việc vừa: sửa các chỗ thiếu nhất quán]` | `[ ]` |
| Sprint 3 | `[Việc lớn: flow mới, cập nhật design system]` | `[ ]` |

## Part C. KPI dashboard

| KPI | Product | Current | Target | Owner |
| --- | --- | --- | --- | --- |
| Task success rate |  | `[n]%` | `[n]%` |  |
| Support tickets / month |  | `[n]` | `[n]` |  |
| SUS score |  | `[n]`/100 | `[n]`/100 |  |
| Time to complete `[task chính]` |  |  |  |  |

## Part D. Decision log

| Date | Decision | Scope | Owner | Status |
| --- | --- | --- | --- | --- |
| `[Ngày]` | `[ ]` | Single product / Suite-wide |  | Done / In progress / Planned |

## Part E. Quarterly summary

| Metric | This quarter | Last quarter | Trend |
| --- | --- | --- | --- |
| Suite-wide average UX score | `[n]`/100 | `[n]`/100 | ↑ / ↓ |
| Critical issues open |  |  |  |
| Issues fixed |  |  |  |
| Support tickets (UX-related) |  |  |  |

TL;DR for leadership:

- `[Điều gì đã tốt lên, và vì sao có ý nghĩa với kinh doanh]`
- `[Rủi ro lớn nhất còn lại, và cái giá nếu bỏ qua]`
- `[Cần gì từ lãnh đạo: ngân sách, người, hay một quyết định]`
