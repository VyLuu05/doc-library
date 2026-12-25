---
title: "Tuần 5a: Wireframes & Prototypes – Brief, fidelity và review"
category: Tuần 5
description: PO không cần giỏi design. Fidelity ladder, 5 state của mỗi màn hình, phân vai PO và designer, template feature brief và checklist review.
updatedAt: 2026-12-25
tags: [Product Owner, Wireframe, Prototype, UX review, Feature brief]
status: published
order: 16
series: "Tuần 5: Wireframes, Prototypes & UX Review"
---

## Buổi này học gì?

**Ý chính:** PO không cần giỏi design. Việc của PO là **viết brief rõ, review đúng trọng tâm và phát hiện rủi ro sớm**, lúc sửa còn tốn ít công.

Tuần 5 gồm hai bài. Bài này là phần lý thuyết và template. Bài sau, [Tuần 5b: UX Review thực hành – Search messages & AI](tuan-5b-ux-review-thuc-hanh-search-messages-ai.md), áp dụng các template này vào một ví dụ đầy đủ và bàn về dùng AI để làm prototype.

Tuần 5 thuộc nửa sau của Double Diamond (Develop và Deliver), biến PRD v2 thành thứ nhìn thấy và test được. Bài này nối với các tuần trước ở nhiều chỗ:

- 5 state của mỗi màn hình liên quan trực tiếp tới kiểu AC "UI states" ở [Tuần 2b](tuan-2b-from-why-to-what-prd-stories-ac.md), và điều kiện "design đã được review" trong Definition of Ready ở [Tuần 3](tuan-3-prioritization-backlog-management.md).
- Con số để trống [__]% trong success signal đúng với tinh thần evidence ladder ở [Tuần 2a](tuan-2a-start-with-why-problem-statement.md): chưa có baseline thì không tự đặt target.
- Job story ở Tuần 2a chính là dòng "User & job" trong brief.

## Vì sao PO cần học phần này

| Phát hiện sai ở | Mất bao lâu để sửa | Sửa bằng cách |
| --- | --- | --- |
| Wireframe | Vài phút | Xóa đi vẽ lại, trao đổi nhanh |
| Prototype | Khoảng 1 giờ | Nối lại vài màn hình |
| Production | Vài ngày | Sửa code, test lại toàn bộ phần liên quan |

Lý do chính là **chi phí**. PO chịu trách nhiệm về vấn đề cần giải và về việc thế nào là một giải pháp đáng làm. Brief, wireframe, prototype và review là bốn công cụ giúp kiểm tra hướng đi khi việc sửa còn rẻ.

Với OXU, nhiều khách hàng thuộc ngành có quy định chặt hoặc khu vực công. Phát hiện thiếu một state ngay ở wireframe là đã tránh được một rủi ro thật. Thay đổi càng muộn thì càng phải làm lại nhiều bằng chứng compliance.

## Mỗi background cần thay đổi điều gì

| Background | Điểm mạnh sẵn có | Dễ mắc | Tuần này cần tập |
| --- | --- | --- | --- |
| **Developer** (backend, front-end, AI) | Quen nghĩ theo component và state machine, đọc prototype như đọc đặc tả tương tác | Nhảy ngay vào cách làm, chỉ vẽ trường hợp suôn sẻ | Tập trung vào vấn đề, để team quyết cách làm. AI engineer nhớ vẽ cả trường hợp AI trả lời sai, độ tin cậy thấp hoặc không có kết quả |
| **UX** (designer, researcher) | Đã dùng thạo tool và có tay nghề | Tự tay làm luôn sản phẩm, chỉnh từng pixel cho bản bàn giao | Chuyển sang viết brief và review. Trong Figma chủ yếu comment, xem và đặt câu hỏi |
| **QC** | Quen nghĩ theo AC, edge case và state, giống một bảng test case | Review theo kiểu tìm bug thay vì xem design có giải đúng vấn đề không | Chốt các state empty, error, phân quyền ngay trên wireframe, không đợi tới lúc test mới phát hiện |

