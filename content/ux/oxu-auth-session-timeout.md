---
title: Session timeout & sign out
category: Authentication
description: Flow này kết thúc phiên đăng nhập an toàn mà vẫn bảo vệ phần việc chưa lưu của người dùng.
updatedAt: 2026-12-24
tags: [OXU, Authentication, User flow]
status: published
order: 26
series: Authentication
---

## Tổng quan

Flow này kết thúc phiên đăng nhập an toàn mà vẫn **bảo vệ phần việc chưa lưu** của người dùng. Dùng cho hết phiên do không hoạt động, đăng xuất thủ công, và đăng xuất khỏi các thiết bị khác.

## Khi nào dùng

### Nên dùng khi

- ✓ Sản phẩm có giới hạn phiên vì lý do bảo mật.
- ✓ Sign out thủ công và Sign out of all devices.

### Không nên dùng khi

- ✗ Nội dung công khai không cần phiên đăng nhập.

## Luồng các bước

| Bước | Điều gì xảy ra |
| --- | --- |
| 1. Phát hiện không hoạt động | Hệ thống theo dõi thời gian không hoạt động so với giới hạn phiên. |
| 2. Cảnh báo | Khoảng **2 phút** trước khi hết phiên, hiện dialog có đếm ngược: Stay signed in / Sign out. |
| 3. Hết phiên | Nếu không có phản hồi, phiên kết thúc. Lưu bản nháp ở những chỗ có thể. |
| 4. Mời đăng nhập | Hiện Sign in kèm thông báo giải thích lý do. |
| 5. Quay lại | Sau khi đăng nhập, đưa người dùng về đúng trang cũ. |

## Edge case

| Edge case | Cách xử lý |
| --- | --- |
| Form có dữ liệu chưa lưu | Lưu bản nháp trên máy và khôi phục sau khi đăng nhập. |
| Mở nhiều tab | Đồng bộ thời gian hết phiên giữa các tab. |
| Đăng xuất thủ công | Đăng xuất ngay và hiện trang xác nhận. |
| Đăng xuất khỏi mọi thiết bị | Hỏi xác nhận, rồi kết thúc tất cả các phiên khác. |

## Best practices

### Content

- ✓ Giải thích vì sao người dùng bị đăng xuất. ![Nên: Giải thích vì sao người dùng bị đăng xuất.](images/session-timeout/do-giai-thich-vi-sao-nguoi-dung.png)
- ✓ Hiện thời gian còn lại trong cảnh báo. ![Nên: Hiện thời gian còn lại trong cảnh báo.](images/session-timeout/do-hien-thoi-gian-con-lai-trong.png)
- ✗ Đăng xuất người dùng mà không cảnh báo khi có thể mất dữ liệu. ![Không nên: Đăng xuất người dùng mà không cảnh báo khi có thể mất dữ liệu.](images/session-timeout/dont-dang-xuat-nguoi-dung-ma-khong.png)

### Accessibility

- ✓ Cho người dùng đủ thời gian phản hồi (WCAG 2.2.1). ![Nên: Cho người dùng đủ thời gian phản hồi (WCAG 2.2.1).](images/session-timeout/do-cho-nguoi-dung-du-thoi-gian.png)
- ✓ Chuyển focus vào dialog cảnh báo và đọc thông báo. ![Nên: Chuyển focus vào dialog cảnh báo và đọc thông báo.](images/session-timeout/do-chuyen-focus-vao-dialog-canh-bao.png)
- ✗ Chỉ có đồng hồ đếm ngược bằng hình ảnh. ![Không nên: Chỉ có đồng hồ đếm ngược bằng hình ảnh.](images/session-timeout/dont-chi-co-dong-ho-dem-nguoc.png)

### Layout & positioning

- ✓ Dùng modal dialog cho cảnh báo hết phiên. ![Nên: Dùng modal dialog cho cảnh báo hết phiên.](images/session-timeout/do-dung-modal-dialog-cho-canh-bao.png)
- ✓ Đặt Sign out trong avatar menu. ![Nên: Đặt Sign out trong avatar menu.](images/session-timeout/do-dat-sign-out-trong-avatar-menu.png)
- ✗ Giấu Sign out sâu trong settings. ![Không nên: Giấu Sign out sâu trong settings.](images/session-timeout/dont-giau-sign-out-sau-trong-settings.png)

## Pattern liên quan

- [Sign in](oxu-auth-sign-in.md)
- [Account settings](oxu-auth-account-settings.md)
- [Two-factor authentication (2FA)](oxu-auth-2fa.md)
