---
title: "Tuần 5b: UX Review thực hành – Search messages & AI"
category: Tuần 5
description: Áp dụng feature brief và checklist review vào tính năng Search messages của OXU Chat, rồi dùng AI làm prototype mà không rơi vào bẫy "nhìn xong rồi thì chắc là đúng".
updatedAt: 2026-12-25
tags: [Product Owner, UX review, Feature brief, AI prototype]
status: published
order: 17
series: "Tuần 5: Wireframes, Prototypes & UX Review"
---

## Buổi này học gì?

Đây là phần thứ hai của Tuần 5. Bài trước, [Tuần 5a: Wireframes & Prototypes – Brief, fidelity và review](tuan-5a-wireframes-prototypes-brief-review.md), giới thiệu fidelity ladder, 5 state, phân vai PO và designer, cùng ba template: **feature brief (A)**, **checklist review (B)** và **cách viết một góp ý (C)**.

Bài này áp dụng ba template đó vào một ví dụ đầy đủ: tính năng **Search messages trên OXU Chat bản web**, đi qua 4 bước:

1. Viết một brief tốt.
2. Xem design đang được review.
3. Review theo checklist và gắn nhãn.
4. Biến góp ý thành hướng sửa.

Sau đó là cách dùng AI để làm prototype, và tài liệu tự học.

## Ví dụ: brief cho Search messages

**Bước 1. Một brief tốt**

| Mục | Nội dung |
| --- | --- |
| Problem | User dùng bản web muốn tìm lại một quyết định, link hay file cũ thì phải cuộn qua hội thoại dài hoặc nhờ đồng nghiệp gửi lại. Hiện chưa có cách search từ trang chủ Chat. |
| User & job | Khi nhớ là có người đã nhắn điều gì đó nhưng không nhớ ở đâu, tôi muốn tìm được tin nhắn đó ngay từ màn hình đầu tiên, để xử lý tiếp mà không phải cuộn hay hỏi lại. |
| Success signal (HEART: task success) | Tỷ lệ lượt search có mở ít nhất một kết quả: [__]% vào [ngày]. Guardrail: số lượt search kết thúc mà không mở kết quả nào. |
| Out of scope | App mobile và desktop, nội dung bên trong file, eDiscovery cho admin, AI search, lưu search |
| Constraints | Do có E2EE nên server không được lưu index dạng plain text. Kết quả phải tuân theo retention và legal hold. Chỉ trả về kết quả trong những hội thoại user đang có quyền mở. |
| In scope | Search từ trang chủ Chat, kết quả từ tất cả hội thoại của user, bấm vào kết quả thì mở đúng hội thoại, các state không có kết quả, đang tải và lỗi. |
| Known unknowns | Với E2EE thì search được bao xa về quá khứ? Filter nào bắt buộc phải có: theo người, theo ngày hay theo hội thoại? Có nên cho user biết là có tin nhắn đang bị legal hold không? |

**Vì sao brief này tốt:**

- Phần problem nói rõ ai gặp vấn đề và đang thiếu gì mà không hề nhắc tới ô search.
- Job story cho designer một tiêu chí để đánh giá mọi phương án.
- Chỉ có một chỉ số HEART kèm guardrail. Con số để trống trong ngoặc là cố ý: PO tự điền baseline thật, không đoán.
- Phần ràng buộc ghi đúng những giới hạn khó của OXU, phần out of scope giúp scope không bị phình ra, còn các câu hỏi mở đều là câu hỏi thật.
- Brief không có widget, layout hay câu kiểu "đặt ở thanh trên cùng".

> Cách kiểm tra nhanh: nếu designer chọn một giao diện hoàn toàn khác thì từng dòng trong brief vẫn phải đúng.

## Ví dụ: review design Search messages

**Bước 2. Design đang được review**

PO và designer xem panel search đã làm trên bản web trong 30 phút, thử với từ khóa "mã hóa" và so với brief ở trên. Những điểm làm tốt:

![Wireframe panel tìm kiếm tin nhắn: ô search ở đầu, bên dưới là các nhóm kết quả có tên hội thoại, người gửi, đoạn trích và ngày. Sáu điểm đánh số từ 1 đến 6 chỉ vào các chỗ bị góp ý: nhãn @me, nhóm Contacts, dòng thông báo E2EE, kết quả cùng hội thoại, tiêu đề viết hoa, ngày màu xám nhạt.](images/tuan-5b/tuan-5b-po-va-designer-xem-panel-search.png)

