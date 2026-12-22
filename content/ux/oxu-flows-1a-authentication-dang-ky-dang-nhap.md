---
title: "OXU Design System: Flows (1a) — Authentication: đăng ký, đăng nhập, mật khẩu, 2FA"
category: OXU Design System
description: Bốn flow xác thực đầu tiên của OXU gồm Sign up, Sign in, Password reset và 2FA. Mỗi flow có khi nào dùng, các bước, edge case và nên/không nên.
updatedAt: 2026-12-22
tags: [Design system, OXU, User flow, Authentication]
status: published
order: 9
readTime: 13
series: OXU Design System
---

## Flow Guidelines là gì?

**Flow** là một hành trình từng bước, kết hợp nhiều pattern và component để người dùng đạt một mục tiêu, ví dụ tạo tài khoản, mời thành viên hay import dữ liệu.

Flow Guidelines của OXU gồm **47 flow** chia thành **8 nhóm**. Series này đi qua từng nhóm:

| Bài | Nhóm | Flow |
| --- | --- | --- |
| **1a** (bài này) | Authentication | Sign up, Sign in, Password reset, 2FA |
| **1b** | Authentication | Account settings, Email verification, Session timeout, Account deletion, User profile |
| **2** | Forms | Code confirmation, Date input, File input, Multi-select, Search field, Tag input |
| **3** | Navigation | Back to top, Hamburger menu, Load more, Megamenu, Sidebar |
| **4** | Data Display | Comparison table, Dashboard layout, Filter panel, Data table, Timeline |
| **5** | Content Management | Popover, Popup (modal), Bottom sheet |
| **6** | Workflows | Onboarding, Team invite & roles, Multi-step wizard, Checkout & approval, Import & export |
| **7** | User Feedback | Cookie consent, Empty state, Notification, Error pages, Notification center |
| **8** | AI Intelligence | 10 flow cho chat AI, trạng thái, gợi ý, model, prompt, phản hồi |

Mỗi flow có cùng một cấu trúc:

1. **Định nghĩa:** flow dùng để làm gì.
2. **Khi nào dùng và khi nào không:** tình huống phù hợp và tình huống nên tránh.
3. **Các bước:** điều gì xảy ra ở từng bước, từ lúc vào đến lúc ra.
4. **Edge case:** các nhánh lỗi và cách xử lý.
5. **Nên và không nên:** theo 5 khía cạnh: Content, Accessibility, Visual design, Mobile & touch, Layout & positioning.

Trang gốc còn có ảnh minh hoạ desktop và mobile cho từng flow, bài viết này không đưa các ảnh đó vào.

## Sign up

Sign up giúp người dùng B2B tạo tài khoản an toàn, **chỉ với những thông tin cần để bắt đầu**. Giữ flow nhanh, rõ ràng, ít ma sát, có validation và các lựa chọn đăng nhập đáng tin.

**Khi nào dùng:** tạo tài khoản sẵn sàng cho doanh nghiệp và chỉ thu thập thông tin cần để bắt đầu.

- App B2B cần tài khoản đã xác minh.
- Nền tảng thương mại, nơi tài khoản phục vụ đơn hàng và phê duyệt.
- Sản phẩm SaaS có phân quyền theo vai trò.
- Cộng đồng cần danh tính để tạo sự tin cậy.

**Khi nào không dùng:**

- Nội dung mở, không nên đặt sau bước đăng ký.
- Thanh toán khách (guest checkout) hoặc giao dịch một lần.
- Công cụ do admin cấp tài khoản, người dùng không tự đăng ký.
- Khi đăng ký quá sớm có thể làm giảm tỷ lệ chuyển đổi.

| Bước | Điều gì xảy ra |
| --- | --- |
| 1. Vào | Người dùng mở Create account từ landing page, trang Sign in, hoặc link mời. |
| 2. Nhập thông tin | Nhập **email công việc**, tên và mật khẩu, hoặc chọn **SSO**. |
| 3. Validate | Các trường được kiểm tra **sau khi nhập**. Quy tắc mật khẩu cập nhật trực tiếp. |
| 4. Đồng ý điều khoản | Đồng ý Terms và Privacy Policy (**không tick sẵn**). |
| 5. Tạo tài khoản | Hệ thống tạo tài khoản và gửi **email xác minh**. |
| 6. Xác minh email | Người dùng mở link, tài khoản được kích hoạt. |
| 7. Ra | Người dùng vào Onboarding hoặc workspace đã được mời. |

