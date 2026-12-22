---
title: "OXU Design System: UX Writing (3) — Câu chữ mẫu theo tình huống"
category: OXU Design System
description: Hướng dẫn và câu chữ mẫu chính xác cho 22 tình huống thường gặp trong OXU, xếp theo hành trình khách hàng từ lần đầu truy cập đến thanh toán, email và AI.
updatedAt: 2026-12-22
tags: [Design system, OXU, UX writing]
status: published
order: 8
readTime: 14
series: OXU Design System
---

## Cách đọc bài này

Bài này là **bộ câu chữ mẫu** cho các tình huống thường gặp trong OXU. Mỗi tình huống gồm hai phần: **quy tắc viết** và **ví dụ**. Ví dụ ghi đúng chữ hiển thị cho từng thành phần giao diện: tiêu đề, nội dung, trường nhập, helper text và nút.

Quy ước:

- Chữ trong ngoặc kép là **câu chữ chính xác** người dùng nhìn thấy. Câu chữ giữ nguyên tiếng Anh vì giao diện OXU chỉ dùng tiếng Anh.
- **Primary button** là hành động chính. **Secondary button** là hành động thay thế hoặc huỷ. **Link** là link dạng chữ.
- Định dạng số, tiền, ngày giờ theo bài UX Writing (2).

Các tình huống được xếp theo **hành trình thật của khách hàng**, từ ngoài vào trong: lần đầu truy cập, tìm đường, làm việc, xử lý vấn đề, rồi tài khoản và liên lạc.

## 1. Lần đầu truy cập

Những thứ khách hàng mới nhìn thấy trước và trong khi vào OXU.

**Điều khoản, đồng ý và quyền riêng tư.** Dùng ngôn ngữ **đơn giản, minh bạch**. Không bao giờ chọn sẵn các mục đồng ý không bắt buộc. Có link tới chính sách liên quan.

*Tình huống 1: đồng ý không bắt buộc (mặc định không tick)*

- Checkbox: "Share anonymous usage data to help us improve OXU."
- Link: "Read our Privacy Policy"

*Tình huống 2: cookie banner*

- Body: "We use cookies to run OXU and, with your permission, to analyze usage."
- Hai nút **ngang hàng nhau**: "Accept all", "Reject all"
- Link: "Manage preferences"

**Đăng ký, đăng nhập và khôi phục mật khẩu.** Dùng từ quen thuộc: **Create account**, **Sign in**, **Forgot password?** Giải thích quy tắc mật khẩu ngay từ đầu và nói rõ chuyện gì xảy ra sau khi khôi phục. **Không bao giờ xác nhận** một tài khoản có tồn tại hay không.

*Tình huống 1: đăng nhập*

- Title: "Sign in to OXU"
- Field labels: "Email address", "Password"
- Link: "Forgot password?"
- Primary button: "Sign in"
- Footer: "New to OXU? **Create account**"
- Lỗi sai thông tin: "Email or password is incorrect. Try again or reset your password."

*Tình huống 2: tạo tài khoản*

- Title: "Create your OXU account"
- Field labels: "Work email", "Full name", "Password"
- Helper text cho mật khẩu: "At least 12 characters, with 1 number and 1 symbol."
- Checkbox: "I agree to the **Terms of Service** and **Privacy Policy**."
- Primary button: "Create account"

*Tình huống 3: đã yêu cầu đặt lại mật khẩu*

- Title: "Check your email"
- Body: "If an account exists for jane@acme.com, we've sent a reset link. The link expires in 30 minutes."
- Primary button: "Back to sign in"
- Link: "Resend email" (bật sau 60 giây)

> Câu "If an account exists for…" là có chủ đích: nó không tiết lộ email đó đã có tài khoản hay chưa.

**Onboarding và tutorial.** Dẫn người dùng qua các việc chính bằng **các bước ngắn**. Hiện tiến độ, giải thích lợi ích và cho phép **Skip for now**.

*Tình huống: một bước cài đặt*

- Progress: "Step 1 of 3"
- Title: "Connect your workspace"
- Body: "Add your team and set roles so everyone can start working together."
- Primary button: "Continue"
- Secondary button: "Skip for now"
- Primary button ở bước cuối: "Go to dashboard"

## 2. Tìm đường

Di chuyển trong OXU và tìm nội dung.

**Điều hướng và menu.** Dùng **danh từ ngắn** theo ngôn ngữ của khách hàng. Dùng cùng thuật ngữ ở mọi sản phẩm OXU.