- Ô search nằm ngay đầu danh sách, chỗ user vào đầu tiên.
- Từ khớp được in đậm nên dễ đọc mà không chỉ dựa vào màu.
- Gõ "mã hóa" vẫn ra "mã hoá".
- Mỗi kết quả có tên hội thoại, người gửi, đoạn trích và ngày.
- Bấm ✕ là xóa search.

**Bước 3. Review theo checklist**

| Mục | Góp ý | Nhãn |
| --- | --- | --- |
| Problem-fit | Tìm được tin nhắn từ trang chủ, từ khớp in đậm và không phân biệt cách bỏ dấu | ĐẠT |
| Flow | (4) Nhiều kết quả liền nhau từ cùng một hội thoại đẩy các hội thoại khác xuống dưới | SHOULD-FIX |
| States | Chỉ mới có màn hình có kết quả, chưa có không kết quả, đang tải và lỗi | MUST-FIX |
| Heuristics | (2) Mục "Contacts" lại hiện group, và không thấy vì sao group đó khớp | SHOULD-FIX |
| Content | (1) "@me" không cho biết đó là những tin nhắn có nhắc tới mình | SHOULD-FIX |
| Accessibility | (6) Ngày tháng màu xám nhạt có thể dưới mức tương phản 4.5:1, cần đo lại | SHOULD-FIX |
| Constraints | (3) E2EE: kết quả hiện "Message not available on this device" mà không giải thích gì | MUST-FIX |
| Consistency | (5) Tiêu đề các nhóm viết hoa toàn bộ, trong khi SilverTiger dùng kiểu chỉ viết hoa chữ đầu | SHOULD-FIX |
| Khác | "Mình sẽ hiện preview ở khung bên phải đang trống" | OPINION, ĐỂ SAU |

**Kết luận:** 2 must-fix chặn release, 5 should-fix đưa vào backlog, 1 opinion ghi lại để sau.

- **Ba thói quen nên học từ bảng này:** nói rõ phần đã đạt chứ không chỉ liệt kê lỗi; góp ý nào cũng chỉ rõ vị trí; ý kiến cá nhân được ghi lại nhưng để sang một bên để không chặn tiến độ.
- **Vì sao E2EE là must-fix còn "Contacts" chỉ là should-fix?** Brief đã ghi E2EE là ràng buộc và để câu "search được bao xa về quá khứ" là câu hỏi mở. Nếu user không biết search có bỏ sót tin nhắn hay không thì đó là vấn đề niềm tin. Còn một nhãn gây nhầm chỉ làm việc sử dụng kém thuận tiện hơn.
- **States là must-fix** vì không thể duyệt thứ mình chưa được xem. Hãy yêu cầu đưa các state còn thiếu, đừng mặc định là đã có.
- **Dòng về ngày tháng ghi "cần đo lại"** vì review chỉ phát hiện nguy cơ, còn kết luận thì phải dùng công cụ đo độ tương phản.

**Bước 4. Từ góp ý tới hướng sửa**

| Góp ý | Vì sao quan trọng | Hướng sửa |
| --- | --- | --- |
| (3) Constraints, must-fix: có kết quả không đọc được và không có giải thích | User không biết search có bỏ sót tin nhắn hay không | Cho user biết search đang tìm trong phạm vi nào trên thiết bị này |
| States, must-fix: thiếu không kết quả, đang tải và lỗi | Ba state này nằm trong scope của brief, chưa thấy thì không duyệt được | Thiết kế cả ba, state nào cũng có bước tiếp theo cho user |
| (2) Heuristics, should-fix: "Contacts" chứa group và không nói vì sao khớp | Người đang tìm một người cụ thể lại nhận được group | Đặt tên đúng với nội dung bên trong và hiện phần đã khớp |

**Bản nháp PO đưa cho designer tham khảo:**

