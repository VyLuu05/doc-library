---
title: "Tuần 7a: Product Lifecycle – Metric theo giai đoạn"
category: Tuần 7
description: Metric đúng hay sai phụ thuộc vào giai đoạn của product và của feature. Hai vòng đời PO làm việc cùng lúc, metric leading và lagging theo từng giai đoạn, và metric riêng cho B2B enterprise.
updatedAt: 2026-12-25
tags: [Product Owner, Product lifecycle, Success metrics, Leading metric, B2B]
status: published
order: 19
series: "Tuần 7: Product Lifecycle & Success Metrics"
---

## Buổi này học gì?

**Ý chính:** trả lời câu hỏi mà stakeholder nào cũng sẽ hỏi, **"làm sao biết feature này hiệu quả?"**. Metric đúng hay sai phụ thuộc vào **giai đoạn** của product và của feature.

**Output của tuần:** 2–3 success metric cho feature mình đang làm, ghi rõ đo thế nào và đo ở đâu.

**Thứ tự của buổi học:**

1. Product và feature của mình đang ở giai đoạn nào?
2. Ở giai đoạn đó thì thành công trông ra sao?
3. Định nghĩa success metric cho feature mình own.

Chọn sai metric thì ra sai quyết định, ví dụ đuổi theo doanh thu khi user còn chưa quay lại dùng, hoặc ăn mừng lượng sign-up trong khi product đã trưởng thành đang mất khách.

Tuần 7 gồm hai bài. Bài này trả lời câu 1 và 2. Bài sau, [Tuần 7b: Success Metrics – Framework, template & bài tập](tuan-7b-success-metrics-framework-template.md), trả lời câu 3.

## Mỗi background mang theo gì, cần đổi gì

| Background | Đang mạnh ở | Dễ mắc | Cần đổi |
| --- | --- | --- | --- |
| Developer | Log, monitoring, dashboard | Đo hệ thống (request, lỗi, uptime) thay vì đo user; track mọi thứ "cho chắc" | Đo xem user có nhận được giá trị không, không chỉ hệ thống có chạy không |
| UX | Quan sát user thật, task success, hiểu "tại sao" sau con số | Tin 5 buổi test hơn 5.000 user, hoặc không tin số liệu | Đo task success trên toàn bộ user, dùng research để giải thích con số |
| QC | AC, test plan, defect rate | Chỉ nghĩ pass/fail; coi "release xong, test pass" là done | Không phải "nút chạy được" mà là "đủ người dùng nút đó để nó có ý nghĩa" |

## Hai vòng đời PO làm việc cùng lúc

- **Product lifecycle:** giai đoạn thị trường của cả product, Discovery → Introduction → Growth → Maturity → Decline. Câu hỏi của PO: product đang ở đâu, lúc này nên tập trung vào gì?
- **Feature delivery lifecycle:** một feature đi từ problem tới release và học hỏi, Discover → Define → Design → Build → Launch → Measure. Câu hỏi của PO: feature này có giải đúng problem đã chọn không, và dựa vào đâu để biết?

> Product đã trưởng thành vẫn có thể ra một feature đang ở giai đoạn Introduction. Đánh giá feature theo giai đoạn của chính nó.

![Hai dải ngang. Dải trên là product lifecycle từ Discovery đến Decline, đánh dấu product đang ở Maturity còn feature mới đang ở Introduction. Vì vậy đo feature bằng activation rate và time to first value, không đo bằng net revenue retention. Dải dưới là feature delivery lifecycle từ Discover đến Measure.](images/tuan-7a/tuan-7a-product-da-truong-thanh-van-co.png)

## Các giai đoạn của product lifecycle

| Giai đoạn | Mục tiêu | Câu hỏi chính | Quyết định thường gặp |
| --- | --- | --- | --- |
| Discovery & validation | Chứng minh problem có thật và đáng giải | Pain có thật không? Ai gặp? Họ có cam kết không? | Tiếp tục, đổi hướng hay dừng |
| Introduction (MVP, pilot) | Chứng minh solution mang lại giá trị cho khách đầu tiên | User pilot có thấy giá trị nhanh và quay lại không? | Cần sửa gì trước khi scale |
| Growth | Mở rộng adoption và doanh thu | Có thêm được khách và mở rộng trong khách hiện tại không? | Đầu tư vào nhóm khách và feature nào |
| Maturity | Giữ khách, giữ chi phí và lợi nhuận ổn | Có giữ được khách không? Chi phí phục vụ có kiểm soát được không? | Cải thiện cái đang có hay mở sang nhóm khách mới |
| Decline / sunset | Kết thúc vòng đời có trách nhiệm | Usage có đang giảm? Có sản phẩm thay thế chưa? | Giữ, đổi trọng tâm hay cho nghỉ hưu |

**Việc của PO ở từng giai đoạn:**

- **Discovery:** phỏng vấn, problem statement, prototype.
- **Introduction:** onboarding, lặp nhanh, sát khách pilot.
- **Growth:** lấp khoảng trống so với đối thủ, onboarding ở quy mô lớn, sẵn sàng cho enterprise.
- **Maturity:** retention, độ ổn định, hiệu năng, tech debt, upsell.
- **Decline:** lộ trình chuyển đổi, truyền thông và nghĩa vụ hợp đồng.

## Feature delivery lifecycle gắn với chương trình

Mỗi bước của feature delivery lifecycle ứng với một tuần đã học:

