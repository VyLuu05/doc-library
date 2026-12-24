---
title: Account settings
category: Authentication
description: Account settings là một nơi duy nhất để người dùng quản lý bảo mật, thông báo và dữ liệu cá nhân.
updatedAt: 2026-12-24
tags: [OXU, Authentication, User flow]
status: published
order: 24
series: Authentication
aliases: [oxu-flows-1b-authentication-tai-khoan-phien]
---

## Tổng quan

Account settings là **một nơi duy nhất** để người dùng quản lý bảo mật, thông báo và dữ liệu cá nhân. Gom các control liên quan vào nhóm, xác nhận hành động phá huỷ, phản hồi rõ khi lưu, và **yêu cầu xác thực lại** cho các thay đổi nhạy cảm.

## Khi nào dùng

Dùng Account settings khi người dùng cần quản lý bảo mật, tuỳ chọn và quyền truy cập tài khoản.

### Nên dùng khi

- ✓ Đổi email, mật khẩu hoặc 2FA.
- ✓ Quản lý thông báo, quyền riêng tư và chia sẻ dữ liệu.
- ✓ Quản lý ứng dụng đã kết nối, đăng nhập qua mạng xã hội, hoặc xoá tài khoản.

### Không nên dùng khi

- ✗ Nội dung hồ sơ công khai: dùng User profile.
- ✗ Settings toàn ứng dụng: dùng trang admin.
- ✗ Cài đặt ban đầu và điều khiển workspace: dùng onboarding hoặc settings của project.

## Luồng các bước

| Bước | Điều gì xảy ra |
| --- | --- |
| 1. Vào | Người dùng mở Account settings từ avatar menu. |
| 2. Chọn nhóm | Chọn một nhóm: Profile, Security, Notifications, Privacy. |
| 3. Sửa | Thay đổi một setting. Section hiện trạng thái có thay đổi chưa lưu. |
| 4. Xác thực lại (thay đổi nhạy cảm) | Khi đổi email, mật khẩu hoặc 2FA, người dùng xác nhận mật khẩu. |
| 5. Lưu | Hệ thống lưu và phản hồi thành công. Với thay đổi nhạy cảm, gửi thêm email. |

## Edge case

| Edge case | Cách xử lý |
| --- | --- |
| Rời trang khi còn thay đổi chưa lưu | Hỏi Save hay Discard trước khi rời. |
| Đổi email | **Giữ email cũ hoạt động** cho đến khi email mới được xác minh. |
| Lưu thất bại | Giữ nguyên phần đã sửa và hiện Retry. |
| Setting do admin quản lý | Hiện ở dạng chỉ đọc và giải thích ai quản lý. |

## Best practices

### Content

- ✓ Nhóm settings theo chủ đề: Profile, Security, Notifications, Privacy, Connected apps. ![Nên: Nhóm settings theo chủ đề: Profile, Security, Notifications, Privacy, Connected apps.](images/account-settings/do-nhom-settings-theo-chu-de-profile.png)
- ✓ Giải thích tác dụng của mỗi setting trong một dòng ngắn. ![Nên: Giải thích tác dụng của mỗi setting trong một dòng ngắn.](images/account-settings/do-giai-thich-tac-dung-cua-moi.png)
- ✓ Hiện giá trị hiện tại của mọi setting. ![Nên: Hiện giá trị hiện tại của mọi setting.](images/account-settings/do-hien-gia-tri-hien-tai-cua.png)
- ✗ Trộn settings bảo mật với nội dung hồ sơ. ![Không nên: Trộn settings bảo mật với nội dung hồ sơ.](images/account-settings/dont-tron-settings-bao-mat-voi-noi.png)
- ✗ Dùng nhãn mơ hồ như "Other settings". ![Không nên: Dùng nhãn mơ hồ như "Other settings".](images/account-settings/dont-dung-nhan-mo-ho-nhu-other.png)
- ✗ Giấu chức năng xoá tài khoản mà không giải thích hậu quả. ![Không nên: Giấu chức năng xoá tài khoản mà không giải thích hậu quả.](images/account-settings/dont-giau-chuc-nang-xoa-tai-khoan.png)

### Security

