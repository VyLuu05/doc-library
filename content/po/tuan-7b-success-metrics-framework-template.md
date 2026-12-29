---
title: "Tuần 7b: Success Metrics – Framework, template & bài tập"
category: Tuần 7
description: Chọn framework theo câu hỏi (North Star, HEART, AARRR, OKRs, guardrails), điền template 9 trường cho PRD, tách model metric khỏi product metric, và luyện qua 3 game.
updatedAt: 2026-12-29
tags: [Product Owner, Success metrics, North Star, HEART, Guardrail]
status: published
order: 20
series: "Tuần 7: Product Lifecycle & Success Metrics"
---

## Buổi này học gì?

Đây là phần thứ hai của Tuần 7. Bài trước, [Tuần 7a: Product Lifecycle – Metric theo giai đoạn](tuan-7a-product-lifecycle-metric-theo-giai-doan.md), giúp xác định product và feature đang ở giai đoạn nào, và ở giai đoạn đó thì thành công trông ra sao.

Bài này đi tiếp bước 3: **định nghĩa success metric cho feature mình own**. Output của tuần là 2–3 success metric cho feature mình đang làm, ghi rõ đo thế nào và đo ở đâu.

## Chọn framework theo câu hỏi

| Khi cần | Dùng | Cho ra |
| --- | --- | --- |
| Cả team thống nhất thành công là gì | North Star + input | 1 metric giá trị, kèm 3–5 input team tác động được |
| Đo một feature hoặc thay đổi UX cụ thể | HEART | Happiness, Engagement, Adoption, Retention, Task success; chọn 1–2 chiều |
| Xem khách rơi ở đâu trong funnel | AARRR | Acquisition, Activation, Retention, Referral, Revenue |
| Gắn metric với mục tiêu quý | OKRs | Objective kèm key result đo được |
| Đảm bảo thắng ở chỗ này không gây hại chỗ khác | Guardrails | Metric không được xấu đi: hiệu năng, chi phí, khiếu nại |

> Các framework dùng kết hợp: HEART cho feature, guardrail đặt cạnh, tất cả đóng góp vào North Star.

## North Star, Activation và Guardrail

**North Star + input**

Ví dụ: **Weekly Active Secure Conversations per org** = 12.800 hội thoại ÷ 4.000 tổ chức active = **3,2**.

Ba input team tác động được: số seat onboard mỗi tổ chức, tỷ lệ verify thiết bị, tỷ lệ quay lại tuần 2.

![Sơ đồ cây hai tầng. Ở trên là North Star Weekly Active Secure Conversations per org bằng 3,2. Từ đó có ba nhánh xuống ba input: số seat onboard mỗi tổ chức, tỷ lệ verify thiết bị, tỷ lệ quay lại tuần 2.](images/tuan-7b/tuan-7b-ba-input-team-tac-dong-duoc.png)

- North Star tốt thể hiện giá trị user nhận được, thay đổi trước doanh thu và tách được thành input.
- Không lấy doanh thu làm North Star (đó là kết quả, không phải đòn bẩy), và không có 5 North Star.
- Nếu hội thoại mỗi tổ chức đứng yên trong khi seat vẫn tăng, nghĩa là người ta vào nhưng không nói chuyện: đó là vấn đề giá trị, không phải vấn đề sign-up.

**AARRR, bước Activation**

Activation là **lần đầu user nhận được giá trị họ cần**, không phải lúc đăng ký. Ví dụ funnel 1 tháng:

| Bước | Số người | Chuyển đổi từ bước trước |
| --- | ---: | ---: |
| Admin được mời | 1.000 | |
| Nhận seat | 720 | 72% |
| Verify thiết bị | 410 | **57%** (rơi nhiều nhất, mất 43%) |
| Có hội thoại đầu tiên | 380 | 93% |

Activation tổng là 38%. Vấn đề không phải "engagement thấp" chung chung mà là **bước verify thiết bị**, sửa bước đó trước. Cách đọc: % là tỷ lệ chuyển đổi giữa hai bước liền nhau.

**Guardrail**

Thử nghiệm "bỏ qua verify thiết bị" để tăng activation:

| Metric | Trước | Sau | Thay đổi |
| --- | ---: | ---: | ---: |
| Activation | 34% | 41% | +7 điểm |
| Verify hoàn tất | 98% | 86% | −12 điểm |
| Ticket "lo ngại bảo mật" | 3/tuần | 19/tuần | |

Metric chính thắng nhưng **không được ship**. Đây là định luật **Goodhart**: khi một con số thành mục tiêu, người ta sẽ tìm cách đẩy nó lên mà không giúp gì cho user.

