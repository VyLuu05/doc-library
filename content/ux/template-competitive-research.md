---
title: "Competitive UX Research"
category: Research
description: Template so sánh cách đối thủ giải cùng một vấn đề, có bằng chứng và mức tin cậy.
updatedAt: 2026-12-30
tags: [Template, Benchmark, Research]
status: published
order: 10.4
series: "Template: Research"
folder: "Bộ template UX"
---

## Dùng khi nào?

Khi bạn có một vấn đề cụ thể từ audit hoặc nghiên cứu và muốn biết nơi khác giải nó ra sao. Liệt kê tính năng để so với một hãng lớn hơn thì không giúp được gì.

| Property | Value |
| --- | --- |
| Product | `[Sản phẩm của mình]` |
| Research question | `[Một câu hỏi duy nhất cho vòng này]` |
| Competitors covered | `[A, B, C]` |
| Researcher | `[ ]` |
| Evidence source | Trial accounts / public docs / recorded sessions |
| Last updated | `[Ngày]` |

## 1. Method and reliability

| Content type | Confidence | Source |
| --- | --- | --- |
| UX patterns and rationale | High / Medium / Low | `[Flow đã quay lại, quan sát]` |
| Feature names and status | High / Medium / Low | `[Tài liệu chính thức, có ngày]` |
| Metric numbers | High / Medium / Low / Not included | `[Nguồn, hoặc "none available"]` |

> Không có nguồn thì không ghi số. Để trống tốt hơn ước lượng.

## 2. Why this comparison

| Problem from our audits or research | Comparison question |
| --- | --- |
| `[Vấn đề 1]` | `[Họ giải thế nào?]` |
| `[Vấn đề 2]` | `[Họ giải thế nào?]` |

## 3. Competitor set

| Competitor | Type | Why included |
| --- | --- | --- |
| `[A]` | Direct | Cùng vấn đề, cùng đối tượng |
| `[B]` | Indirect | Cùng vấn đề, khác đối tượng |
| `[C]` | Aspirational | Làm tốt nhất, có thể ở ngành khác |

Reference competitor: `[Bên có đối tượng gần với mình nhất]`. Lấy bên này làm mốc, không lấy tên tuổi lớn nhất.

## 4. Core feature comparison

Chỉ giữ dòng liên quan đến câu hỏi nghiên cứu.

| Feature area | [A] | [B] | [C] | Us |
| --- | --- | --- | --- | --- |
| `[Mảng]` | `[Cách làm]` | `[Cách làm]` | `[Cách làm]` | `[Cách làm]` |

## 5. What each is optimised for

Lựa chọn thiết kế nào cũng có cái giá. Gọi tên cái giá ra thì team mới không chép một pattern vào sai bối cảnh.

|  | Audience | UX philosophy | Cost of that choice |
| --- | --- | --- | --- |
| [A] | `[Ai]` | `[Hướng tiếp cận]` | `[Họ hy sinh điều gì]` |
| [B] |  |  |  |
| [C] |  |  |  |

## 6. Problem by problem

Bảng đáng giá nhất của tài liệu. Mỗi vấn đề ở mục 2 là một dòng.

| Problem | Best answer in market | Why it works | Us today |
| --- | --- | --- | --- |
| `[Vấn đề]` | `[Đối thủ: cách làm]` | `[Cơ chế bên trong, không phải vẻ ngoài]` | `[Mình đang làm thế nào]` |

## 7. Evidence

| Screen | Competitor | What it shows | Task it belongs to |
| --- | --- | --- | --- |
| `[Mã ảnh chụp]` | `[A]` | `[Quan sát]` | `[Task 2]` |

Ảnh chụp phải có ngày hoặc số build. Bằng chứng không ghi ngày sẽ cũ đi mà không ai biết.

## 8. Benchmark tasks

Cùng task, cùng câu chữ, cùng người tham gia cho mọi sản phẩm.

| # | Task | Measures | Why this task |
| --- | --- | --- | --- |
| 1 | `[ ]` | Time, first attempt correctness, SEQ | `[Gắn với finding nào]` |
| 2 | `[ ]` |  |  |

- Ghi số người, không ghi phần trăm: "4 trên 6 người không hoàn thành", đừng viết "67% thất bại".
- Hỏi SEQ ngay sau mỗi task, trước khi trò chuyện.
- Ghi build hoặc ngày test của từng sản phẩm.

## 9. Takeaways

Ba đến năm ý. Mỗi ý phải là một lập luận, không dừng ở quan sát.

- `[Takeaway]`, nên `[hệ quả]`
- `[Takeaway]`, nên `[hệ quả]`
- What not to chase: `[Chỗ không nên cạnh tranh, và vì sao]`

## 10. Recommendations

| Recommendation | Effort | Impact | Priority |
| --- | --- | --- | --- |
| `[Việc cần làm]` | S / M / L | ⭐ 1–5 | P0 / P1 / P2 |

Pattern nào mượn thì ghi nguồn: borrowed from `[đối thủ]`, adapted because `[ràng buộc của mình]`.
