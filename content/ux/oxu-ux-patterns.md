---
title: "OXU Design System: UX Patterns"
category: OXU Design System
description: Cách giải quyết thống nhất cho các vấn đề B2B lặp lại trong OXU, gồm điều hướng, tìm kiếm, bảng, form, trạng thái, thông báo, hành động phá huỷ, phân quyền, settings, onboarding, Copilot và định dạng.
updatedAt: 2026-12-22
tags: [Design system, OXU, UX pattern]
status: published
order: 5
readTime: 11
series: OXU Design System
---

## Pattern là gì?

**UX pattern** là một cách giải quyết đã được kiểm chứng, dùng lặp lại cho một vấn đề phổ biến trong hệ sinh thái OXU. Ví dụ: tìm một bản ghi, xác nhận một hành động rủi ro, hay báo cho người dùng biết có lỗi.

Pattern nằm giữa component và flow:

| Cấp độ | Là gì | Ví dụ |
| --- | --- | --- |
| **Component** | Một khối giao diện đơn lẻ, có trạng thái riêng | Button, input, table, toast |
| **Pattern** | Nhiều component kết hợp lại, kèm quy tắc chúng hoạt động cùng nhau | Tìm kiếm và lọc, bulk action, xác nhận xoá |
| **Flow** | Hành trình từng bước, dùng nhiều pattern để đạt một mục tiêu | Mời người dùng, cài đặt single sign-on, tạo KMS key |

Quy tắc chung: **cùng một vấn đề thì dùng cùng một pattern** ở mọi app OXU, từ Workspace đến Drive, Chat hay KMS. Nhờ vậy admin và người dùng chỉ cần học một lần là dùng được ở mọi nơi.

Câu chữ thì theo UX Writing Guideline, còn quy tắc thị giác thì theo UI Foundation Guideline.

## 1. Điều hướng và chuyển giữa các app OXU

**Khi nào dùng:** mọi màn hình sau khi đăng nhập, ở mọi app OXU.

- **Header:** luôn hiển thị. Chứa tên app hiện tại, ô tìm kiếm toàn cục, app switcher, thông báo, trợ giúp và menu tài khoản. Header trông và hoạt động giống nhau ở mọi app.
- **App rail:** dải hẹp ở mép trái, dùng để chuyển giữa các app OXU mà người dùng có quyền truy cập. Chỉ hiện những app người dùng mở được. Giữ thứ tự cố định để người dùng quen tay.
- **Sidebar:** điều hướng chính bên trong một app. Tối đa **hai cấp** (section và page). Nếu cần cấp thứ ba, dùng tabs bên trong trang.
- **Breadcrumbs:** hiện khi trang nằm sâu từ hai cấp trở lên, ví dụ Workspace > Users > Jane Smith. Mục cuối là trang hiện tại và không phải link.
- Đánh dấu vị trí hiện tại trên rail và sidebar. Khi chuyển app, mở trang người dùng xem gần nhất trong app đó nếu biết, nếu không thì mở trang chủ của app.

**Component:** header, app rail, sidebar, breadcrumbs, tabs, avatar menu.

## 2. Tìm kiếm và lọc

**Khi nào dùng:** mọi danh sách hoặc bảng có thể dài hơn một màn hình, và ô tìm kiếm toàn cục trên header.

- Đặt ô tìm kiếm phía trên danh sách, căn trái. Placeholder nói rõ tìm được gì, ví dụ "Search by name or email".
- Với danh sách nhỏ tải sẵn: cập nhật kết quả khi người dùng gõ (sau một khoảng dừng ngắn). Với dữ liệu lớn: tìm khi nhấn Enter và hiện trạng thái loading.
- Hiện các bộ lọc đang bật thành **chip có thể xoá** cạnh ô tìm kiếm, kèm link "Clear all".
- **Giữ nguyên từ khoá và bộ lọc** khi người dùng mở một bản ghi rồi quay lại.
- Khi không có kết quả, hiện trạng thái no-results nhắc lại từ khoá và gợi ý xoá bộ lọc.

**Component:** search input, filter dropdown, chips, empty state.

## 3. Bảng dữ liệu, row action và bulk action

**Khi nào dùng:** danh sách người dùng, thiết bị, file, key, log và các bản ghi khác mà người dùng cần so sánh, sắp xếp hoặc thao tác.

- **Cột đầu tiên** xác định bản ghi (tên, tiêu đề hoặc ID) và là link tới trang chi tiết.
- Cho phép sắp xếp ở những cột mà thứ tự có ý nghĩa. Hiện chiều sắp xếp hiện tại trên tiêu đề cột.
- **Row action:** hiện trực tiếp một hoặc hai hành động hay dùng, phần còn lại cho vào menu "More" ở cuối dòng. Hành động phá huỷ luôn nằm **cuối menu**.
- **Bulk action:** khi chọn một hoặc nhiều dòng, hiện một thanh phía trên bảng với số lượng đã chọn ("3 selected") và các hành động áp dụng cho tất cả. Khi người dùng chọn hết các dòng trong trang, gợi ý "Select all 250".
- Bảng admin dùng phân trang kèm bộ chọn số dòng mỗi trang, và hiện tổng số bản ghi.