| Edge case | Cách xử lý |
| --- | --- |
| Email đã được đăng ký | Hiện thông báo trung tính kèm link Sign in và Forgot password. **Không xác nhận** tài khoản tồn tại. |
| Mật khẩu yếu hoặc không hợp lệ | Hiện quy tắc nào chưa đạt, ngay cạnh trường nhập. |
| Không nhận được email xác minh | Cho phép Resend sau 60 giây, và Change email. |
| Link xác minh hết hạn | Giải thích link đã hết hạn và đề nghị gửi link mới. |
| Phát hiện domain dùng SSO | Gợi ý Continue with SSO cho email thuộc domain công ty. |
| Lỗi mạng hoặc server | Giữ toàn bộ dữ liệu đã nhập và hiện Retry. |

| Khía cạnh | Nên | Không nên |
| --- | --- | --- |
| **Content** | Mở đầu bằng giá trị kinh doanh rõ ràng. Chỉ hỏi thông tin thiết yếu. Dùng CTA cụ thể: Create account. Hiện quy tắc mật khẩu ngay từ đầu. | Hỏi thông tin không cần thiết. Tách tên thành nhiều trường (dùng một trường tên khi có thể). Dùng CTA mơ hồ như Submit hay Continue. Giấu quy tắc mật khẩu trong đoạn văn dài. |
| **Accessibility** | Gắn nhãn cho mọi trường. Hỗ trợ autofill mật khẩu an toàn. Thông báo lỗi validation rõ ràng. Link điều khoản không làm mất dữ liệu đã nhập. | Chỉ dựa vào màu sắc. Tự động submit. Dùng CAPTCHA khó tiếp cận. |
| **Visual design** | Form gọn và tập trung. Phản hồi độ mạnh mật khẩu rõ ràng. Validation tại chỗ sau khi nhập. Tách SSO khỏi đăng ký bằng email. | Hiện mọi nhà cung cấp SSO (chỉ giữ những cái liên quan nhất). Chèn nội dung marketing vào form. Hiện lỗi trước khi người dùng chạm vào trường. |
| **Mobile & touch** | Dùng input email phù hợp mobile. Giữ flow trên một màn hình khi có thể. Vùng chạm đủ lớn. Test autofill và trình quản lý mật khẩu. | Form nhiều cột trên mobile. Đòi mật khẩu phức tạp gây khó chịu. Mất dữ liệu khi người dùng mở link điều khoản. |
| **Layout & positioning** | Căn giữa form với độ rộng tập trung. Luôn hiện Sign in cho người dùng cũ. Đặt SSO gần email, có đường phân cách rõ. | Dùng modal (đăng ký cần một trang riêng). Để nội dung marketing đẩy form xuống dưới màn hình đầu. |

## Sign in

Sign in giúp người dùng doanh nghiệp truy cập an toàn vào công cụ và nội dung được bảo vệ. Giữ flow **an toàn, nhanh, ít ma sát**, với lối khôi phục rõ ràng và các lựa chọn đăng nhập đáng tin.

**Khi nào dùng:** xác minh người dùng quay lại và cấp quyền truy cập an toàn vào công cụ doanh nghiệp.

- App bảo mật cần xác minh truy cập.
- Nền tảng SaaS có tính năng gắn với tài khoản.
- Cổng thương mại cho đơn hàng, thanh toán và thông tin đã lưu.
- Công cụ admin có phân quyền theo vai trò.

**Khi nào không dùng:**

- Nội dung mở, hoạt động tốt hơn khi không cần đăng nhập.
- Việc làm một lần, nơi đăng nhập chỉ thêm ma sát.
- Thiết bị dùng chung, nơi khó quản lý phiên đăng nhập.

