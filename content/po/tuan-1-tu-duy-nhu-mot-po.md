---
title: "Tuần 1: Tư duy như một Product Owner"
category: Tuần 1
description: Bảy nguyên tắc nền tảng giúp bạn chuyển từ "làm thế nào" sang "tại sao", từ output sang outcome, và chịu trách nhiệm cho quyết định sản phẩm.
updatedAt: 2026-12-29
tags: [Product Owner, Mindset, Think like a PO]
status: published
order: 11
---

## Vì sao phải đổi cách nghĩ?

Phần lớn PO mới đến từ vai trò Dev hoặc QC. Ở vai trò cũ, câu hỏi đầu tiên khi nhận yêu cầu thường là **"làm thế nào"**: implement ra sao, viết test case gì. Với PO, câu hỏi đầu tiên là **"tại sao"**.

Trước khi phân tích bất cứ request nào, hãy hiểu **context gốc** của nó:

- **Nguồn request:** đến từ đâu, ai đang cần?
- **Mục tiêu:** team muốn thay đổi hoặc cải thiện điều gì?
- **Constraint:** giới hạn về thời gian, nguồn lực, kỹ thuật, pháp lý.
- **Dependency:** việc này phụ thuộc vào team, hệ thống hay quyết định nào khác.

> Dev/QC bắt đầu từ "làm thế nào". PO bắt đầu từ "tại sao".

## Tách fact khỏi assumption

Một quyết định tốt dựa trên **evidence**, không dựa trên cảm giác. Vì vậy, việc đầu tiên khi đọc một request hay một cuộc thảo luận là tách hai loại thông tin:

| Loại | Là gì | Ví dụ |
| --- | --- | --- |
| **Fact** | Điều kiểm chứng được | Data, ticket, feedback đã được ghi nhận |
| **Assumption** | Cách hiểu hoặc phỏng đoán của một người | "Chắc user thấy màn hình này khó dùng" |

Assumption không xấu. Nó chỉ nguy hiểm khi bị coi như fact. Hãy **gọi tên assumption** một cách rõ ràng, để team biết cần kiểm chứng điều gì trước khi đặt cược vào nó.

> Mỗi khi nghe "chắc là", "ai cũng biết", "user muốn"... hãy hỏi: bằng chứng ở đâu?

## Problem trước solution

Requirement thường được viết sẵn dưới dạng **giải pháp**: "thêm nút export", "làm thêm màn hình báo cáo". Khi context chưa rõ, một requirement như vậy dễ kéo cả team thẳng tới một kết luận chưa được kiểm chứng.

Việc của PO là **đào ngược** về nhu cầu hay vấn đề thật đằng sau request đó, bằng những câu hỏi đúng, trước khi team đi tiếp:

1. Ai đang gặp vấn đề này?
2. Họ gặp nó trong tình huống nào?
3. Hiện tại họ đang xử lý ra sao, và tốn kém thế nào?
4. Nếu giải quyết được, điều gì sẽ thay đổi?

Kỹ thuật đào vấn đề và cách viết problem statement sẽ được trình bày chi tiết ở bài Tuần 2.

## Product common sense: nhìn từ kỳ vọng của user

Một feature không phải là một màn hình. Nó gồm nhiều **user flow**, và mỗi flow có một mục tiêu user muốn hoàn thành.

Với từng flow, hãy tự hỏi:

1. User **kỳ vọng** hệ thống phản hồi và dẫn dắt họ thế nào, từ bước đầu đến bước cuối?
2. Kỳ vọng đó có đúng trong **mọi tình huống** không: lần đầu dùng, dữ liệu trống, mạng lỗi, thao tác sai?
3. So với flow hiện tại, chỗ nào có **friction**, tức là không hợp lý hoặc user không biết nên làm gì tiếp?

> Friction thường nằm ở những chỗ hệ thống im lặng: không báo lỗi, không gợi ý bước tiếp theo, không xác nhận đã xong.

