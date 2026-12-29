---
title: "Tuần 6: Communication & Stakeholder Management"
category: Tuần 6
description: PO không chỉ nhận yêu cầu rồi chuyển cho team. Làm cầu nối hai chiều, thuyết phục bằng dữ liệu khi không có quyền ra lệnh, đàm phán theo lợi ích và minh bạch về trade-off.
updatedAt: 2026-12-29
tags: [Product Owner, Stakeholder, Communication, Negotiation, Trade-off]
status: published
order: 18
---

## Buổi này học gì?

**Ý chính:** PO không chỉ nhận yêu cầu rồi chuyển cho team. Mục tiêu là biến mỗi lần làm việc với stakeholder thành **một mối quan hệ cùng nhau tạo ra giá trị**, dựa trên dữ liệu và sự minh bạch.

Bài này dùng lại nhiều thứ từ các tuần trước: framework xếp hạng ở [Tuần 3](tuan-3-prioritization-backlog-management.md), evidence ladder ở [Tuần 2a](tuan-2a-start-with-why-problem-statement.md), research và benchmark ở [Tuần 4](tuan-4-product-research-competitor-benchmarking.md), decision log ở [Tuần 2b](tuan-2b-from-why-to-what-prd-stories-ac.md). Tuần 6 là lúc dùng chúng để giao tiếp và thuyết phục.

## PO là cầu nối giữa business và team

PO đứng ở giữa chiến lược kinh doanh và việc thực thi kỹ thuật. Thông tin phải đi theo **cả hai chiều**:

![Sơ đồ ba khối nằm ngang: Business, Product Owner, Dev Team. Mũi tên hai chiều nối các khối: từ Business sang Dev Team là nhu cầu của business, từ Dev Team về Business là năng lực, rủi ro và tiến độ. Ba việc của PO ghi quanh khối giữa.](images/tuan-6/tuan-6-po-dung-o-giua-chien-luoc.png)

- Đưa nhu cầu của business xuống team.
- Đưa thực tế của team (năng lực, rủi ro, tiến độ) lên business.

Khi cầu nối này làm tốt, requirement được làm rõ ngay từ đầu sprint, team ít phải làm lại, nhờ đó sản phẩm ra thị trường nhanh hơn.

Ba việc chính của PO ở vai trò này:

1. **Vision Translation:** chuyển tầm nhìn của lãnh đạo thành user story cụ thể, team làm được.
2. **Scope Protection:** giữ cho team không bị dồn thêm việc ngoài phạm vi đã thống nhất.
3. **Stakeholder Alignment:** cập nhật tiến độ đều đặn, rõ ràng để mọi người cùng nắm một bức tranh.

## Xếp ưu tiên có cấu trúc

- **Bắt đầu từ business vision.** Align thật sự không dừng ở việc gom requirement, mà là biến tầm nhìn chung thành việc kỹ thuật cụ thể.
- **Dùng framework như MoSCoW hoặc RICE** để xếp ưu tiên khách quan theo impact và effort (xem lại [Tuần 3](tuan-3-prioritization-backlog-management.md)).
- **Thống nhất một Definition of Done chung** để thứ team giao ra khớp với điều business mong đợi.
- **Luôn hỏi "tại sao" chứ không chỉ "cái gì".** Hiểu được lý do thì PO mới thương lượng được requirement, và team build những feature có ROI đo được.

## Benefits Tower

Giao tiếp tốt tạo ra giá trị cộng dồn ở nhiều tầng, không chỉ cho một bên:

| Tầng | Được lợi gì |
| --- | --- |
| Users | Sản phẩm dễ dùng, giải đúng vấn đề thật |
| Business | Tăng doanh thu và thị phần nhanh hơn |
| Stakeholders | ROI dự đoán được, theo dõi tiến độ minh bạch |
| Peers | Các team phối hợp với nhau trơn tru hơn |
| Dev Team | Tập trung hơn, ít bị chuyển việc giữa chừng, tinh thần tốt hơn vì thấy code mình viết tác động tới khách hàng |