- ✓ Yêu cầu xác thực lại trước khi đổi email, mật khẩu hoặc 2FA. ![Nên: Yêu cầu xác thực lại trước khi đổi email, mật khẩu hoặc 2FA.](images/account-settings/do-yeu-cau-xac-thuc-lai-truoc.png)
- ✓ Xác nhận thay đổi nhạy cảm qua email. ![Nên: Xác nhận thay đổi nhạy cảm qua email.](images/account-settings/do-xac-nhan-thay-doi-nhay-cam.png)
- ✓ Hiện các phiên đang hoạt động và cho phép đăng xuất khỏi chúng. ![Nên: Hiện các phiên đang hoạt động và cho phép đăng xuất khỏi chúng.](images/account-settings/do-hien-cac-phien-dang-hoat-dong.png)
- ✗ Đổi email hoặc mật khẩu mà không xác minh. ![Không nên: Đổi email hoặc mật khẩu mà không xác minh.](images/account-settings/dont-doi-email-hoac-mat-khau-ma.png)
- ✗ Xoá tài khoản không có bước xác nhận. ![Không nên: Xoá tài khoản không có bước xác nhận.](images/account-settings/dont-xoa-tai-khoan-khong-co-buoc.png)
- ✗ Mặc định hiện đầy đủ thông tin bí mật như recovery code. ![Không nên: Mặc định hiện đầy đủ thông tin bí mật như recovery code.](images/account-settings/dont-mac-dinh-hien-day-du-thong.png)

### Accessibility

- ✓ Gắn mọi control với một nhãn nhìn thấy được. ![Nên: Gắn mọi control với một nhãn nhìn thấy được.](images/account-settings/do-gan-moi-control-voi-mot-nhan.png)
- ✓ Thông báo kết quả lưu bằng live region. ![Nên: Thông báo kết quả lưu bằng live region.](images/account-settings/do-thong-bao-ket-qua-luu-bang.png)
- ✓ Cấu trúc heading rõ ràng cho từng nhóm. ![Nên: Cấu trúc heading rõ ràng cho từng nhóm.](images/account-settings/do-cau-truc-heading-ro-rang-cho.png)
- ✗ Chỉ dùng màu để thể hiện bật/tắt. ![Không nên: Chỉ dùng màu để thể hiện bật/tắt.](images/account-settings/dont-chi-dung-mau-de-the-hien.png)
- ✗ Tự động lưu mà không có phản hồi. ![Không nên: Tự động lưu mà không có phản hồi.](images/account-settings/dont-tu-dong-luu-ma-khong-co.png)
- ✗ Giữ chặt focus trong dialog xác nhận. ![Không nên: Giữ chặt focus trong dialog xác nhận.](images/account-settings/dont-giu-chat-focus-trong-dialog-xac.png)

### Visual design

- ✓ Tách các nhóm bằng tiêu đề section rõ ràng. ![Nên: Tách các nhóm bằng tiêu đề section rõ ràng.](images/account-settings/do-tach-cac-nhom-bang-tieu-de.png)
- ✓ Đặt hành động phá huỷ trong danger zone riêng. ![Nên: Đặt hành động phá huỷ trong danger zone riêng.](images/account-settings/do-dat-hanh-dong-pha-huy-trong.png)
- ✓ Trạng thái đã lưu / chưa lưu rõ ràng. ![Nên: Trạng thái đã lưu / chưa lưu rõ ràng.](images/account-settings/do-trang-thai-da-luu-chua-luu.png)
- ✗ Style hành động phá huỷ giống hành động chính. ![Không nên: Style hành động phá huỷ giống hành động chính.](images/account-settings/dont-style-hanh-dong-pha-huy-giong.png)
- ✗ Trộn toggle lưu ngay và nút Save trong cùng một section. ![Không nên: Trộn toggle lưu ngay và nút Save trong cùng một section.](images/account-settings/dont-tron-toggle-luu-ngay-va-nut.png)

### Layout & positioning

- ✓ Desktop dùng side navigation cho các nhóm, mobile dùng danh sách. ![Nên: Desktop dùng side navigation cho các nhóm, mobile dùng danh sách.](images/account-settings/do-desktop-dung-side-navigation-cho-cac.png)
- ✓ Đặt nút Save gần section nó áp dụng. ![Nên: Đặt nút Save gần section nó áp dụng.](images/account-settings/do-dat-nut-save-gan-section-no.png)
- ✓ Độ rộng nội dung tập trung (42–48rem). ![Nên: Độ rộng nội dung tập trung (42–48rem).](images/account-settings/do-do-rong-noi-dung-tap-trung.png)
- ✗ Dồn mọi settings vào một trang dài không có anchor. ![Không nên: Dồn mọi settings vào một trang dài không có anchor.](images/account-settings/dont-don-moi-settings-vao-mot-trang.png)
- ✗ Giấu nút Save dưới màn hình đầu. ![Không nên: Giấu nút Save dưới màn hình đầu.](images/account-settings/dont-giau-nut-save-duoi-man-hinh.png)

## Pattern liên quan

- [User profile](oxu-auth-user-profile.md)
- [Two-factor authentication (2FA)](oxu-auth-2fa.md)
- [Account deletion](oxu-auth-account-deletion.md)