**Component:** table, checkbox, dropdown menu, pagination, action bar.

## 4. Form và validation

**Khi nào dùng:** tạo mới hoặc chỉnh sửa bất cứ thứ gì, từ hồ sơ người dùng đến chính sách bảo mật.

- Dùng **một cột**. Gom các trường liên quan dưới tiêu đề ngắn.
- **Bắt buộc và tuỳ chọn:** phần lớn trường nên là bắt buộc. Chỉ đánh dấu những trường tuỳ chọn bằng "(optional)" sau nhãn, thay vì đánh dấu mọi trường bắt buộc.
- **Validation tại chỗ:** kiểm tra một trường khi người dùng **rời khỏi trường đó**, không kiểm tra trong lúc đang gõ. Hiện lỗi ngay dưới trường, nói rõ sai gì và sửa thế nào.
- Khi submit mà có lỗi: giữ nguyên dữ liệu đã nhập, cuộn tới lỗi đầu tiên và đưa focus vào đó.
- **Lưu:** form trong trang và trong dialog dùng nút Save và Cancel rõ ràng. Vô hiệu hoá Save cho đến khi có thay đổi. Cảnh báo trước khi rời trang mà chưa lưu. Riêng các toggle đơn giản trong settings có thể lưu ngay (xem phần Settings).

**Component:** input, select, checkbox, radio, toggle, button, inline message.

## 5. Trạng thái trống, loading và lỗi

| Trạng thái | Khi nào | Hiện gì |
| --- | --- | --- |
| **Lần đầu dùng (trống)** | Chưa có gì được tạo | Giải thích ngắn nơi này dùng để chứa gì và một hành động chính, ví dụ "Add your first device" |
| **Không có kết quả** | Tìm kiếm hoặc bộ lọc không trả về gì | Nhắc lại từ khoá, gợi ý xoá bộ lọc |
| **Loading** | Nội dung tải lâu hơn khoảng nửa giây | Skeleton theo hình dạng nội dung. Spinner chỉ dùng cho vùng nhỏ hoặc trong nút |
| **Lỗi** | Không tải được nội dung | Chuyện gì đã xảy ra, người dùng làm được gì, và nút Try again. Phần còn lại của trang vẫn dùng được |
| **Không có quyền** | Người dùng thiếu quyền | Xem phần Phân quyền |

**Component:** empty state, skeleton, spinner, inline message, button.

## 6. Thông báo phản hồi

Chọn loại thông báo **nhẹ nhất mà vẫn đủ việc**.

| Loại | Dùng khi | Hành vi | Ví dụ |
| --- | --- | --- | --- |
| **Inline message** | Phản hồi về một trường, một section hoặc một card cụ thể | Nằm cạnh nội dung cho đến khi vấn đề được sửa | "This email is already in use." |
| **Toast** | Xác nhận hành động người dùng vừa làm | Hiện ngắn rồi tự đóng, có thể kèm Undo | "User removed. Undo" |
| **Banner** | Tình trạng ảnh hưởng cả trang hoặc cả app | Nằm trên cùng cho đến khi được giải quyết hoặc tắt | "Your trial ends in 5 days." |
| **Modal** | Người dùng phải quyết định trước khi đi tiếp | Chặn trang, cần một lựa chọn rõ ràng | "Delete 12 files?" |

Hai điều không bao giờ làm:

- **Không dùng toast cho lỗi** mà người dùng phải xử lý, vì toast sẽ biến mất.
- **Không dùng modal** chỉ để báo thành công.

## 7. Hành động phá huỷ và xác nhận

**Khi nào dùng:** xoá, gỡ, thu hồi, vô hiệu hoá hoặc đặt lại bất cứ thứ gì.

Mức xác nhận tuỳ theo mức rủi ro:

| Rủi ro | Ví dụ | Pattern |
| --- | --- | --- |
| **Thấp** | Bỏ một bộ lọc, lưu trữ một note | Làm ngay, hiện toast có Undo |
| **Trung bình** | Xoá file, gỡ người dùng khỏi nhóm | Dialog xác nhận, nêu tên đối tượng và hậu quả |
| **Cao** | Xoá workspace, xoá KMS key, thu hồi mọi phiên đăng nhập | Dialog xác nhận có **type-to-confirm**: người dùng phải gõ tên đối tượng thì nút mới bật |

Cách viết dialog xác nhận:

- **Tiêu đề** là một câu hỏi nêu hành động và đối tượng: "Delete workspace Acme?"
- **Nội dung** nói rõ cái gì sẽ mất và có khôi phục được không.
- **Nút xác nhận** lặp lại động từ ("Delete workspace") và dùng style danger. Nút Cancel luôn có và không bao giờ là hành động phá huỷ.
- Hệ thống đảo ngược được thì **ưu tiên Undo**. Undo dễ chịu hơn một dialog thêm.