> Đặt tên guardrail và ngưỡng "dừng nếu" trước khi thử nghiệm bắt đầu. Có thể hiểu guardrail như NFR có đồng hồ đo trực tiếp.

## Template success metrics cho PRD

Template gồm 9 trường:

| Trường | Ghi gì |
| --- | --- |
| Goal | Kết quả mong muốn, viết bằng lời thường |
| **Primary metric** | Một metric duy nhất thể hiện rõ nhất goal đã đạt |
| Baseline | Giá trị hiện tại, hoặc "mới, chưa có baseline" kèm cách lấy baseline |
| Target | Giá trị cần đạt |
| Timeframe | Khi nào đo, ví dụ 60 ngày sau release |
| Guardrail metrics | Những gì không được xấu đi |
| Data source | Công cụ analytics, admin console hay khảo sát. Hỏi tech lead xem có thu thập được không |
| Owner | Ai xem metric và bao lâu một lần |
| **Decision rule** | Đạt, đạt một phần, không đạt thì làm gì. Viết trước khi launch để sau này không cãi nhau về kết quả |

Mỗi feature có **một primary metric**, vài secondary metric và guardrail đi kèm. Primary metric tốt thường là tỷ lệ của một nhóm rõ ràng trong một khoảng thời gian.

## Ví dụ mẫu: AI meeting summary

Pilot tính năng AI meeting summary (số minh họa):

| Trường | Ví dụ |
| --- | --- |
| Stage | Pilot nên là Introduction, dù app chat xung quanh đã trưởng thành. Đo giá trị và adoption, chưa đo doanh thu |
| Goal | Giúp team lead nắm được nội dung cuộc họp đã lỡ mà không phải đọc hết thread chat |
| Primary metric | % user pilot đủ điều kiện mở ít nhất 1 summary mỗi tuần |
| Baseline | Feature mới, chưa có baseline |
| Target | 40% dùng hằng tuần trong nhóm pilot vào tuần 8 |
| Secondary | Đánh giá hữu ích ≥ 75% tích cực; thời gian tiết kiệm trung vị (khảo sát) |
| Framework | HEART: Adoption (dùng hằng tuần) và Happiness (đánh giá) |
| Guardrails | Summary bị báo sai dưới 5%; thời gian tạo trong giới hạn đã thống nhất; chi phí mỗi summary trong budget |
| Data source | Event usage đã tổng hợp, ẩn danh; đánh giá trong product; khảo sát pilot |
| Owner | PO, xem 2 tuần một lần cùng tech lead và customer success |
| Decision rule (tuần 8) | ≥ 40%: lên kế hoạch release chính thức. 20–40%: cải thiện khả năng tìm thấy và chất lượng summary. Dưới 20%: quay lại hỏi khách pilot xem problem có đúng không |

## Feature AI: model metric khác product metric

- **Model quality** (engineering, data science dùng): accuracy trên test set, tỷ lệ sai sự thật.
- **Product outcome** (PO và stakeholder quan tâm): adoption, tỷ lệ user chấp nhận output của AI, thời gian tiết kiệm, retention của user dùng feature.
- **Guardrail** (PO và engineering cùng own): báo cáo trả lời sai, user bỏ qua AI, thời gian phản hồi, chi phí mỗi request, khiếu nại.

> Model tốt hơn chỉ có ý nghĩa khi nó làm product outcome thay đổi. Khi nói với stakeholder thì dẫn bằng product outcome, dùng model metric để giải thích vì sao nó thay đổi.

## Sáu lỗi hay gặp

1. **Sai metric cho giai đoạn:** đuổi doanh thu khi user chưa quay lại dùng.
2. **Quá nhiều metric:** chỉ một primary, vài secondary và guardrail.
3. **Không có baseline hoặc target:** không ai nói được feature có hiệu quả không.
4. **Vanity metric:** con số chỉ đi lên và không dẫn tới quyết định nào.
5. **Định nghĩa metric sau khi release:** tracking chưa được build.
6. **Bỏ qua guardrail:** adoption thắng nhưng chất lượng, chi phí hoặc trust thua.

## Ba game trên lớp

**Game 1: Metric có hợp giai đoạn không?**

