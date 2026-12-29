---
title: "Tuần 3: Prioritization & Backlog Management"
category: Tuần 3
description: Cần gì trước khi tạo backlog, một backlog item tốt gồm gì, xếp hạng bằng tiêu chí và framework nào, và khi nào backlog sẵn sàng để review và để dev làm.
updatedAt: 2026-12-29
tags: [Product Owner, Backlog, Prioritization, WSJF, Definition of Ready]
status: published
order: 14
---

## Buổi này học gì?

Bài này dựa trên tài liệu PO được cung cấp, **Prioritization & Backlog Management – A Guide for New POs**. Tài liệu trả lời 4 câu hỏi:

1. Cần có gì **trước khi** tạo backlog?
2. Một **backlog item tốt** gồm những gì?
3. **Xếp hạng** backlog thế nào?
4. Khi nào backlog **sẵn sàng** để review và để dev làm?

Tuần 2 đã đi từ problem statement đến PRD, user story và acceptance criteria (xem [Tuần 2a](tuan-2a-start-with-why-problem-statement.md) và [Tuần 2b](tuan-2b-from-why-to-what-prd-stories-ac.md)). Tuần 3 đưa các story đó vào backlog, xếp thứ tự và chuẩn bị cho sprint.

## Product backlog và các loại item

**Product backlog** là danh sách **duy nhất, có thứ tự** gồm mọi thứ có thể được build cho product. PO sở hữu cả nội dung lẫn thứ tự.

**Sprint backlog** là phần team cam kết trong một sprint, cộng với kế hoạch để giao nó.

| Loại item | Dùng cho | Ví dụ |
| --- | --- | --- |
| **Epic** | Một khối giá trị lớn, giao qua nhiều sprint, thường gắn với PRD | SSO với SAML cho khách enterprise |
| **Story** | Một lát giá trị nhỏ, user thấy được, vừa một sprint | As an admin, I can map SAML groups to workspace roles |
| **Task / Sub-task** | Việc kỹ thuật cần để giao một story | Thêm bộ đọc SAML metadata |
| **Bug** | Hành vi không khớp với yêu cầu đã thống nhất | App Android crash khi mở file đính kèm lớn |
| **Spike** | Nghiên cứu có giới hạn thời gian để giảm bất định trước khi ước lượng | So sánh 2 model tóm tắt chạy trên thiết bị (tối đa 3 ngày) |
| **Tech debt** | Việc giữ product khỏe, user không thấy | Nâng thư viện mã hóa lên bản còn được hỗ trợ |

## Cần có gì trước khi viết backlog

> Thiếu các input này, backlog chỉ là danh sách yêu cầu chứ không phải kế hoạch.

| Input | Vì sao cần | Ai sở hữu / tìm ở đâu |
| --- | --- | --- |
| Product vision và product goal | Mọi item phải đẩy product tới goal | PO cùng product leadership |
| Roadmap hoặc OKR theo quý | Biết theme nào làm bây giờ, theme nào để sau | PO Lead / trang roadmap |
| Target user và persona | Đánh giá ai được lợi từ mỗi item | PRD, discovery notes |
| Problem statement hoặc PRD cho từng theme | Epic, story phải truy ngược về một problem đã được xác thực | PO |
| Kênh tiếp nhận | Yêu cầu khách, sales và presales, ticket support, phát hiện compliance, tech debt do team nêu | PO dựng quy trình triage |
| Ràng buộc | Compliance (ISO 27001, nơi lưu dữ liệu), deadline hợp đồng, lịch release, giới hạn nền tảng | PO cùng security, sales, tech lead |
| Năng lực team | Velocity trung bình và lịch nghỉ, để xếp hạng khớp với khả năng giao | Scrum Master / tech lead |
| Thiết lập Jira | Loại issue, workflow status, trường bắt buộc, label, component, fix version, template item | PO cùng Scrum Master |
| Definition of Ready và Definition of Done | Thống nhất khi nào item được bắt đầu, khi nào xong | Cả Scrum team |
| Cách ước lượng | Đơn vị thống nhất (story point hoặc T-shirt size) và story tham chiếu | Development team |

