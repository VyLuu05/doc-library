---
title: "UX Audit Framework"
category: Audit
description: Cách tổ chức audit cho nhiều sản phẩm: phạm vi, vai trò, nhịp chạy và thuật ngữ dùng chung.
updatedAt: 2026-12-30
tags: [Template, Framework, Audit]
status: published
order: 14.1
series: "Template: Audit"
folder: "Bộ template UX"
---

## Vì sao cần một framework chung?

Khi công ty có nhiều sản phẩm, rủi ro thường nằm ở chỗ nối giữa chúng. Từng sản phẩm audit riêng thì không thấy. Dùng chung một framework, mọi sản phẩm được soi bằng cùng 10 heuristic, cùng cách chấm và cùng mức nghiêm trọng, nên kết quả gom được về một bảng theo dõi.

## 1. Engagement scope

| Field | Value |
| --- | --- |
| Engagement | `[Tên đợt audit]` |
| Client | `[Bộ phận hoặc khách hàng]` |
| Auditor | `[ ]` |
| Sponsor | `[ ]` |
| Cadence | Hằng quý, và khi có bản phát hành lớn |

| Product line | Core job | Primary persona | Audit owner |
| --- | --- | --- | --- |
| `[Sản phẩm 1]` | `[Việc chính]` | `[ ]` | `[ ]` |
| `[Sản phẩm 2]` |  |  |  |

## 2. Mười heuristic

Dùng 10 usability heuristic của Nielsen. Câu hỏi cho từng heuristic và cách cho điểm nằm ở [UX Audit Scoring Guide](ux-audit-scoring-guide.md).

## 3. Dải điểm và mức nghiêm trọng

| Score | Band |
| --- | --- |
| 80–100 | 🟢 Good |
| 60–79 | 🟡 Needs improvement |
| 0–59 | 🔴 High risk |

| Severity | Definition | Hạn xử lý |
| --- | --- | --- |
| Critical | Mất dữ liệu, lộ bảo mật, hoặc chặn việc chính mà không có cách khác | Trước bản phát hành tiếp theo |
| High | Gây khó đáng kể ở việc làm thường xuyên | Trong quý này |
| Medium | Có cách khác để làm | Trong 2 quý |
| Low | Thẩm mỹ hoặc trường hợp hiếm | Backlog |

> Scoring Guide dùng bốn dải điểm và gọi các mức là Critical, Serious, Minor, Cosmetic. Hai bộ này khác nhau. Chọn một bộ trước khi audit rồi giữ nguyên, nếu không điểm giữa các quý sẽ không so được.

## 4. RACI

R là người làm, A là người chịu trách nhiệm cuối, C là người được hỏi ý kiến, I là người được báo tin.

| Activity | UX / Research | Product | Engineering | Support | Exec sponsor |
| --- | --- | --- | --- | --- | --- |
| Run product audit | R/A | C | I | C | I |
| Maintain Findings Database | R | C | I | I | I |
| Prioritize fixes | C | R/A | C | I | I |
| Cross-product review | R/A | C | C | I | I |
| Quarterly report | R | A | I | I | I |
| Approve roadmap | C | R | C | I | A |

## 5. Cadence

| Khi nào | Làm gì |
| --- | --- |
| Hằng quý | Chấm lại toàn bộ |
| Mỗi bản phát hành lớn | Audit phần thay đổi |
| Hằng năm | Audit chéo sản phẩm, cập nhật persona và journey |

## 6. Glossary

| Term | Nghĩa |
| --- | --- |
| Finding | Một vấn đề quan sát được, có bằng chứng |
| Recommendation | Đề xuất sửa cho finding |
| Heuristic score | Điểm của một heuristic |
| Overall UX score | Điểm chung gộp từ 10 heuristic |
| Quick win | Việc sửa nhanh mà tác động cao |
| Consistency violation | Cùng một thứ nhưng hiển thị hoặc hoạt động khác nhau giữa các sản phẩm |

## Dùng tiếp với

- [Audit Checklist](template-audit-checklist.md)
- [UX Audit Report](template-audit-report.md)
- [Findings Database](template-findings-database.md)
- [Cross-Product Audit & Roadmap](template-cross-product-audit.md)