## Thuyết phục khi không có quyền ra lệnh

**Influencing Without Authority:** PO thường không phải sếp của stakeholder hay của team, nên phải thuyết phục bằng hai thứ.

**1. Dữ liệu và số liệu**

- **User research:** pain point đã kiểm chứng, feedback định tính, kết quả usability test.
- **Market analytics:** product analytics, xu hướng sử dụng, số liệu benchmark đối thủ.
- Dùng evidence để bảo vệ roadmap khi có request mới hoặc khi phải đổi thứ tự ưu tiên, để cuộc nói chuyện dựa trên sự thật chứ không phải ý kiến.

**2. Thấu hiểu và cùng mục tiêu**

- Lắng nghe chủ động để tìm ra lý do thật phía sau một feature request.
- Đặt quyết định vào KPI chung của tổ chức, không phải mong muốn riêng của một bên.
- Có trust rồi thì PO mới nói "không" được mà không làm hỏng quan hệ.

> Đây chính là evidence ladder ở Tuần 2a và phần research, benchmark ở Tuần 4, được dùng vào việc thuyết phục.

## Đàm phán: cân bằng giá trị và ràng buộc

**Principled Negotiation: tập trung vào lợi ích, không phải lập trường**

- Stakeholder hay đưa ra một giải pháp kỹ thuật, trong khi thứ họ cần là một kết quả kinh doanh. PO đào ra nhu cầu đó, giống "nghe ra cơn mưa phía sau chiếc áo mưa" ở Tuần 2a.
- **Tách người ra khỏi vấn đề:** giữ quan hệ tốt nhưng vẫn chặt chẽ về scope.
- **Thống nhất tiêu chí khách quan:** KPI đo được, tiêu chuẩn nghiệm thu đã đồng ý.

**Đưa ra phương án thay thế**

- Nói rõ điều gì sẽ xảy ra nếu lùi lại hoặc chỉ làm bản MVP trước.
- **Chia tầng giải pháp:** phần Must-Have làm ngay, phần còn lại để Phase 2, thay vì từ chối thẳng.
- **Request gấp thì đổi scope:** đưa item mới vào và bỏ ra một item ưu tiên thấp hơn, nói rõ cho mọi người biết.

**Cùng thắng (Win-Win)**

- Tổ chức workshop có cả engineering và business để cùng giải bài toán.
- **Giao từng phần nhỏ:** proof-of-concept nhanh, lấy feedback rồi làm tiếp.
- Ưu tiên xây trust lâu dài hơn là nhượng bộ trước mắt, sau này cần đổi hướng sẽ dễ hơn.

## Xử lý xung đột và trade-off

Xung đột là chuyện chắc chắn sẽ có. Cách xử lý là **chủ động và minh bạch về trade-off** trước khi khoảng cách kỳ vọng lớn dần.

1. **Cho thấy trade-off:** nói sớm, nói rõ được gì và mất gì khi chọn phương án nào.
2. **Dùng capacity và velocity:** cho stakeholder thấy cái giá thật của việc thêm requirement giữa sprint.
3. **Workshop chung:** khi các phòng ban tranh nhau ưu tiên trên roadmap, cùng chốt một metric quan trọng nhất để làm thước đo.
4. **Ghi lại quyết định:** ghi quyết định kèm lý do vào decision log (xem [Tuần 2b](tuan-2b-from-why-to-what-prd-stories-ac.md)) để tránh tranh cãi về sau và giữ được trust kể cả khi một request bị lùi lại.

## Tóm tắt

**Những điều cần nhớ:**

- Trust với stakeholder là nền móng để giao hàng đúng và giữ được sự đồng thuận.
- Làm cầu nối giữa business và team, thông tin đi cả hai chiều.
- Xếp ưu tiên bằng framework khách quan và bám theo vision.
- Thuyết phục bằng dữ liệu, minh bạch khi có xung đột.
- Đều đặn tạo giá trị cho mọi tầng của Benefits Tower thì uy tín của PO mới bền.

**Bước tiếp theo:** lên lịch một buổi roadmap alignment với stakeholder.