## Viết một backlog item tốt

Mỗi story trả lời **làm gì, vì sao, cho ai**, và **làm sao biết nó chạy**. Có thể dùng bảng dưới làm template mô tả trên Jira.

| Mục | Viết gì |
| --- | --- |
| Title | Ngắn, theo kết quả, ví dụ "Admin maps SAML groups to roles" |
| User story | As a [user], I want [capability], so that [benefit] |
| Context / problem | Vì sao quan trọng bây giờ; link tới epic và PRD |
| Acceptance criteria | Điều kiện kiểm được, tốt nhất theo Given / When / Then |
| Out of scope | Item này cố ý không làm gì |
| Non-functional requirements | Bảo mật, quyền riêng tư, hiệu năng, accessibility, compliance |
| Design | Link wireframe hoặc prototype nếu có UI |
| Dependencies | Team khác, API, hợp đồng hoặc item phải xong trước |
| Analytics | Event hoặc metric cần để đo thành công |
| Open questions | Điều chưa giải quyết, kèm người chịu trách nhiệm |

**INVEST: tiêu chí của một story tốt**

| Chữ | Nghĩa | Kiểm nhanh |
| --- | --- | --- |
| **I** | Independent | Build và release được mà không chờ story khác |
| **N** | Negotiable | Mô tả nhu cầu, chừa chỗ để team định hình giải pháp |
| **V** | Valuable | Mang lại thứ user hoặc business nhận thấy được |
| **E** | Estimable | Team hiểu đủ để ước lượng |
| **S** | Small | Vừa thoải mái trong một sprint |
| **T** | Testable | AC cho biết rõ khi nào là xong |

## Thêm cho feature AI

Với feature AI, story cần thêm 5 tiêu chí:

| Tiêu chí | Cần có |
| --- | --- |
| Quality bar | "Đủ tốt" nghĩa là gì với user, và bộ đánh giá hoặc cách kiểm |
| Failure handling | User thấy gì khi trả lời sai, độ tin thấp hoặc không có kết quả |
| Data needs | Dùng dữ liệu gì, xử lý và lưu ở đâu, giới hạn quyền riêng tư và nơi lưu |
| Fallback | Chuyện gì xảy ra khi model hoặc dịch vụ không khả dụng |
| Monitoring | Theo dõi chất lượng sau release thế nào để bắt regression |

> Mô tả kết quả và quality bar, không mô tả model hay kiến trúc. Để "cách làm" cho team; khi cách tiếp cận thật sự chưa chắc thì dùng spike.

## Tiêu chí xếp hạng

| Tiêu chí | Câu hỏi |
| --- | --- |
| User / customer value | Cải thiện bao nhiêu cho user, và cho bao nhiêu user? |
| Business value | Có giúp thắng, giữ, mở rộng khách, hoặc thực hiện cam kết hợp đồng? |
| Strategic alignment | Có hỗ trợ product goal hoặc OKR hiện tại? |
| Time criticality | Có deadline, mốc pháp lý hay cửa sổ thị trường? Chờ thì mất gì? |
| Risk reduction / enablement | Có giảm rủi ro bảo mật, compliance, kỹ thuật, hoặc mở khóa việc sau? |
| Effort / cost | To cỡ nào so với item khác? |
| Confidence | Chắc chắn bao nhiêu về ước lượng giá trị và effort? |
| Dependencies | Có việc gì phải xảy ra trước, hay item này mở khóa việc khác? |

## Framework xếp hạng

Framework dùng để **dẫn dắt thảo luận**, không thay cho phán đoán.

| Framework | Hợp với | Cách làm |
| --- | --- | --- |
| **MoSCoW** | Thống nhất scope release với stakeholder | Must / Should / Could / Won't have this time |
| **RICE** | So sánh feature khác kích cỡ | Score = Reach × Impact × Confidence ÷ Effort |
| **WSJF** | Xếp thứ tự epic khi chậm trễ tốn kém | Score = (Business value + Time criticality + Risk reduction/enablement) ÷ Job size |
| **Kano** | Hiểu mức hài lòng của khách | Chia feature thành basic, performance, delighter |
| **Value vs effort** | Phân loại nhanh trong workshop | Đặt item lên lưới 2×2; bắt đầu từ giá trị cao, effort thấp |

