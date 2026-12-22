---
title: "OXU Design System: Flows (1b) — Authentication: tài khoản, phiên, hồ sơ"
category: OXU Design System
description: Năm flow còn lại của nhóm Authentication gồm Account settings, Email verification, Session timeout & sign out, Account deletion và User profile.
updatedAt: 2026-12-22
tags: [Design system, OXU, User flow, Authentication]
status: published
order: 10
readTime: 11
series: OXU Design System
---

## Bài này gồm những gì?

Bài 1a đã đi qua bốn flow để **vào được** sản phẩm: Sign up, Sign in, Password reset và 2FA. Bài này đi tiếp năm flow để **quản lý tài khoản sau khi đã vào**:

1. **Account settings:** quản lý bảo mật, thông báo và dữ liệu cá nhân.
2. **Email verification:** xác nhận người dùng sở hữu email.
3. **Session timeout & sign out:** kết thúc phiên an toàn mà không mất dữ liệu.
4. **Account deletion:** xoá tài khoản vĩnh viễn một cách rõ ràng, an toàn.
5. **User profile:** hiển thị danh tính, vai trò và hoạt động của người dùng.

Cấu trúc mỗi flow giống bài 1a: khi nào dùng, các bước, edge case, nên và không nên. Một số flow ngắn hơn và chỉ có vài khía cạnh trong bảng nên/không nên. Trang gốc cũng viết như vậy.

## Account settings

Account settings là **một nơi duy nhất** để người dùng quản lý bảo mật, thông báo và dữ liệu cá nhân. Gom các control liên quan vào nhóm, xác nhận hành động phá huỷ, phản hồi rõ khi lưu, và **yêu cầu xác thực lại** cho các thay đổi nhạy cảm.

**Khi nào dùng:** khi người dùng cần quản lý bảo mật, tuỳ chọn và quyền truy cập tài khoản.

- Đổi email, mật khẩu hoặc 2FA.
- Quản lý thông báo, quyền riêng tư và chia sẻ dữ liệu.
- Quản lý ứng dụng đã kết nối, đăng nhập qua mạng xã hội, hoặc xoá tài khoản.

**Khi nào không dùng:**

- Nội dung hồ sơ công khai: dùng User profile.
- Settings toàn ứng dụng: dùng trang admin.
- Cài đặt ban đầu và điều khiển workspace: dùng onboarding hoặc settings của project.

| Bước | Điều gì xảy ra |
| --- | --- |
| 1. Vào | Người dùng mở Account settings từ avatar menu. |
| 2. Chọn nhóm | Chọn một nhóm: Profile, Security, Notifications, Privacy. |
| 3. Sửa | Thay đổi một setting. Section hiện trạng thái có thay đổi chưa lưu. |
| 4. Xác thực lại (thay đổi nhạy cảm) | Khi đổi email, mật khẩu hoặc 2FA, người dùng xác nhận mật khẩu. |
| 5. Lưu | Hệ thống lưu và phản hồi thành công. Với thay đổi nhạy cảm, gửi thêm email. |

| Edge case | Cách xử lý |
| --- | --- |
| Rời trang khi còn thay đổi chưa lưu | Hỏi Save hay Discard trước khi rời. |
| Đổi email | **Giữ email cũ hoạt động** cho đến khi email mới được xác minh. |
| Lưu thất bại | Giữ nguyên phần đã sửa và hiện Retry. |
| Setting do admin quản lý | Hiện ở dạng chỉ đọc và giải thích ai quản lý. |