Mỗi người nên thử làm phần mình thấy ít quen nhất.

## Fidelity ladder: câu hỏi nào hỏi ở mức nào

Nhiều buổi review bị lạc đề vì đem câu hỏi đặt sai mức độ chi tiết. Ví dụ dùng xuyên suốt là tính năng **"Search messages"** của OXU Chat.

| Mức | Thấy được | Chưa thấy | Ví dụ Search messages | Cách làm phù hợp |
| --- | --- | --- | --- | --- |
| **1. Sketch** | Ý tưởng ban đầu | Gần như mọi thứ khác | Vẽ tay ô search và danh sách kết quả, ghi chú bên cạnh "có filter không? theo ngày?". Dùng để bàn rồi bỏ | Crazy-8s, "How might we" |
| **2. Wireframe** | Bố cục, nội dung, các state | Màu sắc, style | Toàn khung xám nhưng ghi rõ từng state: empty, loading, error. AC thường được rút ra từ đây | Liệt kê state, vẽ flow |
| **3. Mockup** | Giao diện thật | Hành vi theo thời gian | Cùng màn hình đó nhưng có style OXU, tên channel thật, từ khóa được highlight. Lúc này mới đánh giá được độ tương phản và sự nhất quán | Rà theo heuristics, kiểm tra nhanh accessibility |
| **4. Prototype** | Luồng thao tác: chọn kết quả rồi mở thread | Dữ liệu thật, hiệu năng | Hai màn hình nối với nhau để user thật bấm thử, dữ liệu vẫn là giả | Test với 3 đến 5 user, đo task success |

## Bốn công cụ và cách dùng

| Công cụ | Dùng lúc nào | Dùng để | Không dùng để |
| --- | --- | --- | --- |
| **Feature brief** | Trước khi phác thảo | Nêu vấn đề, user, job, ràng buộc, cách đo thành công và những gì không làm | Liệt kê màn hình, hoặc ghi "làm giống đối thủ X" |
| **Wireframe** | Define, Develop | Bàn về scope, flow và độ đầy đủ với chi phí thấp nhất. Một tính năng tưởng đơn giản thường lộ ra nhiều việc ở bước này | Chốt UI cuối hay spec từng pixel |
| **Prototype** | Develop, Deliver | Test usability với chi phí thấp và giúp cả team hiểu giống nhau, vì bấm thử được trước khi code | Thay cho bản build, dữ liệu thật hay hiệu năng thật |
| **UI/UX review** | Ở mọi mức | Góp ý có cấu trúc, dựa trên vấn đề, heuristics và ràng buộc | Chấm theo sở thích cá nhân, làm QA, hay duyệt cho có |

> Brief mơ hồ thì design khó mà tốt. Brief rõ giúp designer tự tin giải đúng vấn đề, còn brief mơ hồ gần như chắc chắn phải làm lại.

Review diễn ra ở mọi mức, nhẹ nhàng lúc sketch và kỹ hơn ở mockup, prototype. Trong buổi review, PO là người giữ cho design bám đúng vấn đề ban đầu.

## Mỗi màn hình có ít nhất 5 state

| State | Cần trả lời |
| --- | --- |
| **Empty** | Chưa có dữ liệu thì giải thích vì sao và gợi ý một bước tiếp theo |
| **Loading** | User thấy gì trong lúc chờ |
| **Error** | Chuyện gì xảy ra và user làm gì để khắc phục |
| **Partial** | Chỉ có một phần dữ liệu, còn thiếu, hoặc user bị giới hạn quyền |
| **Ideal** | Trường hợp mọi thứ suôn sẻ. Đây chỉ là một trong năm |

Với tính năng dùng AI, cần thêm 3 state: **AI trả lời sai, độ tin cậy thấp và không có kết quả**. Ba state này cũng cần được thiết kế kỹ như trường hợp bình thường.

> Mỗi state vẽ ra lúc này sẽ thành một acceptance criterion. Nếu bỏ qua, nó sẽ quay lại dưới dạng bug khi test.