## 8. Phân quyền và vai trò

**Khi nào dùng:** mọi tính năng phụ thuộc vào vai trò hoặc gói dịch vụ của người dùng.

- **Ẩn** tính năng mà người dùng sẽ không bao giờ dùng được với vai trò của họ, ví dụ settings admin với người dùng thường.
- **Vô hiệu hoá** tính năng người dùng có thể dùng trong điều kiện khác, và giải thích lý do bằng tooltip, ví dụ "Only workspace owners can change billing."
- Khi người dùng mở một trang không có quyền: hiện trạng thái no-access, nêu quyền còn thiếu và cần hỏi ai.
- Có nút **Request access** ở những chỗ admin cấp quyền được, và báo cho người dùng khi yêu cầu đã được gửi.

**Component:** tooltip, disabled button, empty state, button.

> Nói đơn giản: không bao giờ dùng được thì ẩn; có thể dùng được thì vô hiệu hoá và nói lý do.

## 9. Trang settings

- Chia settings thành các section trong sidebar hoặc tabs (General, Security, Members, Billing).
- Mỗi setting có nhãn, một mô tả ngắn về tác dụng, và control của nó.
- **Toggle có hiệu lực ngay** thì lưu ngay và xác nhận bằng toast. **Nhóm trường liên quan** thì dùng nút Save cho cả section.
- Settings nguy hiểm đặt trong section **"Danger zone"** riêng ở cuối trang, và theo pattern hành động phá huỷ.
- Với settings nhạy cảm, hiện ai đã thay đổi và khi nào, nếu có dữ liệu.

## 10. Onboarding và lần dùng đầu tiên

- Đưa người dùng tới **kết quả hữu ích đầu tiên** càng nhanh càng tốt. Chỉ hỏi những gì cần ngay bây giờ, phần còn lại để sau.
- Với admin, dùng một **checklist cài đặt ngắn** (ví dụ: xác minh domain, mời người dùng, cài đặt đăng nhập), có hiển thị tiến độ và làm tiếp sau được.
- Dùng empty state lần đầu để hướng dẫn, thay cho product tour dài. Nếu dùng tour, tối đa **ba bước** và cho phép bỏ qua.
- Không bao giờ lặp lại onboarding khi người dùng đã hoàn thành hoặc đã tắt.

## 11. Copilot và tương tác AI

**Khi nào dùng:** bất cứ đâu Copilot viết, tóm tắt, gợi ý hoặc thực hiện hành động.

- **Gắn nhãn nội dung AI** rõ ràng là do Copilot tạo, để người dùng biết cần kiểm tra lại.
- **Xem trước rồi mới áp dụng:** hiện kết quả dưới dạng preview với Insert, Replace, Try again và Discard. Copilot **không bao giờ** tự thay đổi nội dung hoặc settings của người dùng nếu người dùng chưa thao tác.
- Trong lúc tạo nội dung, hiện tiến độ và nút **Stop generating**.
- Cho phép phản hồi đơn giản (thumbs up hoặc down) trên mỗi câu trả lời.
- Khi Copilot không giúp được, nói thẳng điều đó và gợi ý người dùng có thể làm gì thay thế.

Luôn gọi sản phẩm là **"Copilot"**. Giọng văn của Copilot theo trang Voice and tone trong UX Writing Guideline.

## 12. Ngày, giờ, số và tiền tệ

- Hiện ngày giờ theo **múi giờ địa phương** của người dùng.
- Dùng định dạng ngày ngắn **"15 Oct"** nếu trong năm hiện tại, và **"15 Oct 2026"** nếu khác năm.
- Hiện giá bằng **USD**.
- **Căn phải** số trong bảng để dễ so sánh.

Quy tắc định dạng đầy đủ nằm ở phần ngôn ngữ của UX Writing Guideline.

## Đề xuất pattern mới

1. Kiểm tra trang UX Patterns, UI Components và Flow Guidelines để chắc chắn vấn đề chưa được giải quyết.
2. Mô tả vấn đề, nó xuất hiện ở đâu (app OXU nào), và vì sao các pattern hiện có không phù hợp.
3. Chia sẻ đề xuất trên Figma, dùng component có sẵn và tuân theo Design Principles.
4. Review với người phụ trách trang và nhóm design. Khi đã thống nhất, thêm vào trang theo cùng cấu trúc: khi nào dùng, hoạt động thế nào, component nào.

## Tóm tắt

- Pattern là cách giải quyết **lặp lại được** cho vấn đề phổ biến, nằm giữa component và flow.
- Cùng một vấn đề thì dùng cùng một pattern ở mọi app OXU.
- Ba quy tắc hay bị quên nhất: chọn thông báo **nhẹ nhất đủ việc**, mức xác nhận **tỷ lệ với rủi ro**, và Copilot **không bao giờ tự áp dụng** khi người dùng chưa đồng ý.
- Bài tiếp theo: **UX Writing**, cách viết mọi đoạn chữ trên giao diện OXU.