| Khía cạnh | Nên | Không nên |
| --- | --- | --- |
| **Content** | Nhóm settings theo chủ đề: Profile, Security, Notifications, Privacy, Connected apps. Giải thích tác dụng của mỗi setting trong một dòng ngắn. Hiện giá trị hiện tại của mọi setting. | Trộn settings bảo mật với nội dung hồ sơ. Dùng nhãn mơ hồ như "Other settings". Giấu chức năng xoá tài khoản mà không giải thích hậu quả. |
| **Security** | Yêu cầu xác thực lại trước khi đổi email, mật khẩu hoặc 2FA. Xác nhận thay đổi nhạy cảm qua email. Hiện các phiên đang hoạt động và cho phép đăng xuất khỏi chúng. | Đổi email hoặc mật khẩu mà không xác minh. Xoá tài khoản không có bước xác nhận. Mặc định hiện đầy đủ thông tin bí mật như recovery code. |
| **Accessibility** | Gắn mọi control với một nhãn nhìn thấy được. Thông báo kết quả lưu bằng live region. Cấu trúc heading rõ ràng cho từng nhóm. | Chỉ dùng màu để thể hiện bật/tắt. Tự động lưu mà không có phản hồi. Giữ chặt focus trong dialog xác nhận. |
| **Visual design** | Tách các nhóm bằng tiêu đề section rõ ràng. Đặt hành động phá huỷ trong danger zone riêng. Trạng thái đã lưu / chưa lưu rõ ràng. | Style hành động phá huỷ giống hành động chính. Trộn toggle lưu ngay và nút Save trong cùng một section. |
| **Layout & positioning** | Desktop dùng side navigation cho các nhóm, mobile dùng danh sách. Đặt nút Save gần section nó áp dụng. Độ rộng nội dung tập trung (42–48rem). | Dồn mọi settings vào một trang dài không có anchor. Giấu nút Save dưới màn hình đầu. |

## Email verification

Email verification xác nhận người dùng **sở hữu email** họ đã dùng để đăng ký. Dùng sau khi đăng ký và khi người dùng đổi email.

**Khi nào dùng:**

- Sau khi đăng ký, trước khi cho truy cập đầy đủ.
- Khi người dùng đổi email.
- Trước các hành động nhạy cảm cần một địa chỉ liên lạc đã xác nhận.

**Khi nào không dùng:**

- Tài khoản SSO, nơi identity provider đã xác minh email.
- Tài khoản do admin tạo với domain công ty đã được xác minh.

| Bước | Điều gì xảy ra |
| --- | --- |
| 1. Kích hoạt | Hệ thống gửi email xác minh sau khi đăng ký hoặc đổi email. |
| 2. Màn hình chờ | App hiện Check your inbox, kèm địa chỉ email. |
| 3. Mở link | Người dùng chọn link dùng một lần (hoặc nhập mã). |
| 4. Xác nhận | Hệ thống xác minh và báo thành công. |
| 5. Ra | Tiếp tục vào Onboarding, hoặc quay lại settings. |

| Edge case | Cách xử lý |
| --- | --- |
| Không nhận được email | Cho phép Resend (có giới hạn) và Change email. |
| Link hết hạn | Giải thích và đề nghị gửi link mới. |
| Mở link trên thiết bị khác | Vẫn xác minh, và hiện thông báo mời quay lại thiết bị ban đầu. |
| Nhập sai email | Cho sửa email ngay trên màn hình chờ. |

| Khía cạnh | Nên | Không nên |
| --- | --- | --- |
| **Content** | Hiện địa chỉ email đã gửi link tới. Nói rõ thời hạn của link. Hướng dẫn kiểm tra thư mục spam. | Giấu cách đổi email. Cho gửi lại không giới hạn. |
| **Accessibility** | Thông báo gửi lại thành công bằng live region. Ô nhập mã hỗ trợ autofill mã một lần. | Chỉ dùng màu để thể hiện trạng thái. |
| **Layout & positioning** | Dùng card căn giữa, giống màn hình đăng nhập. Đặt Resend và Change email gần thông báo. | Chặn toàn bộ app mà không có cách đăng xuất. |

## Session timeout & sign out

Flow này kết thúc phiên đăng nhập an toàn mà vẫn **bảo vệ phần việc chưa lưu** của người dùng. Dùng cho hết phiên do không hoạt động, đăng xuất thủ công, và đăng xuất khỏi các thiết bị khác.

**Khi nào dùng:**

- Sản phẩm có giới hạn phiên vì lý do bảo mật.
- Sign out thủ công và Sign out of all devices.

**Khi nào không dùng:** nội dung công khai không cần phiên đăng nhập.

| Bước | Điều gì xảy ra |
| --- | --- |
| 1. Phát hiện không hoạt động | Hệ thống theo dõi thời gian không hoạt động so với giới hạn phiên. |
| 2. Cảnh báo | Khoảng **2 phút** trước khi hết phiên, hiện dialog có đếm ngược: Stay signed in / Sign out. |
| 3. Hết phiên | Nếu không có phản hồi, phiên kết thúc. Lưu bản nháp ở những chỗ có thể. |
| 4. Mời đăng nhập | Hiện Sign in kèm thông báo giải thích lý do. |
| 5. Quay lại | Sau khi đăng nhập, đưa người dùng về đúng trang cũ. |