![Năm wireframe xám đặt cạnh nhau của cùng một màn hình tìm kiếm, ghi nhãn Empty, Loading, Error, Partial và Ideal. Mỗi khung có một dòng chú thích nêu câu hỏi state đó phải trả lời.](images/tuan-5a/tuan-5a-moi-state-ve-ra-luc-nay.png)

Với dev, đây chính là bảng test case nhưng được làm trước khi viết code.

## Phân vai giữa PO và designer

| Việc cần quyết | PO | Designer |
| --- | --- | --- |
| Vấn đề và user | Quyết định | Cung cấp thông tin |
| Job-to-be-done và chỉ số thành công | Quyết định | Cung cấp thông tin |
| Ưu tiên và đánh đổi về scope | Quyết định | Tư vấn |
| Ràng buộc về quy định, kỹ thuật, thương hiệu | Quyết định | Làm trong giới hạn đó |
| Flow và các state cần có | Cùng quyết | Cùng quyết |
| Cách tương tác và giao diện | Review | Quyết định |
| Pattern, component, kỹ thuật design | Review | Quyết định |
| Cách test usability | Đề nghị | Quyết định |
| Chấp nhận kết quả cuối | Quyết định | Hỗ trợ |

Lỗi hay gặp nhất của PO mới có nền design là **tự làm luôn phần việc của designer**. Kỹ năng design nên dùng để viết brief và review, không phải để làm ra giao diện cuối. Nếu thấy mình đang vẽ UI hoàn chỉnh thì nên dừng lại. Điều này đúng với tất cả mọi người, nhất là bây giờ AI tạo màn hình rất dễ.

## Các framework nên biết

Chỉ cần hiểu đủ để dùng khi viết brief và review, chưa cần thành thạo.

| Nhóm | Framework | Dùng thế nào |
| --- | --- | --- |
| **Tìm và định nghĩa vấn đề** | Jobs-to-be-Done, Double Diamond, Story mapping | Viết feature thành job story "When…, I want to…, so I can…". Chọn mức fidelity và công cụ hợp với từng giai đoạn. Trải flow ra và xác định phần tối thiểu phải có (walking skeleton) |
| **Tương tác và usability** | 10 heuristics của Nielsen, Krug và Norman, 5 state | 10 heuristics là khung chính khi review. Krug và Norman nói về việc giao diện tự giải thích được, có dấu hiệu rõ ràng và có phản hồi khi thao tác. 5 state dùng làm AC. Bài tập: chấm một màn hình OXU theo đủ 10 heuristics |
| **Đo kết quả và accessibility** | HEART, WCAG 2.2 AA, Must / Should / Opinion | Chọn một chỉ số HEART cho brief, thường là task success; chỉ số này sẽ dùng tiếp ở Tuần 7. WCAG gồm độ tương phản, bàn phím, focus, label, và thường là yêu cầu khi đấu thầu với khu vực công. Must / Should / Opinion dùng để phân loại góp ý |

*HEART gồm: Happiness, Engagement, Adoption, Retention, Task success.*

## Cách PO và designer phối hợp

PO có thể tự làm prototype, nhưng **người quyết định giải pháp vẫn là designer**.

1. **PO viết brief** gồm vấn đề, user, job và ràng buộc. Brief mơ hồ thì sản phẩm sẽ bị làm sai, và sai rất nhanh.
2. **PO làm 2 đến 3 bản nháp (straw-man)**, là các prototype thô để thử brief và tìm ra state còn thiếu.
3. **Review cùng designer.** Đây là buổi trao đổi, không phải bàn giao. Designer quyết định hướng đi.
4. **Designer hoàn thiện** về cấu trúc, đủ các state, accessibility và khớp với design system.
5. **Review lại và test với 3 đến 5 user.** Chỉ user thật mới cho biết flow có hợp lý hay không.

Bản nháp của PO giúp thay cho cả một trang mô tả dài, nhưng nó là đầu vào cho designer chứ chưa phải sản phẩm cuối. Với các flow liên quan đến bảo mật và niềm tin của OXU như xác minh thiết bị E2EE, quản lý khóa, retention, legal hold hay compliance, bước 3 đến 5 cần làm kỹ hơn bình thường.