| Bước | Điều gì xảy ra |
| --- | --- |
| 1. Vào | Người dùng mở Sign in trực tiếp, hoặc bị chuyển hướng từ một trang được bảo vệ. |
| 2. Định danh | Nhập email. Domain dùng SSO được chuyển sang identity provider. |
| 3. Xác thực | Nhập mật khẩu (hoặc dùng SSO / passkey). |
| 4. Xác minh (nếu bật) | Hoàn tất 2FA. |
| 5. Ra | Quay lại trang đã yêu cầu, hoặc vào dashboard. |

| Edge case | Cách xử lý |
| --- | --- |
| Sai email hoặc mật khẩu | Hiện một lỗi trung tính ("Email or password is incorrect"). Giữ lại email. |
| Thử sai quá nhiều lần | Tạm khoá đăng nhập, nói rõ bao lâu, và gợi ý Reset password. |
| Tài khoản chưa xác minh | Đề nghị gửi lại email xác minh. |
| Tài khoản bị admin vô hiệu hoá | Giải thích tài khoản đã bị vô hiệu hoá và cần liên hệ ai. |
| Hết phiên khi đang ở trang được bảo vệ | Sau khi đăng nhập, đưa người dùng về đúng trang đó, kèm dữ liệu của họ. |

| Khía cạnh | Nên | Không nên |
| --- | --- | --- |
| **Content** | Nhãn trường rõ ràng: dùng "Email address", không trộn thuật ngữ. Placeholder chỉ làm ví dụ, không làm nhãn. CTA rõ: "Sign in". Sign up và Forgot password dễ tìm. | Tiết lộ sai email hay sai mật khẩu. Bắt người dùng nhớ đăng nhập bằng email hay username. Xoá trường email sau khi đăng nhập thất bại. Hiện CAPTCHA cho mọi người (chỉ dùng khi có dấu hiệu rủi ro). |
| **Accessibility** | Gắn nhãn thật cho mọi trường. Bật autofill đáng tin cho email và mật khẩu. Hiện lỗi với alert role và link tới trường lỗi. Hỗ trợ submit bằng bàn phím, nhãn rõ cho nút hiện/ẩn mật khẩu. | Thay nhãn bằng placeholder. Vô hiệu hoá Sign in mà không giải thích. Bỏ trạng thái focus. Tự focus vào trường theo cách gây rối cho trình đọc màn hình. |
| **Visual design** | Căn giữa form, nhiều khoảng trắng. Dùng card gọn gàng. Tách đăng nhập chính khỏi SSO. Trạng thái loading rõ ràng khi đang xác thực. | Nhồi thêm trường hoặc nội dung. Hiện quá nhiều lựa chọn phụ. Dùng màu đỏ cho bất cứ thứ gì không phải lỗi validation thật. |
| **Mobile & touch** | Bàn phím email và autofill để đăng nhập nhanh. Vùng chạm rõ, dễ bấm. Form ngắn trên màn hình nhỏ. | Đẩy form đăng nhập xuống dưới màn hình đầu. Form nhiều cột trên mobile. Dựa vào trạng thái hover. |
| **Layout & positioning** | Căn giữa form trên một trang riêng. Sign up và Forgot password dễ tìm. Tách đăng nhập SSO bằng đường phân cách rõ. | Giấu đăng nhập trong nội dung phụ. Tách các trường sang nhiều màn hình mà không có lý do rõ. |

## Password reset

Password reset giúp người dùng doanh nghiệp **lấy lại quyền truy cập an toàn** qua một flow khôi phục rõ ràng, có xác minh. Cân bằng giữa bảo mật và tốc độ: xác nhận yêu cầu, gửi link đặt lại có thời hạn, và hướng dẫn đặt mật khẩu mới.

**Khi nào dùng:** khôi phục quyền truy cập an toàn cho người dùng doanh nghiệp.

- Quên mật khẩu nên không đăng nhập được.
- Rủi ro bảo mật đòi hỏi đổi mật khẩu.
- Chính sách admin yêu cầu đặt lại.
- Hoạt động đáng ngờ kích hoạt khôi phục tài khoản.

