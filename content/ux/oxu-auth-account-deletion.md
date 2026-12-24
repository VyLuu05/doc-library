---
title: Account deletion
category: Authentication
description: Account deletion cho phép người dùng xoá vĩnh viễn tài khoản và dữ liệu một cách rõ ràng, an toàn.
updatedAt: 2026-12-24
tags: [OXU, Authentication, User flow]
status: published
order: 27
series: Authentication
---

## Tổng quan

Account deletion cho phép người dùng **xoá vĩnh viễn** tài khoản và dữ liệu một cách rõ ràng, an toàn. Dùng để đáp ứng yêu cầu về quyền riêng tư và trao quyền kiểm soát cho người dùng.

## Khi nào dùng

### Nên dùng khi

- ✓ Tài khoản do người dùng sở hữu, họ có thể tự đóng.
- ✓ Yêu cầu xoá dữ liệu cá nhân vì lý do quyền riêng tư.

### Không nên dùng khi

- ✗ Tài khoản do admin công ty quản lý: dùng Remove user trong admin settings.
- ✗ Tạm ngừng: đề xuất Deactivate thay vì xoá.

## Luồng các bước

| Bước | Điều gì xảy ra |
| --- | --- |
| 1. Vào | Người dùng mở Account settings → Delete account (trong danger zone). |
| 2. Giải thích tác động | Hiện cái gì sẽ bị xoá, cái gì được giữ lại (ví dụ hoá đơn), và thời gian ân hạn nếu có. |
| 3. Phương án khác | Đề xuất Export data và Deactivate. |
| 4. Xác nhận | Người dùng xác thực lại và gõ chữ xác nhận (ví dụ DELETE). |
| 5. Hoàn tất | Hệ thống lên lịch xoá, đăng xuất người dùng và gửi email xác nhận. |

## Edge case

| Edge case | Cách xử lý |
| --- | --- |
| Người dùng đang sở hữu một workspace | Yêu cầu chuyển quyền sở hữu hoặc xoá workspace trước. |
| Đang có gói trả phí | Giải thích chuyện gì xảy ra với thanh toán trước khi tiếp tục. |
| Người dùng đổi ý | Cho khôi phục trong thời gian ân hạn (ví dụ 30 ngày). |

## Best practices

### Content

- ✓ Nêu hậu quả rõ ràng, cụ thể. ![Nên: Nêu hậu quả rõ ràng, cụ thể.](images/account-deletion/do-neu-hau-qua-ro-rang-cu.png)
- ✓ Dùng CTA phá huỷ: Delete account. ![Nên: Dùng CTA phá huỷ: Delete account.](images/account-deletion/do-dung-cta-pha-huy-delete-account.png)
- ✗ Viết câu chữ khiến người dùng thấy có lỗi. ![Không nên: Viết câu chữ khiến người dùng thấy có lỗi.](images/account-deletion/dont-viet-cau-chu-khien-nguoi-dung.png)
- ✗ Dùng CTA mơ hồ như OK. ![Không nên: Dùng CTA mơ hồ như OK.](images/account-deletion/dont-dung-cta-mo-ho-nhu-ok.png)

### Visual design

- ✓ Dùng style nút phá huỷ. ![Nên: Dùng style nút phá huỷ.](images/account-deletion/do-dung-style-nut-pha-huy.png)
- ✓ Đặt chức năng xoá trong danger zone riêng. ![Nên: Đặt chức năng xoá trong danger zone riêng.](images/account-deletion/do-dat-chuc-nang-xoa-trong-danger.png)
- ✗ Style nút xoá giống hành động chính. ![Không nên: Style nút xoá giống hành động chính.](images/account-deletion/dont-style-nut-xoa-giong-hanh-dong.png)

### Layout & positioning

- ✓ Đặt chức năng xoá ở cuối trang settings. ![Nên: Đặt chức năng xoá ở cuối trang settings.](images/account-deletion/do-dat-chuc-nang-xoa-o-cuoi.png)
- ✗ Đặt Delete cạnh các hành động hay dùng. ![Không nên: Đặt Delete cạnh các hành động hay dùng.](images/account-deletion/dont-dat-delete-canh-cac-hanh-dong.png)

## Pattern liên quan

- [Account settings](oxu-auth-account-settings.md)
- [Session timeout & sign out](oxu-auth-session-timeout.md)
- [User profile](oxu-auth-user-profile.md)