**Ví dụ WSJF** (thang tương đối 1, 2, 3, 5, 8, 13; số chỉ để minh họa):

| Item | Business value | Time criticality | Risk reduction | Job size | WSJF | Hạng |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Sửa crash Android khi mở file lớn | 5 | 8 | 3 | 3 | 5.33 | 1 |
| SSO với SAML (cần cho hợp đồng enterprise đã ký) | 8 | 13 | 5 | 8 | 3.25 | 2 |
| Cải thiện tìm kiếm tin nhắn | 8 | 3 | 2 | 5 | 2.60 | 3 |
| AI meeting summary (pilot) | 5 | 2 | 5 | 13 | 0.92 | 4 |

Fix crash đứng đầu theo điểm, và cũng theo luật bug bắt buộc ở phần sau. AI pilot xếp cuối chủ yếu vì job size lớn.

> Tách AI pilot thành một lát đầu nhỏ hơn sẽ nâng điểm. Cách này thường tốt hơn là tranh cãi về giá trị.

## Luật xếp thứ tự

Thống nhất các luật này trước với team và stakeholder, để việc xếp hạng dễ đoán:

- **Item bắt buộc lên đầu:** lỗ hổng bảo mật nghiêm trọng, phát hiện compliance, cam kết pháp lý hoặc hợp đồng, bug production nghiêm trọng, bất kể điểm.
- **Bug severity policy:** severity nào được ngắt sprint, severity nào vào sprint sau, severity nào xếp hạng như item thường.
- **Chia capacity:** dành sẵn một phần mỗi sprint cho từng loại việc, ví dụ 70% feature, 20% tech debt, 10% bug; điều chỉnh theo sức khỏe product.
- **Phụ thuộc:** item không được xếp trên các item mà nó phụ thuộc.
- **Xếp hạng lại đều đặn:** xem lại đầu backlog ít nhất mỗi sprint, toàn bộ backlog mỗi tháng.

## Backlog khỏe: DEEP và vòng đời item

| Chữ | Nghĩa |
| --- | --- |
| **D** | Detailed appropriately: item trên đầu chi tiết, item bên dưới để thô |
| **E** | Estimated: item trên đầu đã được team ước lượng |
| **E** | Emergent: item được thêm, sửa, bỏ khi học thêm |
| **P** | Prioritized: backlog có thứ tự, giá trị cao nhất ở trên |

> Luôn giữ khoảng 1.5–2 sprint item Ready ở đầu backlog.

**Vòng đời một item:**

| Trạng thái | Nghĩa | Ai chuyển |
| --- | --- | --- |
| Draft | Ý tưởng hoặc yêu cầu đã ghi nhận, chưa refine | Bất kỳ ai (qua triage) |
| PO review | PO đã thêm problem, user story và AC đầu tiên | PO |
| Internal review | Tech lead, UX và QC review tính khả thi, design, khả năng test | PO yêu cầu, reviewer comment |
| Ready | Đạt Definition of Ready và đã ước lượng | Team đồng ý trong refinement |
| In sprint | Được chọn trong sprint planning | Team |
| Done | Đạt Definition of Done | Team làm, PO accept |

![Sơ đồ sáu trạng thái nối tiếp của một backlog item: Draft, PO review, Internal review, Ready, In sprint, Done. Dưới mỗi bước ghi người chuyển trạng thái. Cổng Definition of Ready đặt trước Ready, cổng Definition of Done đặt trước Done.](images/tuan-3/tuan-3-y-tuong-hoac-yeu-cau-da.png)

## Review trước khi vào sprint

**PO tự kiểm trước khi gửi internal review:**