- Điều hướng chính: "Dashboard", "Workspaces", "Projects", "Integrations", "Billing", "Settings"
- Avatar menu: "Account settings", "Help center", "Sign out"
- Menu hành động trên dòng: "Edit", "Duplicate", "Archive", "Delete"

**Tìm kiếm và bộ lọc.** Đặt kỳ vọng bằng gợi ý rõ ràng. Bộ lọc phải dễ xem lại và dễ xoá.

- Search placeholder: "Search customers, projects, or integrations"
- Filter labels: "Owner", "Status", "Workspace"
- Chip bộ lọc đang bật: "Status: Active"
- Số kết quả: "24 results"
- Link: "Clear all filters"
- Nút trên bảng lọc mobile: "Apply filters" / "Reset"

**Empty state.** Giải thích **cái gì đang thiếu** và đưa ra **một bước tiếp theo hữu ích**.

*Tình huống 1: lần đầu dùng*

- Title: "No projects yet"
- Body: "Create a project to start working with your team."
- Primary button: "Create project"
- Link: "Import projects"

*Tình huống 2: không có kết quả tìm kiếm*

- Title: "No results for 'invoice 2025'"
- Body: "Check the spelling or try fewer filters."
- Secondary button: "Clear all filters"

*Tình huống 3: đã xử lý hết*

- Title: "You're all caught up"
- Body: "There are no requests waiting for your review."

## 3. Làm việc

Việc hằng ngày: điền form, thực hiện hành động và nhận phản hồi.

**Nhãn form và helper text.** Mỗi trường có một **nhãn** ngắn gọn. Khi cần, thêm **định dạng**, trường có **bắt buộc** không, và vì sao.

*Tình huống: trường Member ID*

- Label: "Member ID"
- Placeholder: "e.g., CUST-10482"
- Helper text: "Find this ID in your CRM. Required for syncing."
- Error text: "Enter a Member ID in the format CUST-00000."
- Nhãn trường tuỳ chọn: "Department (optional)"

**Placeholder.** Dùng **nhãn** để thể hiện ý nghĩa. Placeholder chỉ dùng cho ví dụ hoặc định dạng. Không bao giờ dùng placeholder làm nhãn duy nhất.

*Tình huống: trường tên workspace*

- Label: "Workspace name"
- Placeholder: "e.g., Acme customer portal"
- Helper text: "You can change this later."
- **Không nên:** không có nhãn, chỉ có placeholder "Enter workspace name".

**Nút.** **Mô tả kết quả** bằng một động từ cụ thể, viết sentence case. Nhãn dài 2–3 từ.

| Tình huống | Dùng | Không dùng |
| --- | --- | --- |
| Lưu form | "Save changes" | "Submit", "OK" |
| Gửi lời mời | "Send invites" | "Done" |
| Kết nối một công cụ | "Connect Salesforce" | "Continue" |
| Tải dữ liệu về | "Export report" | "Click here" |
| Đóng khi không mất gì | "Cancel" | "No" |
| Đóng mà không lưu | "Discard changes" | "Cancel", "No" |

**Tooltip và trợ giúp theo ngữ cảnh.** Đưa trợ giúp **đúng chỗ cần**, dưới 150 ký tự. Link tới phần chi tiết khi cần.

*Tình huống 1: giải thích một setting (rich tooltip)*

- Nhãn kích hoạt: "Workspace visibility" (kèm icon info)
- Tooltip: "Controls which teams can view and edit this project."
- Link: "Learn about permissions"

*Tình huống 2: nút chỉ có icon (plain tooltip)*

- Tooltip: "Duplicate project"

**Loading và tiến độ.** **Đặt kỳ vọng** khi người dùng phải chờ, và hiện tiến độ cho upload, import và xử lý. Dùng dấu ba chấm (…) cho trạng thái đang xử lý.

*Tình huống 1: nút đang loading*

- Nút "Save changes" → "Saving…" → toast "Changes saved."

*Tình huống 2: import lâu*

- Title: "Importing customer records"
- Progress text: "1,240 of 2,000 records (62%)"
- Body: "You can leave this page. We'll notify you when it's done."
- Secondary button: "Cancel import"

**Thông báo thành công.** Xác nhận việc đã xong, giữ **ngắn và cụ thể**, và gợi ý bước tiếp theo.

*Tình huống: đã kết nối integration (trang thành công)*

- Title: "Workspace connected"
- Body: "248 customer records are ready to sync."
- Primary button: "Review records"
- Secondary button: "Go to workspace"