1. **Discover:** problem statement ([Tuần 2a](tuan-2a-start-with-why-problem-statement.md)).
2. **Research:** benchmark ([Tuần 4](tuan-4-product-research-competitor-benchmarking.md)).
3. **Define:** PRD có success metric ([Tuần 2b](tuan-2b-from-why-to-what-prd-stories-ac.md), [Tuần 3](tuan-3-prioritization-backlog-management.md) và tuần này).
4. **Design:** prototype đã review ([Tuần 5a](tuan-5a-wireframes-prototypes-brief-review.md)).
5. **Plan:** backlog Ready, kế hoạch stakeholder.
6. **Build & test.**
7. **Launch:** release note, rollout.
8. **Measure & learn:** cải thiện, mở rộng hay dừng.

Hai bước quan trọng nhất của tuần này là **Define** và **Measure & learn**.

> Metric phải nằm trong PRD trước khi build để team làm tracking cùng lúc với feature. Định nghĩa metric sau khi release thì thường không đo được vì tracking chưa từng được làm.

## Metric theo từng giai đoạn

| Giai đoạn | Loại metric | Ví dụ |
| --- | --- | --- |
| Discovery | Leading | % người được phỏng vấn xác nhận pain; số đăng ký pilot hoặc cam kết bằng văn bản; task success trên prototype |
| Introduction | Chủ yếu leading | Activation rate; time to first value; week-4 retention của user pilot; tỷ lệ pilot chuyển sang trả phí |
| Growth | Kết hợp | Số account mới; thêm user trong khách hiện tại; feature adoption; DAU ÷ MAU (stickiness); win rate |
| Maturity | Chủ yếu lagging | Churn khách và doanh thu; net revenue retention; CSAT, NPS; ticket trên mỗi user active; uptime so với SLA |
| Decline | Lagging | Xu hướng usage; tỷ lệ chuyển sang sản phẩm thay thế; chi phí bảo trì; số khách bị ảnh hưởng |

- **Leading metric** thay đổi sớm nên hành động được ngay.
- **Lagging metric** xác nhận kết quả sau khi đã xảy ra.

Giai đoạn đầu chưa có lịch sử doanh thu nên phải dựa vào leading metric.

## Ví dụ đọc số theo giai đoạn

Ví dụ một app nhắn tin cho team (số minh họa):

| Giai đoạn | Số liệu | Quyết định |
| --- | --- | --- |
| Discovery, 15 IT admin | 80% xác nhận pain; 4 thư cam kết pilot; 7/10 làm xong task chính trên prototype; 3 người sẵn sàng trả tiền | Đi tiếp, chạy pilot với 6 tổ chức |
| Introduction, 6 tổ chức pilot | Activation 62%; time to first value 1,5 ngày; week-4 retention 48% (target 60%); 2/6 chuyển trả phí | User có dùng thử nhưng không ở lại. Sửa onboarding trước khi scale |
| Growth, 120 tổ chức | +18 account/quý; seat mỗi account 85 → 140; DAU÷MAU 46%; win rate 32% | Build các tính năng admin mà khách lớn yêu cầu |
| Maturity, 900 tổ chức | Churn 6%/năm; NRR 108%; ticket 3,2/100 user và đang tăng; uptime 99,95% so với SLA 99,9% | Giảm tải support và chi phí phục vụ, tăng upsell |
| Decline, app desktop cũ | User hằng tuần giảm 9%/tháng; 64% đã chuyển app mới; còn 35 khách; €40k/quý bảo trì | Chốt ngày dừng, hỗ trợ 35 khách cuối chuyển đi |

> Giai đoạn đầu chưa đặt target doanh thu. Mỗi bộ số liệu đều phải dẫn tới một quyết định.

## Metric riêng cho B2B enterprise và product có quy định

| Mảng | Ví dụ metric | Vì sao quan trọng |
| --- | --- | --- |
| Licence use | Licence đã mua so với licence đang dùng; hoạt động của admin và end-user | Dùng ít là rủi ro không gia hạn, dù hợp đồng nhìn vẫn ổn |
| Deployment | Thời gian triển khai, onboard một tổ chức mới | Triển khai lâu làm chậm doanh thu và khách khó chịu |
| Security & compliance | Thời gian vá lỗi bảo mật nghiêm trọng; audit finding còn mở; số sự cố | Ảnh hưởng trực tiếp tới trust, gia hạn và chứng chỉ như ISO 27001 |
| Reliability | Uptime so với SLA; số sự cố và thời gian xử lý | Tiêu chí mua chính của khách có quy định |
| Sales support | Thời gian trả lời bảng hỏi bảo mật; tỷ lệ trial thành công | Rút ngắn chu kỳ bán hàng enterprise |

**Với product mã hóa đầu cuối hoặc chú trọng privacy:** không dùng nội dung để phân tích được. Đo bằng event đã tổng hợp và ẩn danh (có consent khi cần), dữ liệu admin console, khảo sát, feedback từ customer success. Thống nhất với security và legal những gì được thu thập **trước khi** định nghĩa metric.

## Tóm tắt

- Có hai vòng đời chạy cùng lúc: product lifecycle và feature delivery lifecycle. Đánh giá feature theo giai đoạn của chính nó, không theo giai đoạn của product.
- Mỗi giai đoạn có mục tiêu, câu hỏi và quyết định riêng, nên metric cũng khác nhau.
- Giai đoạn đầu dựa vào leading metric; giai đoạn sau mới dựa nhiều vào lagging metric như churn, NRR.
- Metric phải nằm trong PRD trước khi build, nếu không thì tracking sẽ không có.
- Mỗi bộ số liệu phải dẫn tới một quyết định.
- B2B enterprise cần thêm metric về licence, triển khai, bảo mật, độ ổn định và hỗ trợ sales; product chú trọng privacy phải thống nhất với security và legal trước.

Bài tiếp theo: [Tuần 7b: Success Metrics – Framework, template & bài tập](tuan-7b-success-metrics-framework-template.md).