## Ra một product decision

PO không chỉ thu thập thông tin. PO phải **ra quyết định**. Một product decision có thể là về:

- **Priority:** làm cái gì trước.
- **Timing:** làm khi nào.
- **Scope:** làm đến đâu.
- **Target users:** cho ai.
- **Business rule:** theo quy tắc nào.
- **Giữ hay bỏ** một phần requirement.

Khi cân nhắc, hãy đặt hai nhóm yếu tố lên bàn cân:

| Lợi ích | Chi phí và rủi ro |
| --- | --- |
| **User impact:** ảnh hưởng tới bao nhiêu user, ở mức nào | **Effort:** công sức cần bỏ ra |
| **Business value:** giá trị mang lại cho business | **Dependency:** phụ thuộc vào ai, vào gì |
| **Urgency:** mức độ gấp | **Constraint** và **competing priorities:** giới hạn và những việc khác đang tranh nguồn lực |

![Chiếc cân hai đĩa thăng bằng. Đĩa Lợi ích có User impact, Business value và Urgency. Đĩa Chi phí và rủi ro có Effort, Dependency, Constraint và competing priorities. Bên dưới là ba kết luận: giữ nguyên, thay đổi, chưa commit, kèm câu hỏi thông tin nào sẽ khiến mình đổi kết luận.](images/tuan-1/tuan-1-business-value-gia-tri-mang-lai.png)

Kết luận không nhất thiết là "làm" hay "không làm". Nó có thể là **giữ nguyên**, **thay đổi**, hoặc **chưa commit**. Điều quan trọng là biết rõ **thông tin nào sẽ khiến mình đổi kết luận**, để khi thông tin đó xuất hiện, bạn quyết định lại nhanh và có cơ sở.

## Output và outcome

Đây là hai khái niệm rất dễ nhầm:

| | Output | Outcome |
| --- | --- | --- |
| **Là gì** | Thứ team làm ra | Thay đổi về hành vi hoặc kết quả của user và business nhờ output đó |
| **Ví dụ** | Feature, màn hình, API | Tăng engagement, giảm drop-off |
| **Câu hỏi** | Đã làm xong chưa? | Có tạo ra khác biệt không? |

Ship xong một feature mới chỉ là có output. Để biết outcome có thật sự xảy ra hay không, hãy chọn trước **tín hiệu (signal)** sẽ theo dõi. Nếu chưa đủ evidence để kết luận, hãy xác định rõ còn **thiếu thông tin gì**.

> Thành công không phải là "đã ship", mà là "đã tạo ra thay đổi".

## Accountability của PO

PO **sở hữu quyết định và kết quả**:

- **Value** của sản phẩm.
- **Thứ tự** trong backlog.
- **Product Goal**.
- **Outcome** cuối cùng.

PO không nhất thiết phải tự làm mọi việc thực thi. Nhiều việc có thể được ủy quyền, và Developers tự quản lý phần "how" cũng như việc ước lượng (sizing). Nhưng dù ai làm, **accountability vẫn thuộc về PO**.

> Có thể ủy quyền công việc, nhưng không thể ủy quyền trách nhiệm.

## Tóm tắt: 7 câu hỏi trước mỗi request

1. **Context:** Request này đến từ đâu, ai cần, để thay đổi điều gì?
2. **Evidence:** Điều gì là fact, điều gì là assumption cần kiểm chứng?
3. **Problem:** Vấn đề thật phía sau giải pháp được đề xuất là gì?
4. **User flow:** User kỳ vọng điều gì ở từng bước, và friction nằm ở đâu?
5. **Decision:** Lợi ích có xứng với chi phí và rủi ro không? Thông tin nào sẽ làm mình đổi ý?
6. **Outcome:** Signal nào cho biết việc này thật sự tạo ra khác biệt?
7. **Ownership:** Mình sẵn sàng chịu trách nhiệm cho quyết định này chưa?
