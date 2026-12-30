---
title: "Research Plan"
category: Research
description: Template lên kế hoạch cho một nghiên cứu, viết xong trước khi tuyển người tham gia.
updatedAt: 2026-12-30
tags: [Template, Research Plan, Research]
status: published
order: 10.2
series: "Template: Research"
folder: "Bộ template UX"
---

## Dùng khi nào?

Trước khi tuyển bất kỳ ai. Mỗi nghiên cứu một trang, dù là phỏng vấn, usability test, khảo sát hay diary study. Nếu bạn chưa điền được mục "The decision" thì nghiên cứu chưa sẵn sàng để chạy.

| Property | Value |
| --- | --- |
| Study name | `[ ]` |
| Product area | `[ ]` |
| Researcher | `[ ]` |
| Method | Interview / Usability test / Survey / Diary study / Card sort |
| Status | Planned / In field / Analyzing / Complete |
| Dates | `[Bắt đầu]` đến `[Kết thúc]` |

## 1. The decision this study informs

| Question | Answer |
| --- | --- |
| What decision is waiting on this? | `[Ví dụ: có làm lại phần tóm tắt checkout trước quý tới không]` |
| Who makes that decision? | `[Tên và vai trò]` |
| What happens if we skip the study? | `[Team đoán, và cái giá nếu đoán sai]` |
| When is the decision made? | `[Ngày. Đây mới là deadline thật.]` |

> Nghiên cứu không phục vụ quyết định nào thì không nên chạy.

## 2. Research questions

Ba đến năm câu là tối đa. Đây là câu hỏi của team, không phải câu bạn đọc cho người tham gia.

| # | Research question | Why it matters |
| --- | --- | --- |
| 1 | `[Người dùng có hiểu cách tính khoản phí theo tỷ lệ không?]` | `[Quyết định có làm lại phần ước tính hay không]` |
| 2 |  |  |
| 3 |  |  |

Out of scope: `[Điều nghiên cứu này sẽ không trả lời]`

## 3. What we already believe

Viết giả định ra trước để nghiên cứu có thể bác bỏ nó.

| Assumption | Confidence | Source |
| --- | --- | --- |
| `[Khách mua license theo lô]` | Low | `[Ý kiến trong team, chưa có bằng chứng]` |
| `[Phí theo tỷ lệ là chỗ gây rối nhất]` | Medium | `[Ticket support]` |

| Hypothesis | We'll know it's true if… |
| --- | --- |
| `[H1]` | `[Tín hiệu quan sát được]` |
| `[H2]` | `[Tín hiệu quan sát được]` |

## 4. Method

| Field | Value |
| --- | --- |
| Method | `[Ví dụ: 6 buổi usability test từ xa, có người dẫn, 45 phút mỗi buổi]` |
| Why this method | `[Gắn với câu hỏi nghiên cứu, không phải vì tiện]` |
| Sessions | `[Số người, thời lượng]` |
| Moderated | Yes / No |
| Environment | `[Build ID hoặc bản đã gắn tag]` |

Nghiên cứu nào cho ra điểm số hoặc so sánh thì phải ghi build ID. Không có nó, kết quả không lặp lại được.

## 5. Participants

| Segment | Target n | Screening criteria | Why this segment |
| --- | --- | --- | --- |
| `[ ]` | `[ ]` | `[Đã làm việc X trong 30 ngày qua]` | `[ ]` |

- Exclusions: `[Nhóm cố ý không mời, và lý do]`
- Recruiting channel: `[Panel / danh sách khách hàng / nội bộ]`
- Incentive: `[ ]`

## 6. Discussion guide

| # | Task or question | What we're watching for |
| --- | --- | --- |
| 1 | `[Ví dụ: tìm một file và chia sẻ cho đồng nghiệp]` | `[Thời gian, chỗ ngập ngừng, đường đi sai]` |
| 2 |  |  |
| 3 |  |  |

Cần kịch bản cho cả buổi thì xem [Kịch bản usability test](template-usability-test-script.md).

## 7. What we will measure

Tách điều người dùng làm với điều họ nói. Hành vi là bằng chứng mạnh hơn ý kiến.

| Type | Measure | Definition | Target or benchmark |
| --- | --- | --- | --- |
| Behavioural | Task success rate | % người hoàn thành mà không cần giúp | `[ ]` |
| Behavioural | Time on task | Thời gian trung vị để hoàn thành | `[ ]` |
| Behavioural | Error rate | Số lần đi sai trước khi xong | `[ ]` |
| Attitudinal | SEQ | Tự chấm độ dễ từng task, thang 1–7 | `[ ]` |
| Attitudinal | SUS | Bảng hỏi chuẩn về usability sau buổi test | Trung vị ngành khoảng 68 |

## 8. Risks and limitations

| Risk | Mitigation |
| --- | --- |
| `[Mẫu nhỏ, không đại diện thống kê]` | `[Báo cáo như tín hiệu định tính, không trích phần trăm]` |
| `[Người tham gia là nội bộ, có thể đã biết sản phẩm]` | `[Tách kết quả nội bộ ra riêng]` |
| `[Môi trường thay đổi giữa chừng]` | `[Khóa build, bỏ và chạy lại buổi bị ảnh hưởng]` |

## 9. Timeline

| Phase | Owner | Dates |
| --- | --- | --- |
| Plan approved |  |  |
| Recruiting |  |  |
| Sessions |  |  |
| Synthesis |  |  |
| Readout |  |  |

## 10. Deliverables

| Output | Audience | Format |
| --- | --- | --- |
| [Findings report](template-research-findings.md) | Design, PO, Dev | Trang tài liệu |
| Insight records | Cả công ty | Research repository |
| Readout | Stakeholders | Trình bày 20 phút |