**Toast.** Một câu ngắn xác nhận chuyện vừa xảy ra. Thêm **Undo** hoặc **View** khi hữu ích. Không đặt lỗi cần xử lý vào toast.

| Hành động | Nội dung toast | Nút trong toast |
| --- | --- | --- |
| Lưu trữ project | "Project archived." | "Undo" |
| Gửi lời mời | "Invite sent to jane@acme.com." | Không có |
| Sao chép link | "Link copied." | Không có |
| Export báo cáo | "Report exported." | "Open file" |

## 4. Khi có điều cần chú ý

Rủi ro, hành động bị chặn và sự cố, xếp từ ít gián đoạn đến nhiều gián đoạn nhất.

**Cảnh báo.** Dùng **warning** khi người dùng vẫn đi tiếp được. Dùng **error** khi hành động bị chặn. Giải thích rủi ro và **việc cần làm**.

*Tình huống: integration cần được duyệt*

- Banner title: "Admin approval required"
- Body: "You can continue setup, but this integration won't sync until an admin approves it."
- Primary button: "Request approval"
- Secondary button: "Continue setup"

**Thông báo lỗi.** Nói rõ **chuyện gì đã xảy ra**, **ảnh hưởng** gì, và **cách khắc phục** cụ thể. Giữ nguyên dữ liệu người dùng đã nhập. Chỉ dùng chữ "error" cho nhãn trạng thái, còn trong thông báo thì mô tả vấn đề.

*Tình huống 1: lỗi tại trường nhập*

- Field: "Email address"
- Error text: "Enter an email address in the format name@company.com."

*Tình huống 2: hành động thất bại (inline banner)*

- Title: "We couldn't sync the customer record"
- Body: "Check your connection and required fields, then try again."
- Primary button: "Try again"
- Link: "View details"

*Tình huống 3: submit form có lỗi*

- Tóm tắt ở đầu form: "Fix 2 fields to continue."
- Primary button (vẫn bật): "Save changes"

**Dialog xác nhận.** **Giải thích hậu quả** trước một hành động không đảo ngược được. Nút chính gọi tên kết quả. Dùng **Cancel** khi đóng mà không mất gì. Khi rời đi sẽ mất thay đổi chưa lưu, nút chính là **Discard changes**. Nói "can't be undone" khi hành động là vĩnh viễn.

*Tình huống 1: xoá workspace (phá huỷ)*

- Title: "Delete this workspace?"
- Body: "Acme Portal and its 12 projects will be deleted. Members will lose access. This can't be undone."
- Confirmation field: "Type DELETE to confirm"
- Primary button (destructive): "Delete workspace"
- Secondary button: "Cancel"

*Tình huống 2: rời đi khi còn thay đổi chưa lưu*

- Title: "Discard unsaved changes?"
- Body: "Your changes to this project will be lost."
- Primary button: "Discard changes"
- Secondary button: "Keep editing"

**Thông báo quyền truy cập.** Giải thích quyền truy cập rõ ràng và đưa ra **bước tiếp theo an toàn**: xin quyền, liên hệ admin, hoặc quay lại.

*Tình huống 1: không có quyền vào trang*

- Title: "You don't have access to this workspace"
- Body: "Ask the workspace owner or your organization admin for access."
- Primary button: "Request access"
- Secondary button: "Go back"

*Tình huống 2: đã gửi yêu cầu*

- Toast: "Request sent. We'll email you when it's approved."

**Hết phiên đăng nhập.** Cảnh báo trước khi hết phiên, nói còn bao lâu, và giải thích sau khi đã đăng xuất.

*Tình huống 1: dialog cảnh báo sắp hết phiên*

- Title: "Are you still there?"
- Body: "You'll be signed out in 2:00 due to inactivity. Unsaved changes will be saved as a draft."
- Primary button: "Stay signed in"
- Secondary button: "Sign out"

*Tình huống 2: sau khi hết phiên*

- Thông báo trên trang đăng nhập: "You were signed out due to inactivity. Sign in to continue."

**Trang lỗi (404, 403, 500).** Nói chuyện gì đã xảy ra bằng ngôn ngữ đơn giản và đưa ra lối thoát. Mã lỗi chỉ là chữ phụ.

| Trang | Title | Body | Nút |
| --- | --- | --- | --- |
| 404 | "We can't find this page" | "It may have moved or been deleted." | "Go to dashboard" |
| 403 | "You don't have access" | "Ask the owner for access to view this page." | "Request access", "Go back" |
| 500 | "Something isn't working on our side" | "We're looking into it. Try again in a few minutes." | "Try again", link "View status" |