| Edge case | Cách xử lý |
| --- | --- |
| Form có dữ liệu chưa lưu | Lưu bản nháp trên máy và khôi phục sau khi đăng nhập. |
| Mở nhiều tab | Đồng bộ thời gian hết phiên giữa các tab. |
| Đăng xuất thủ công | Đăng xuất ngay và hiện trang xác nhận. |
| Đăng xuất khỏi mọi thiết bị | Hỏi xác nhận, rồi kết thúc tất cả các phiên khác. |

| Khía cạnh | Nên | Không nên |
| --- | --- | --- |
| **Content** | Giải thích vì sao người dùng bị đăng xuất. Hiện thời gian còn lại trong cảnh báo. | Đăng xuất người dùng mà không cảnh báo khi có thể mất dữ liệu. |
| **Accessibility** | Cho người dùng đủ thời gian phản hồi (WCAG 2.2.1). Chuyển focus vào dialog cảnh báo và đọc thông báo. | Chỉ có đồng hồ đếm ngược bằng hình ảnh. |
| **Layout & positioning** | Dùng modal dialog cho cảnh báo hết phiên. Đặt Sign out trong avatar menu. | Giấu Sign out sâu trong settings. |

## Account deletion

Account deletion cho phép người dùng **xoá vĩnh viễn** tài khoản và dữ liệu một cách rõ ràng, an toàn. Dùng để đáp ứng yêu cầu về quyền riêng tư và trao quyền kiểm soát cho người dùng.

**Khi nào dùng:**

- Tài khoản do người dùng sở hữu, họ có thể tự đóng.
- Yêu cầu xoá dữ liệu cá nhân vì lý do quyền riêng tư.

**Khi nào không dùng:**

- Tài khoản do admin công ty quản lý: dùng Remove user trong admin settings.
- Tạm ngừng: đề xuất Deactivate thay vì xoá.

| Bước | Điều gì xảy ra |
| --- | --- |
| 1. Vào | Người dùng mở Account settings → Delete account (trong danger zone). |
| 2. Giải thích tác động | Hiện cái gì sẽ bị xoá, cái gì được giữ lại (ví dụ hoá đơn), và thời gian ân hạn nếu có. |
| 3. Phương án khác | Đề xuất Export data và Deactivate. |
| 4. Xác nhận | Người dùng xác thực lại và gõ chữ xác nhận (ví dụ DELETE). |
| 5. Hoàn tất | Hệ thống lên lịch xoá, đăng xuất người dùng và gửi email xác nhận. |

| Edge case | Cách xử lý |
| --- | --- |
| Người dùng đang sở hữu một workspace | Yêu cầu chuyển quyền sở hữu hoặc xoá workspace trước. |
| Đang có gói trả phí | Giải thích chuyện gì xảy ra với thanh toán trước khi tiếp tục. |
| Người dùng đổi ý | Cho khôi phục trong thời gian ân hạn (ví dụ 30 ngày). |

| Khía cạnh | Nên | Không nên |
| --- | --- | --- |
| **Content** | Nêu hậu quả rõ ràng, cụ thể. Dùng CTA phá huỷ: Delete account. | Viết câu chữ khiến người dùng thấy có lỗi. Dùng CTA mơ hồ như OK. |
| **Visual design** | Dùng style nút phá huỷ. Đặt chức năng xoá trong danger zone riêng. | Style nút xoá giống hành động chính. |
| **Layout & positioning** | Đặt chức năng xoá ở cuối trang settings. | Đặt Delete cạnh các hành động hay dùng. |

## User profile

User profile thể hiện **danh tính, hoạt động và thông tin chính** của một người dùng trong một màn hình rõ ràng. Nó hỗ trợ sự tin cậy, khả năng tự quản lý và kiểm soát quyền riêng tư cho các nhóm B2B.

Trang gốc không có bảng các bước và edge case cho flow này, chỉ có khi nào dùng và nên/không nên.