- Đã link tới epic, **PRD** hoặc **problem statement**
- **User story** và context nói rõ ai được lợi và vì sao là bây giờ
- Có bản nháp AC đầu tiên
- Đã ghi out-of-scope
- Đã liệt kê yêu cầu non-functional và compliance đã biết
- Đã liệt kê câu hỏi mở, mỗi câu có người trả lời
- Đã đặt mức ưu tiên sơ bộ

**Mỗi reviewer kiểm gì:**

| Reviewer | Kiểm |
| --- | --- |
| Tech lead / engineer | Tính khả thi, các phương án kỹ thuật, phụ thuộc, size sơ bộ, có cần spike không |
| UX / designer | Đã có hay cần design, user flow đủ chưa, trạng thái edge và error |
| QC | AC kiểm được, có test data, ảnh hưởng regression |
| Security / compliance (khi cần) | Xử lý dữ liệu, mã hóa, phân quyền, nhu cầu audit, control ISO 27001 |

## Definition of Ready và Definition of Done

**Definition of Ready:** item được vào sprint planning khi:

- Giá trị và user story rõ, đã thống nhất
- AC đầy đủ và kiểm được
- Design đã đính kèm và đã review (nếu có UI)
- Phụ thuộc đã giải quyết hoặc đã lên kế hoạch
- Yêu cầu non-functional và compliance đã định nghĩa
- Team đã ước lượng và item vừa một sprint
- Không còn câu hỏi mở nào chặn việc bắt đầu

**Definition of Done** (ví dụ):

- Code đã review và merge
- AC đã được QC xác nhận
- Automated test đã thêm và đang pass
- Đã qua kiểm tra bảo mật và compliance
- **Analytics** event đã cài (nếu cần)
- Tài liệu và release note đã cập nhật
- PO đã accept

## Nhịp làm việc của PO

| Khi nào | Việc |
| --- | --- |
| Hằng ngày (15 phút) | Triage request và bug mới vào Draft, hoặc từ chối kèm lý do |
| Hằng tuần (1 giờ) | Backlog refinement với team cho 1–2 sprint tới |
| Mỗi sprint | Xếp hạng lại đầu backlog trước sprint planning |
| Hằng tháng | Review toàn bộ backlog: đóng item cũ, kiểm lại độ khớp với roadmap |

## Nguồn học thêm

| Loại | Nguồn | Nội dung |
| --- | --- | --- |
| Đọc | The Scrum Guide (scrumguides.org, miễn phí) | Product backlog, refinement, trách nhiệm của PO |
| Sách | Agile Product Management with Scrum (Roman Pichler) | Cấu trúc backlog, DEEP, refinement |
| Sách | User Stories Applied (Mike Cohn) | Viết story và AC |
| Sách | User Story Mapping (Jeff Patton) | Sắp xếp backlog theo user journey |
| Đọc | The Humanizing Work Guide to Splitting User Stories (Richard Lawrence) | Các cách tách story |
| Đọc | Intercom blog: RICE prioritization | Chấm điểm RICE |
| Đọc | Scaled Agile Framework: WSJF | WSJF và cost of delay |
| Sách | The Principles of Product Development Flow (Donald Reinertsen) | Cost of delay, nền tảng của WSJF |
| Khóa học | Scrum.org PSPO I · Atlassian University (Jira backlog) | Quản lý backlog trong Scrum và trên Jira |

## Tóm tắt

- Product backlog là danh sách duy nhất, có thứ tự; PO sở hữu cả nội dung lẫn thứ tự.
- Trước khi viết backlog, cần vision, roadmap, persona, problem statement hoặc PRD, ràng buộc, năng lực team, DoR và DoD.
- Một story tốt trả lời làm gì, vì sao, cho ai, làm sao biết nó chạy, và đạt INVEST. Feature AI cần thêm quality bar, failure handling, data needs, fallback và monitoring.
- Xếp hạng theo tiêu chí rõ ràng; framework như MoSCoW, RICE, WSJF, Kano chỉ dẫn dắt thảo luận. Item bắt buộc luôn lên đầu.
- Backlog khỏe theo DEEP, luôn có 1.5–2 sprint item Ready, và đi qua vòng đời Draft → PO review → Internal review → Ready → In sprint → Done.