| Tình huống | Đáp án | Giải thích |
| --- | --- | --- |
| A. Pilot với 5 khách, team báo doanh thu tháng | Sai | Pilot là Introduction, đo activation, time to first value, week-4 retention. Doanh thu để sau |
| B. Product trưởng thành, gia hạn giảm, lãnh đạo ăn mừng sign-up +20% | Sai | Cần churn và NRR; sign-up che mất chỗ đang rò khách |
| C. Ý tưởng mới ở Discovery, 12/15 người xác nhận pain | Đúng | Đúng loại evidence cần ở Discovery (leading) |
| D. Product ở Growth, đo seat tăng trong account hiện tại | Đúng | Mở rộng seat là metric Growth điển hình |
| E. Product sắp dừng, team theo dõi adoption tính năng mới | Sai | Ở Decline đo xu hướng usage, tỷ lệ chuyển sang sản phẩm thay thế, số khách bị ảnh hưởng |
| F. Feature AI mới trong product trưởng thành, team đo NRR | Sai | Câu khó nhất: product trưởng thành nhưng feature đang ở Introduction. Đo adoption và activation trong nhóm đủ điều kiện, kèm guardrail chất lượng |

**Game 2: Dùng framework nào?**

| Câu stakeholder nói | Framework | Metric ví dụ |
| --- | --- | --- |
| A. Thành công năm nay của cả product là gì? | North Star + input | Weekly active teams; input là activation, seat expansion |
| B. Redesign màn onboarding rồi, có hiệu quả không? | HEART (Task success, Adoption) | Tỷ lệ hoàn thành onboarding, time to first value |
| C. Sign-up ổn mà doanh thu đứng yên, mất người ở đâu? | AARRR | Tìm bước rơi nhiều nhất, thường là activation hoặc pilot → trả phí |
| D. Cần cam kết Q1 có số | OKRs | "Tăng activation từ 34% lên 45%" |
| E. Thử nghiệm tăng activation rồi, có gì hỏng không? | Guardrails | Hiệu năng, ticket support, khiếu nại, bảo mật |
| F. Feature AI summary sắp vào pilot | HEART + guardrails | Adoption, Happiness; guardrail độ chính xác, độ trễ, chi phí. Chưa đo doanh thu |

**Game 3: Giữ, bỏ hay làm guardrail cho dashboard pilot AI summary?**

| Metric | Đáp án | Lý do |
| --- | --- | --- |
| A. Tổng số summary đã tạo | Bỏ | Vanity, chỉ đi lên, không nói được có ai thấy hữu ích |
| B. Doanh thu từ feature | Bỏ | Sai giai đoạn, pilot là Introduction |
| C. Accuracy của model trên test set | Bỏ khỏi dashboard product, giữ cho engineering | Giải thích vì sao product metric thay đổi, bản thân nó không phải thành công |
| D. Số summary bị user báo sai | Guardrail | Chất lượng không được giảm khi usage tăng |
| E. % user pilot dùng lại summary ở tuần 4 | Giữ | Tín hiệu retention hợp giai đoạn, hỗ trợ primary metric |
| F. Chi phí mỗi summary | Guardrail | Phải nằm trong budget |

> Mỗi metric trên dashboard phải hợp giai đoạn, thay đổi được một quyết định, và là primary, secondary hỗ trợ primary, hoặc guardrail.

## Nguồn tự học

| Nguồn | Học gì |
| --- | --- |
| Lean Analytics (Croll & Yoskovitz) | Metric theo giai đoạn, one metric that matters |
| Amplitude, The North Star Playbook (miễn phí) | North Star và input metric |
| Google HEART framework (Rodden et al., miễn phí) | Metric cho feature và UX |
| Startup Metrics for Pirates (Dave McClure) | Funnel AARRR |
| Measure What Matters (John Doerr) | OKRs |
| Crossing the Chasm (Geoffrey Moore) | Vòng đời adoption ở thị trường B2B |
| Amplitude Academy (miễn phí) | Funnel, retention, cohort |
| Hamel Husain về LLM evals; AI Engineering (Chip Huyen) | Từ đánh giá AI tới product outcome |

## Tóm tắt

- Chọn framework theo câu hỏi, và dùng kết hợp: HEART cho feature, guardrail đặt cạnh, tất cả đóng góp vào North Star.
- Activation là lần đầu user nhận được giá trị; tìm bước rơi nhiều nhất trong funnel và sửa bước đó trước.
- Đặt guardrail và ngưỡng "dừng nếu" trước khi thử nghiệm. Metric chính thắng mà guardrail thua thì không ship.
- Mỗi feature có một primary metric, vài secondary và guardrail. Điền đủ 9 trường, nhất là decision rule, trước khi launch.
- Với feature AI, dẫn bằng product outcome; model metric chỉ giải thích vì sao product outcome thay đổi.

**Câu hỏi tự hỏi:** product của mình đang ở giai đoạn nào, và con số mình đang theo dõi có hợp giai đoạn đó không?