## Template A: Feature brief một trang

| Mục | Nội dung |
| --- | --- |
| **Problem** | Cái gì đang hỏng hoặc còn thiếu, và ảnh hưởng tới ai |
| **User & job** | "When [situation], the user wants to [motivation], so they can [outcome]" |
| **Success signal** | Một kết quả đo được, chọn từ HEART |
| **Constraints** | Quy định (bằng chứng ISO 27001, retention, legal hold), kỹ thuật, thương hiệu |
| **In scope** | Những flow mà brief này bao gồm |
| **Out of scope** | Những gì không làm, ghi rõ ra |
| **Known unknowns** | Câu hỏi còn mở để designer tìm câu trả lời |

- **Mẹo:** dòng nào đang mô tả màn hình hay widget thì xóa đi, phần đó để designer quyết.
- Với tính năng AI, ghi thêm thế nào là "đủ tốt" với user và khi AI trả sai thì xử lý ra sao.
- Brief với designer giống như một ticket tốt với dev: mô tả vấn đề chứ không giao việc chi tiết. Phần lớn nội dung đã có trong PRD v2, brief chỉ là bản rút gọn một trang dành cho design. Nếu đang mô tả giải pháp thì là đang viết nhầm tài liệu.

## Template B và C: Review theo checklist

Review dựa trên checklist thay vì cảm nhận cá nhân.

**Template B: checklist review**

| Mục kiểm tra | Câu hỏi |
| --- | --- |
| Problem-fit | Design có giải đúng job trong brief không, hay scope đã bị lệch? |
| Flow | User dùng lần đầu có tự đi hết luồng chính được không? |
| States | Empty, loading, error, partial đã có thiết kế chưa? |
| Heuristics | Trạng thái hệ thống có hiển thị rõ không, có gần với cách người dùng hiểu không, có chặn lỗi trước không, user có phải nhớ nhiều không? |
| Content | Câu chữ có dễ hiểu, ngắn gọn và nhất quán không? |
| Accessibility | Độ tương phản, focus, thao tác bằng bàn phím, label, kích thước vùng bấm |
| Constraints | Có đúng các giới hạn về quy định, kỹ thuật, thương hiệu không? |
| Consistency | Có dùng lại pattern sẵn có thay vì tự nghĩ ra cái mới không? |

**Mỗi góp ý gắn một nhãn:**

- **MUST-FIX:** chặn release.
- **SHOULD-FIX:** đưa vào backlog.
- **OPINION:** ý kiến cá nhân, ghi lại nhưng không chặn gì.

**Template C: mỗi góp ý viết đủ 4 ý**

- **Finding:** vấn đề cụ thể và nằm ở đâu. Ví dụ: "Ở màn retention, error state không có cách để thử lại."
- **Why it matters:** ảnh hưởng thế nào tới job của user hoặc liên quan đến ràng buộc nào.
- **Severity:** must-fix, should-fix hay opinion.
- **Direction:** kết quả cần đạt, không chỉ định cách vẽ.

Review không phải để nói "mình không thích màu xanh này", cũng không phải để test bản build hay duyệt cho xong. Đây là mẫu sẽ dùng trong buổi UX review thứ Năm.

## Tóm tắt

1. Brief mơ hồ thì design khó mà tốt. Brief nói về vấn đề, không nói về màn hình.
2. Câu hỏi nào trả lời được ở mức fidelity thấp thì trả lời ở đó.
3. Mỗi màn hình có ít nhất 5 state, và mỗi state là một AC.
4. PO quyết định vấn đề, designer quyết định giải pháp. Bản nháp của PO chỉ là đầu vào.
5. Review theo checklist và gắn nhãn Must-fix, Should-fix, Opinion. Chỉ Must-fix mới chặn release.

Bài tiếp theo: [Tuần 5b: UX Review thực hành – Search messages & AI](tuan-5b-ux-review-thuc-hanh-search-messages-ai.md).