1. Đổi "@me" thành "Mentions".
2. Đổi "Contacts" thành "Chats", mỗi kết quả ghi thêm "Matched in: [tên thành viên hoặc tiêu đề]"; phần trong ngoặc để design và dev quyết định search theo trường nào.
3. Thêm thông báo "Searches messages on this device. Older encrypted ones may be missing.".
4. Gom kết quả cùng hội thoại lại, có nút "Show all 7".
5. Tiêu đề nhóm chỉ viết hoa chữ đầu.
6. Ngày tháng dùng màu xám đậm hơn (#444746) để đủ độ tương phản.

Ngoài ra thiết kế thêm ba state No results, Loading, Error.

Đây chỉ là bản nháp để bắt đầu trao đổi, không phải spec. Designer có thể giải từng điểm theo cách khác, miễn là đạt được kết quả mà góp ý đặt ra. Một góp ý viết kém sẽ trông như "cái E2EE hơi lạ" (quá mơ hồ) hoặc "thêm tooltip" (chỉ định luôn cách làm).

## Dùng AI để làm prototype

| Khía cạnh | Trước khi có AI | Khi có AI |
| --- | --- | --- |
| **Quy trình** | Lần lượt: viết brief, chờ, wireframe, review, prototype, review, test | Gọn hơn: PO viết brief và làm 2 đến 3 bản nháp, review chung, designer hoàn thiện, rồi test |
| **Ai làm prototype đầu tiên** | Designer | Thường là PO, để tự làm rõ ý tưởng |
| **PO dành thời gian cho** | Viết brief, chờ, review | Viết brief, tạo phương án, review kỹ hơn nhiều |
| **Designer dành thời gian cho** | Vẽ màn hình | Chi tiết tương tác, edge case, accessibility, sự nhất quán của cả hệ thống |
| **Rủi ro chính** | Chậm, phải xếp hàng chờ | Nhanh, nhìn có vẻ ổn nhưng sai ở những chỗ khó thấy |

Khi có AI, phần việc khó nhất nằm ở hai đầu: **xác định đúng vấn đề và đánh giá kết quả**. Các tool như v0, Lovable, Figma Make hay Claude artifacts có thể biến một brief thành prototype bấm được chỉ trong một buổi chiều. Tool thay đổi rất nhanh, vì vậy đừng xây quy trình phụ thuộc vào một tool cụ thể.

**Bẫy hay gặp: "Nhìn xong rồi thì chắc là đúng."** Prototype do AI tạo thường trông trơn tru và đầy đủ nhưng khá chung chung, và hay lặp lại đúng những gì PO đã nghĩ sẵn.

> Coi thứ AI tạo ra là điểm bắt đầu để đặt câu hỏi, chưa phải câu trả lời. Prototype dù đẹp đến đâu cũng vẫn phải qua review và test với user.

Trước đây nguyên tắc là "PO đừng vẽ UI cuối". Giờ PO có thể làm thoải mái, miễn là để designer quyết định giải pháp và luôn giữ bước review cùng test.

## Tài liệu tự học và tool cần biết

| Tài liệu | Học để làm gì |
| --- | --- |
| Figma Learn (miễn phí) | Làm wireframe và prototype bấm được cho nhanh |
| Google UX Design: "Build Wireframes and Low-Fidelity Prototypes" | Luyện tập có bài bản. Chỉ cần học khóa này, có thể học miễn phí trên Coursera ở chế độ audit |
| NN/g: 10 Usability Heuristics | Dùng làm checklist khi review |
| Don't Make Me Think (Krug) | Sách ngắn, dễ đọc về usability |
| Google People + AI Guidebook, Microsoft Guidelines for Human-AI Interaction | Cách thiết kế để user tin AI, hiểu AI và xử lý khi AI sai. Quan trọng nhất với ai làm tính năng AI |
| Đọc thêm: NN/g về user flow, Rocket Surgery Made Easy | Vẽ flow trước, sau đó test với 3 đến 5 user |

**Mức cần đạt với từng tool:**

- **FigJam hoặc Miro, Balsamiq hoặc Excalidraw:** tự tạo được.
- **Figma:** đọc và comment được.
- **Maze hoặc UserTesting:** đọc kết quả và tự chạy được một bài test.

Nếu thấy mình đang làm một màn Figma hoàn chỉnh để bàn giao thì nên dừng, vì đó là việc của designer. Trước khi đăng ký khóa học, kiểm tra lại tên khóa, tình trạng và giá vì có thể đã thay đổi.

## Tóm tắt

- Brief tốt nói về vấn đề, không nhắc tới widget hay layout. Nếu designer chọn một giao diện hoàn toàn khác thì từng dòng trong brief vẫn phải đúng.
- Review theo checklist: nói rõ phần đã đạt, góp ý nào cũng chỉ rõ vị trí, ý kiến cá nhân ghi lại nhưng không chặn tiến độ.
- Must-fix là những gì đụng tới ràng buộc, niềm tin hoặc thứ chưa được xem (như state còn thiếu); should-fix là những gì làm việc sử dụng kém thuận tiện hơn.
- Hướng sửa mô tả kết quả cần đạt; bản nháp của PO chỉ là điểm bắt đầu để trao đổi, không phải spec.
- Prototype làm bằng AI vẫn phải qua review và test với user như mọi prototype khác.
