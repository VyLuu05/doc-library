---
title: "UX Discovery"
category: Research
description: Template để kiểm tra xem đây có đúng là vấn đề cần giải không, trước khi vẽ màn hình nào.
updatedAt: 2026-12-30
tags: [Template, Discovery, Research]
status: published
order: 10.1
series: "Template: Research"
folder: "Bộ template UX"
---

## Dùng khi nào?

Khi có một yêu cầu mới và bạn chưa chắc vấn đề phía sau là gì. Discovery kết thúc bằng một **đề xuất**, chưa phải một giải pháp. Nếu team đã biết phải làm gì, bạn đang ở giai đoạn delivery và không cần template này.

| Property | Value |
| --- | --- |
| Initiative | `[Tên]` |
| Product area | `[ ]` |
| Discovery lead | `[ ]` |
| PO / stakeholder | `[ ]` |
| Status | Framing / In progress / Ready for decision / Closed |
| Started | `[Ngày]` |
| Decision due | `[Ngày]` |

## TL;DR

Viết phần này sau cùng nhưng đặt lên đầu. Tối đa bốn dòng, vì phần lớn người đọc chỉ xem đến đây.

| Field | Answer |
| --- | --- |
| The problem | `[Một câu]` |
| Evidence it is real | `[Bằng chứng mạnh nhất]` |
| Biggest unknown | `[Giả định rủi ro nhất]` |
| Recommendation | Proceed / Proceed with conditions / Research further / Stop |

## 1. Why now

| Field | Answer |
| --- | --- |
| Trigger | `[Ticket tăng, vướng khi bán hàng, cam kết roadmap, finding từ audit, động thái của đối thủ]` |
| Who raised it | `[Người và bộ phận]` |
| What happens if we do nothing | `[Cái giá thật của việc không làm]` |
| Why this quarter | `[Bây giờ khác gì sáu tháng trước]` |

> Nếu lý do duy nhất là cấp trên yêu cầu, cứ ghi thẳng ra. Lý do đó hợp lệ, nhưng nó đổi lượng bằng chứng team cần gom trước khi cam kết.

## 2. Problem framing

Viết theo khung này để bằng chứng nằm ngay trong câu:

**[User segment]** trying to **[job]** currently experience **[problem]**, which causes **[consequence]**. We know this because **[evidence]**.

Ví dụ: chủ tổ chức muốn hiểu mình đang bị tính tiền gì nhưng gặp những dòng hóa đơn không lần ra được nguyên nhân. Họ phải gửi ticket hỏi và chần chừ khi mua thêm. Bằng chứng là 5 trên 6 người trong buổi test không giải thích được dòng tính theo tỷ lệ.

### Kiểm tra câu problem

- ☐ Mô tả một vấn đề, không phải một tính năng còn thiếu. "Người dùng không phân biệt được X với Y" là vấn đề. "Cần một bảng so sánh" là giải pháp.
- ☐ Nêu một nhóm cụ thể, không viết "người dùng" chung chung.
- ☐ Nêu hậu quả mà có người quan tâm.
- ☐ Có bằng chứng, không dựa vào cảm giác.
- ☐ Vẫn đúng kể cả khi team không làm gì.

### Hỏi "vì sao" ba lần

| Level | Statement |
| --- | --- |
| As requested | `[Điều stakeholder yêu cầu]` |
| Why 1 | `[ ]` |
| Why 2 | `[ ]` |
| Why 3, the likely real problem | `[ ]` |

## 3. The outcome we want

Output là thứ team phát hành. Outcome là hành vi thay đổi sau đó. Discovery nhắm vào outcome.

| Field | Value |
| --- | --- |
| Target outcome | `[Hành vi cần thay đổi]` |
| Primary metric | `[Nhìn vào đâu để thấy nó thay đổi]` |
| Current baseline | `[Con số hôm nay, hoặc "unknown", bản thân điều đó cũng là một finding]` |
| Counter metric | `[Thứ không được xấu đi trong lúc theo đuổi mục tiêu]` |

Ví dụ: outcome là khách tự mua license mà không cần hỏi support. Metric chính là số ticket về thanh toán trên 100 lượt mua. Counter metric là tỷ lệ hoàn thành checkout, để team không giảm ticket bằng cách làm khách sợ bỏ đi.