**Khi nào không dùng:**

- Đăng nhập không mật khẩu (passwordless) thay cho khôi phục mật khẩu.
- Chỉ có đăng nhập qua mạng xã hội.
- Môi trường chỉ dùng SSO, mật khẩu do identity provider quản lý.
- Thông tin đăng nhập tạm thời do admin cấp.

| Bước | Điều gì xảy ra |
| --- | --- |
| 1. Yêu cầu | Người dùng chọn Forgot password và nhập email. |
| 2. Xác nhận | Hệ thống hiện xác nhận **trung tính** ("If an account exists, we sent a link"). |
| 3. Email | Người dùng nhận link đặt lại **có thời hạn, dùng một lần**. |
| 4. Đặt mật khẩu | Đặt mật khẩu mới đạt các quy tắc. |
| 5. Hoàn tất | Hệ thống **đăng xuất các phiên khác** và gửi email xác nhận. |
| 6. Ra | Người dùng được đăng nhập, hoặc quay về Sign in. |

| Edge case | Cách xử lý |
| --- | --- |
| Link hết hạn hoặc đã dùng | Giải thích lý do và đề nghị yêu cầu link mới. |
| Mật khẩu mới trùng mật khẩu cũ | Giải thích mật khẩu mới phải khác. |
| Không nhận được email | Hướng dẫn kiểm tra thư mục spam, và nút Resend có giới hạn số lần. |
| Tài khoản chỉ dùng SSO | Giải thích mật khẩu do identity provider của công ty quản lý. |

| Khía cạnh | Nên | Không nên |
| --- | --- | --- |
| **Content** | Thông báo trung tính cho mọi yêu cầu đặt lại. Ghi rõ thời hạn link trong email. Hướng dẫn kiểm tra spam ở màn hình xác nhận. Cho phép gửi lại email có kiểm soát. | Tiết lộ trạng thái tài khoản. Hiện token thô trong URL nhìn thấy được. Cho gửi lại không giới hạn. Kết thúc phiên đang dùng quá sớm. |
| **Accessibility** | Gắn nhãn cho mọi input. Thông báo lỗi theo cách truy cập được. Dùng đúng giá trị autocomplete. Hỗ trợ đầy đủ bàn phím. Thứ bậc heading rõ ràng. | Dùng CAPTCHA có giới hạn thời gian. Chỉ dựa vào màu để báo lỗi. Tự động submit form đặt lại. |
| **Visual design** | Layout card nhất quán qua các bước. Hiện tiến độ các bước rõ ràng. Mỗi CTA dễ bấm. Phản hồi thành công rõ ràng. | Phá vỡ sự nhất quán với màn hình đăng nhập. Giấu thông tin thời hạn trong chữ nhỏ. |
| **Mobile & touch** | Bàn phím email trên mobile. Link đặt lại mở tốt trên mobile. CTA trong email dễ bấm. | Làm hỏng deep link bảo mật. Bắt cài app mới được đặt lại mật khẩu. |
| **Layout & positioning** | Căn giữa các bước với độ rộng tập trung. Luôn hiện Back to sign in. Hiện quy tắc mật khẩu cạnh trường nhập. | Tách các trường mật khẩu sang nhiều trang. Giấu quy tắc mật khẩu cho đến khi có lỗi. |

## Two-factor authentication (2FA)

2FA thêm một **lớp xác minh** để bảo vệ tài khoản doanh nghiệp, ngoài mật khẩu. Flow này bao gồm cả việc cài đặt và xác minh khi đăng nhập, với các bước rõ ràng, đáng tin.

**Khi nào dùng:** thêm lớp xác minh cho truy cập doanh nghiệp có rủi ro cao.

- Nền tảng tài chính, ngân hàng, thanh toán.
- Dashboard admin và tài khoản có đặc quyền.
- Quy trình y tế, pháp lý và dữ liệu nhạy cảm khác.
- Nền tảng cho developer có quyền truy cập hạ tầng hoặc code.

**Khi nào không dùng:**