**Khi nào dùng:** khi nhóm cần một cách rõ ràng, đáng tin để thể hiện danh tính, vai trò, hoạt động và thông tin cá nhân chính của người dùng.

- Hồ sơ hướng tới khách hàng, thể hiện danh tính công khai trong cộng đồng, cổng thông tin hoặc mạng lưới đối tác.
- Trang hồ sơ tự phục vụ, nơi người dùng đã đăng nhập xem và cập nhật thông tin của mình.
- Hồ sơ thành viên nhóm, giúp đồng nghiệp biết ai phụ trách gì, chuyên môn và lịch rảnh.
- Hồ sơ tác giả hoặc người đóng góp, tạo uy tín trên blog, tài liệu, marketplace hoặc knowledge base.
- Màn hình hoạt động và đóng góp, giúp hiểu và tin vào mức độ tham gia của người dùng.

**Khi nào không dùng:**

- Control tài khoản nhạy cảm như mật khẩu, MFA, khôi phục truy cập: dùng Account settings.
- Cấu hình sản phẩm hoặc workspace áp dụng cho nhiều người: dùng App settings.
- Thẻ danh bạ tĩnh, chỉ cần xem nhanh, không cần tương tác: dùng một card đơn giản.
- Quản lý người dùng của admin, cần bulk action, phân quyền hoặc kiểm soát: dùng bảng dữ liệu hoặc giao diện admin.

| Khía cạnh | Nên | Không nên |
| --- | --- | --- |
| **Content** | Tên người dùng là H1, đặt lên đầu. Hồ sơ trống thì gợi ý thêm một đoạn giới thiệu ngắn. Số liệu dễ đọc: 1.2k thay vì 1,234. Hiện ngày tham gia để tạo tin cậy. | Hiện email khi người dùng chưa đồng ý. Hiện section trống (chỉ hiện khi có dữ liệu). Hiện toàn bộ phần giới thiệu dài mà không có "Show more". |
| **Accessibility** | Alt text của avatar có tên người dùng. Tên là H1, các section là H2. Hành động focus được và nhìn thấy được bằng bàn phím. Ngày dùng thẻ `<time>` có `datetime`. Trường chỉnh sửa có nhãn rõ ràng. | Chỉ dựa vào avatar mà không có tên dạng chữ. Cho bấm vào số liệu mà không có dấu hiệu bấm được. Tự phát media trong hồ sơ. |
| **Visual design** | Một kiểu hình avatar thống nhất cho mọi hồ sơ. Thứ bậc rõ: avatar và tên đi đầu. Tách hành động của chủ hồ sơ và của người xem. Avatar mặc định là chữ viết tắt hoặc icon trung tính. | Avatar nhỏ hơn 80px. Thêm các yếu tố tranh giành sự chú ý. Trộn nhiều kiểu avatar. |
| **Mobile & touch** | Header mobile xếp dọc avatar, tên và giới thiệu. Hành động chính dùng nút full-width. Mọi control tối thiểu 44×44px. Số liệu gọn, vừa màn hình. | Để ảnh bìa đẩy thông tin chính xuống dưới màn hình đầu. Bắt cuộn ngang để xem metadata. |
| **Layout & positioning** | Độ rộng trang tập trung, 42–48rem. Gom avatar, tên và hành động ở header để nhận ra nhanh. Tách section bằng khoảng cách hoặc đường kẻ để dễ lướt. | Đặt nút sửa xa nội dung nó thay đổi. Dùng nhiều cột làm đứt mạch đọc từ trên xuống. |

## Tóm tắt

- Thay đổi nhạy cảm (email, mật khẩu, 2FA, xoá tài khoản) luôn cần **xác thực lại** và **email xác nhận**.
- Không bao giờ để người dùng **mất dữ liệu**: hỏi trước khi rời trang, lưu nháp khi hết phiên, giữ email cũ đến khi email mới được xác minh.
- Hành động phá huỷ nằm trong **danger zone** ở cuối trang, có style riêng, và có phương án mềm hơn (Deactivate, Export, thời gian ân hạn).
- Profile là thông tin công khai, Settings là phần điều khiển riêng tư. Không trộn hai thứ này.
- Bài tiếp theo: **Flows (2) — Forms**: Code confirmation, Date input, File input, Multi-select, Search field và Tag input.