## 4. What we already know

Làm bước này trước khi đặt nghiên cứu mới. Team thường có sẵn nhiều bằng chứng hơn mình tưởng.

| Source | What it tells us | Confidence | Link |
| --- | --- | --- | --- |
| Prior research | `[ ]` | High / Med / Low | `[ ]` |
| Support tickets | `[Số lượng, chủ đề chính, khoảng thời gian]` |  |  |
| Analytics | `[Điểm rơi, funnel]` |  |  |
| Sales and CS input | `[Điều họ nghe khi gọi cho khách]` |  |  |
| Session recordings | `[ ]` |  |  |
| Existing audit findings | `[ ]` |  |  |
| Competitor behaviour | `[ ]` |  |  |

Evidence gaps: `[Điều không nguồn nào ở trên trả lời được. Đây là phạm vi nghiên cứu.]`

## 5. Stakeholder input

Niềm tin nội bộ định hình dự án dù đúng hay sai. Ghi ra sớm.

| Function | What they believe the problem is | What success looks like | Constraint they hold |
| --- | --- | --- | --- |
| PO |  |  |  |
| Engineering |  |  |  |
| Support |  |  |  |
| Sales |  |  |  |
| Security / compliance |  |  |  |

Where they disagree: `[Gọi tên mâu thuẫn. Giải quyết lúc này rẻ hơn để sau.]`

## 6. Who is affected

| Segment | Size or share | Impact severity | Priority |
| --- | --- | --- | --- |
| `[Nhóm 1]` | `[ ]` | High | Primary |
| `[Nhóm 2]` |  | Medium | Secondary |
| `[Nhóm 3]` |  | Low | Not in scope |

Primary segment: `[Chọn một nhóm và nói lý do]`

## 7. The job to be done

When `[tình huống]`, I want to `[động lực]`, so I can `[kết quả]`.

| Dimension | Statement |
| --- | --- |
| Functional | `[Việc cần làm]` |
| Emotional | `[Họ muốn cảm thấy gì, hoặc tránh cảm giác gì]` |
| Social | `[Họ muốn đồng nghiệp hoặc sếp nhìn mình thế nào]` |

How they solve it today: `[Cách xoay xở hiện tại: bảng tính, email, hỏi support. Cách xoay xở cho thấy nhu cầu thật.]`

## 8. Current state

| Stage | User goal | What they do | Touchpoint | Emotion | Where it breaks |
| --- | --- | --- | --- | --- | --- |
| 1 |  |  |  | 🙂 / 😐 / 🙁 |  |
| 2 |  |  |  |  |  |
| 3 |  |  |  |  |  |

- Moments of truth: `[2–3 điểm quyết định trải nghiệm tốt hay hỏng]`
- Drop off points: `[Nơi người dùng thật sự rời đi, lấy từ analytics nếu có]`

## 9. Comparative landscape

Xem nơi khác giải cùng một việc thế nào, kể cả ngoài ngành. Cần hiểu pattern và cái giá của nó, không chép lại. Muốn làm kỹ thì dùng [Competitive UX Research](template-competitive-research.md).

| Product | How they handle it | What works | What it costs them | Applicable to us |
| --- | --- | --- | --- | --- |
| `[ ]` |  |  |  | Yes / No, vì sao |

## 10. Constraints

| Type | Constraint | Hard or soft | Source |
| --- | --- | --- | --- |
| Technical | `[ ]` | Hard | `[Kỹ sư xác nhận]` |
| Data | `[Thứ không truy cập hoặc không đo được]` |  |  |
| Legal / compliance | `[ ]` | Hard |  |
| Security | `[ ]` |  |  |
| Business | `[Mô hình giá, hợp đồng, cam kết]` |  |  |
| Timeline | `[ ]` | Soft |  |
| Existing system | `[Design system, pattern cũ phải theo]` |  |  |

Hard là design phải tuân theo. Soft là thứ còn thương lượng được nếu có bằng chứng.

## 11. Assumption map

Liệt kê mọi giả định, rồi xếp theo mức quan trọng và mức chắc chắn.

| # | Assumption | Type |
| --- | --- | --- |
| A1 | `[Người dùng muốn tự làm thay vì gọi sales]` | Desirability |
| A2 | `[Dữ liệu cho phép hiện nguyên nhân từng khoản]` | Feasibility |
| A3 | `[Giảm ticket đáng với chi phí làm]` | Viability |