- Rủi ro thấp và ma sát thêm vào lớn hơn giá trị bảo mật.
- Người dùng ít quen công nghệ, sản phẩm cần người dùng phổ thông chấp nhận, hoặc môi trường thiết bị dùng chung: dùng phương án khác.

| Bước | Điều gì xảy ra |
| --- | --- |
| 1. Bắt đầu cài đặt | Người dùng mở Security settings và chọn Enable 2FA. |
| 2. Xác thực lại | Người dùng xác nhận mật khẩu. |
| 3. Chọn phương thức | Authenticator app, SMS hoặc security key. |
| 4. Kết nối | Quét QR code hoặc nhập key thủ công. |
| 5. Xác minh | Nhập mã 6 số để xác nhận cài đặt. |
| 6. Lưu backup code | Hệ thống hiện backup code, người dùng sao chép hoặc tải về. |
| 7. Dùng khi đăng nhập | Các lần đăng nhập sau, nhập mã sau mật khẩu. |

| Edge case | Cách xử lý |
| --- | --- |
| Sai mã | Hiện lỗi, giữ trường nhập, cho thử lại. Khoá sau nhiều lần sai liên tiếp. |
| Mất thiết bị | Cho đăng nhập bằng backup code, rồi nhắc cài lại 2FA. |
| Không có backup code | Đề nghị khôi phục tài khoản qua bộ phận hỗ trợ hoặc admin. |
| Lệch đồng hồ (TOTP) | Chấp nhận một khoảng thời gian nhỏ, gợi ý đồng bộ giờ thiết bị. |

| Khía cạnh | Nên | Không nên |
| --- | --- | --- |
| **Content** | Giải thích các phương thức 2FA bằng ngôn ngữ kinh doanh rõ ràng. Có cách cài thủ công khi không quét được QR. Mã và lựa chọn backup dễ tìm, dễ sao chép, dễ lưu. | Dùng biệt ngữ bảo mật (hãy dùng ngôn ngữ đơn giản, đáng tin). Để backup code khó tìm trong settings. Gộp mã xác minh và backup code vào một trường. |
| **Accessibility** | Input dạng số và autofill mã một lần. Có alt text cho QR và cách nhập thủ công. Thông báo lỗi rõ cho công nghệ hỗ trợ. | Chỉ có cách cài bằng QR. Tạo áp lực thời gian không cần thiết. Chỉ dựa vào màu để phản hồi. |
| **Visual design** | QR code nổi bật và quét được. Ô nhập mã dùng font monospace, cỡ lớn. Phân biệt rõ bước cài đặt và bước xác minh. | Thu nhỏ QR dưới kích thước quét được. Thêm nội dung không liên quan vào màn hình xác minh. Hiện backup code dạng ảnh không sao chép được. |
| **Mobile & touch** | Tự focus vào trường nhập mã. Bật autofill SMS bằng `autocomplete="one-time-code"`. QR quét được trên mobile. Ô nhập mã căn giữa, dễ chạm. | Bắt cài TOTP thủ công khi có thể quét QR. Ô nhập 6 số chật chội. |
| **Layout & positioning** | Form rộng khoảng 24rem, tập trung. Đặt lối vào backup code ngay dưới phần xác minh. Dẫn cài đặt theo một luồng tuyến tính rõ ràng. | Tách bước quét QR và bước xác minh sang hai trang. Giấu backup code sau nhiều lần bấm. |

## Tóm tắt

- Bốn flow xác thực có chung một nguyên tắc bảo mật: **không bao giờ tiết lộ tài khoản có tồn tại hay không**, và luôn **giữ lại dữ liệu người dùng đã nhập** khi có lỗi.
- Ít ma sát là mục tiêu: chỉ hỏi thông tin thiết yếu, hiện quy tắc mật khẩu từ đầu, validation sau khi nhập, hỗ trợ autofill.
- Mỗi lỗi đều có lối thoát: Resend, Reset password, backup code, liên hệ admin.
- Bài tiếp theo: **Flows (1b)**, phần còn lại của nhóm Authentication: Account settings, Email verification, Session timeout, Account deletion và User profile.