## 5. Tài khoản, thanh toán và liên lạc

Thông báo về tài khoản và các kênh liên lạc bên ngoài sản phẩm.

**Thanh toán và gói dịch vụ.** **Chính xác tuyệt đối** về gói, khoản phí, gia hạn, hoá đơn và thuế. Hiện ngày, số tiền bằng **USD**, và đường liên hệ hỗ trợ.

*Tình huống 1: sắp gia hạn*

- Banner body: "Your Business plan renews on 15 Oct 2026 for $240.00 USD, excl. VAT."
- Links: "View invoice", "Update payment method"

*Tình huống 2: thanh toán thất bại*

- Title: "Payment failed"
- Body: "We couldn't charge your card ending in 4242. Update your payment method by 20 Oct 2026 to keep your plan active."
- Primary button: "Update payment method"
- Link: "Contact billing support"

**Thông báo chung và bảo trì.** Đặt **thông điệp chính lên đầu**, ghi ngày, giờ và múi giờ, và cho phép tắt.

*Tình huống: banner bảo trì theo lịch*

- Title: "Scheduled maintenance on 2 Sep"
- Body: "OXU Integrations will be unavailable 01:00–02:00 CEST. Syncs may be delayed."
- Link: "View status"
- Nút đóng (tên cho trình đọc màn hình): "Dismiss"

**Mã lỗi, email và SMS.** Mở đầu bằng **ảnh hưởng tới khách hàng**, giải thích chuyện gì đã xảy ra và bước tiếp theo. Mã lỗi là chữ phụ, theo định dạng **OXU-1234**. Tiêu đề email dưới khoảng 50 ký tự, SMS dưới 160 ký tự.

*Tình huống 1: email báo sync thất bại*

- Subject: "Sync failed: 12 records not updated"
- Preview text: "Review the affected records in OXU."
- Body: "OXU couldn't update 12 customer records from Salesforce. Review the affected records and try again."
- Primary button: "Review records"
- Footer: "Reference: OXU-1042"

*Tình huống 2: SMS mã xác minh*

- Text: "OXU: Your verification code is 482913. It expires in 10 minutes. Don't share this code."

## 6. AI và các quy tắc dùng chung

Tính năng AI và những quy tắc áp dụng cho mọi màn hình.

**Nội dung do AI tạo.** Gắn nhãn rõ ràng cho kết quả của AI và nhắc người dùng kiểm tra lại. Mô tả lỗi AI cụ thể và giữ nguyên prompt của người dùng.

*Tình huống 1: AI tóm tắt*

- Label: "AI-generated summary"
- Disclaimer: "Review before sharing. AI can make mistakes."
- Action buttons: "Copy", "Regenerate", "Good response", "Bad response"

*Tình huống 2: chạm giới hạn yêu cầu*

- Message: "You've reached the request limit. Try again in 10 minutes."
- Secondary button: "Try a faster model"

*Tình huống 3: đang tạo nội dung*

- Status: "Reading 3 files…" → "Writing summary…"
- Button: "Stop generating"

**Nhãn accessibility và alt text.** Mọi control đều có **tên truy cập được** (accessible name). Viết alt text ngắn gọn cho ảnh có ý nghĩa. Ảnh trang trí thì đánh dấu là trang trí.

- Alt text cho biểu đồ: "Monthly active users, Jan–Sep, rising from 1,200 to 3,400."
- Tên cho nút chỉ có icon: "Delete project", "Close dialog", "Open menu"
- Chuông thông báo: "Notifications, 3 unread"
- Hình minh hoạ trang trí: alt text rỗng (`alt=""`)

## Tóm tắt

- Mỗi tình huống có **quy tắc** và **câu chữ mẫu chính xác**. Khi viết, tìm tình huống gần nhất và bám theo cấu trúc của nó.
- Một mẫu xuyên suốt: **chuyện gì xảy ra → ảnh hưởng gì → làm gì tiếp**, và nút gọi đúng tên kết quả.
- Bảo mật cũng là câu chữ: không xác nhận tài khoản tồn tại, không chọn sẵn ô đồng ý, nút Accept và Reject ngang hàng nhau.
- Bài này khép lại phần UX Writing. Bài tiếp theo: **Flow Guidelines**, các luồng người dùng từng bước kèm nhánh lỗi.