|  | Low importance | High importance |
| --- | --- | --- |
| **We know it** | Ignore | Document and move on |
| **We do not know it** | Park | **Test first** |

Ô "Test first" là phạm vi nghiên cứu của bạn.

| Field | Value |
| --- | --- |
| Riskiest assumption | `[Giả định mà nếu sai thì cả initiative đổ]` |
| How we will test it | `[Cách thử rẻ nhất, không phải kỹ nhất]` |
| What would prove it wrong | `[Ghi trước khi thử để khỏi tự bào chữa]` |

## 12. Open questions and research plan

| Question | Method | Owner | By when |
| --- | --- | --- | --- |
| `[Chỉ lấy câu từ ô Test first]` | Interview / Usability test / Survey / Analytics / Tech spike |  |  |

Chọn xong phương pháp thì viết tiếp bằng [Research Plan](template-research-plan.md).

## 13. Opportunity areas

Đổi vấn đề thành câu How Might We, đủ rộng để có nhiều lời giải và đủ hẹp để làm được.

- Quá rộng: làm sao cải thiện phần thanh toán.
- Quá hẹp: làm sao thêm tooltip vào dòng tính theo tỷ lệ.
- Vừa: làm sao để khách lần ngược mỗi khoản phí về hành động đã tạo ra nó.

| How Might We | Source finding | Reach | Impact | Confidence | Effort |
| --- | --- | --- | --- | --- | --- |
|  | `[Bằng chứng nào]` |  |  |  |  |

| Opportunity | Value to user | Complexity | Quadrant |
| --- | --- | --- | --- |
| `[ ]` | 1–10 | 1–10 | Quick win / Strategic bet / Fill in / Deprioritize |

Chấm bằng một framework, soát lại bằng framework thứ hai. Đừng lấy trung bình hai kết quả.

## 14. Hypotheses

We believe that **[change]** for **[segment]** will result in **[measurable outcome]**. We will know we are right when we see **[signal]** within **[timeframe]**.

| Hypothesis | Test | Success signal | Kill signal |
| --- | --- | --- | --- |
|  |  |  |  |

## 15. Recommendation

| Field | Answer |
| --- | --- |
| Recommendation | Proceed / Proceed with conditions / Research further / Stop |
| Confidence | High / Medium / Low, và vì sao |
| What we would build first | `[Thứ nhỏ nhất kiểm được giả định rủi ro nhất]` |
| What we deliberately will not do | `[Phần bị cắt và lý do]` |
| Conditions | `[Điều phải đúng trước khi bắt đầu làm]` |
| If we stop | `[Điều học được vẫn đáng giữ]` |

Decision log:

| Date | Decision | Made by | Rationale |
| --- | --- | --- | --- |
|  |  |  |  |

## Khi nào đóng discovery?

- ☐ Problem statement có bằng chứng, PO và Design cùng đồng ý.
- ☐ Đã chọn primary segment.
- ☐ Target outcome có metric và baseline, hoặc đã ghi rõ còn thiếu baseline.
- ☐ Giả định rủi ro nhất đã được thử, hoặc đã có lịch thử.
- ☐ Constraint đã được engineering xác nhận.
- ☐ Opportunity đã xếp ưu tiên, không chỉ liệt kê.
- ☐ Recommendation có kèm mức tin cậy.
- ☐ Insight đã đưa vào research repository.

## Lỗi thường gặp

| Failure | Dấu hiệu | Cách sửa |
| --- | --- | --- |
| Solution smuggling | Problem statement nhắc tên tính năng | Viết lại thành vấn đề của người dùng, hỏi "vì sao" ba lần |
| Discovery theatre | Nhiều tài liệu, không quyết định nào thay đổi | Bắt đầu từ quyết định rồi đi ngược lại |
| Evidence laundering | Tín hiệu yếu được trích như sự thật | Gắn mức tin cậy cho từng nhận định |
| Infinite discovery | Nghiên cứu cứ phình ra | Giữ đúng tiêu chí đóng và ngày ra quyết định |
| Consensus problem | Ai cũng đồng ý vì câu chữ mơ hồ | Buộc chọn một segment và một metric |
