---
title: "Usability Test Findings Report"
category: Testing
description: Template báo cáo kết quả test: finding, mức nghiêm trọng, tần suất và thứ tự sửa.
updatedAt: 2026-12-30
tags: [Template, Report, Testing]
status: published
order: 12.5
series: "Template: Testing"
folder: "Bộ template UX"
---

## Dùng khi nào?

Sau một vòng usability test hoặc UAT có người dùng, khi team cần biết sửa gì trước. Trang này nối tiếp [Kịch bản usability test](template-usability-test-script.md).

| Property | Value |
| --- | --- |
| Study | `[Tên tính năng]` usability test |
| Sessions run | `[n]` |
| Date | `[ ]` |
| Author | `[ ]` |

## 1. TL;DR

Hai ba câu: test cái gì, nhìn chung ra sao, và một điều quan trọng nhất cần sửa. Viết sau cùng, đặt lên đầu.

Ví dụ: Chúng tôi test toàn bộ flow thanh toán với 6 chủ tổ chức. Đa số tự mua được, nhưng khoản tính theo tỷ lệ làm 5 trên 6 người bối rối và bước nhập danh sách khi thiếu license chặn 3 người. Làm rõ khoản tính theo tỷ lệ là việc ưu tiên nhất.

## 2. At a glance

| Metric | Result | Target |
| --- | --- | --- |
| Participants | `[n]` | 5 to 8 |
| Task completion rate | `[%]` | 100% unaided |
| Avg. tasks completed unaided | `[x of 8]` | 8 of 8 |
| Critical (P0) issues | `[n]` | 0 |
| Confident to self serve | `[x of n]` | All |

## 3. How we prioritize

Mỗi finding có Severity, Frequency, rồi suy ra Priority.

| Severity | Meaning |
| --- | --- |
| Critical | Không hoàn thành được task, hoặc dẫn đến trả tiền sai |
| Serious | Hoàn thành nhưng bối rối, phải đi đường vòng hoặc dễ sai |
| Minor | Chậm lại hoặc hơi nghi ngờ |
| Cosmetic | Chỉ là phần trau chuốt, không ảnh hưởng task |

Frequency là số người gặp trên tổng số người, ví dụ 5/6.

| Priority | Rule of thumb | Action |
| --- | --- | --- |
| P0 | Critical, hoặc Serious mà đa số gặp | Sửa trước khi phát hành |
| P1 | Serious, hoặc Critical ít người gặp | Sửa trong chu kỳ này |
| P2 | Minor, vài người gặp | Backlog, làm sớm |
| P3 | Cosmetic hoặc Minor hiếm gặp | Backlog, khi tiện |

> Critical có thể là P0 hoặc P1, tùy số người gặp.

## 4. Findings

Mỗi vấn đề một dòng, P0 lên đầu.

| Finding | Where | Severity | Freq. | Priority | User impact |
| --- | --- | --- | --- | --- | --- |
| `[Điều gì sai, một dòng]` | `[Màn hình / task]` | Critical | 5/6 | P0 | `[Mất thời gian, trả sai, bỏ cuộc]` |
|  |  | Serious | 3/6 | P1 |  |
|  |  | Minor | 2/6 | P2 |  |
|  |  | Cosmetic | 1/6 | P3 |  |

## 5. Problems and fixes

Viết cho từng P0 và P1.

### Finding 1 (P0): [Tên]

- Problem: `[Người dùng gặp gì, vì sao đáng lo]`
- Fix: `[Thay đổi cụ thể ở UI, copy hoặc flow]`
- Impact if unfixed: `[Rủi ro, ví dụ tính sai tiền, thêm ticket, mất khách]`

### Finding 2 (P1): [Tên]

- Problem: `[ ]`
- Fix: `[ ]`
- Impact if unfixed: `[ ]`

## 6. What worked well

Ghi lại chỗ làm tốt để vòng sau không làm hỏng.

- `[Điều người dùng thấy rõ hoặc nhanh]`
- `[Câu khen của người tham gia]`

## 7. Notable quotes

Trích nguyên văn, ghi mã người tham gia, không ghi tên.

- P1: `"[ ]"`

## 8. Task level results

| Task | Result | Notes |
| --- | --- | --- |
| 1. `[Tên task]` | Pass / Pass with difficulty / Fail |  |
| 2. `[Tên task]` |  |  |
| 3. `[Tên task]` |  |  |

## 9. Recommended next steps

| Action | Priority | Owner | Target |
| --- | --- | --- | --- |
| `[Sửa finding P0]` | P0 | `[ ]` | `[Ngày]` |
| `[Sửa finding P1]` | P1 | `[ ]` | `[Ngày]` |
| `[Test lại sau khi sửa]` |  | `[ ]` | `[Ngày]` |
