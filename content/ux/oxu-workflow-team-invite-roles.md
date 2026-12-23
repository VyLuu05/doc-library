---
title: Team invite & roles
category: Workflows
description: Team invite & roles cho phép admin mời người tham gia và gán quyền.
updatedAt: 2026-12-23
tags: [OXU, Workflows, User flow]
status: published
order: 71
series: Workflows
---

## Tổng quan

Team invite & roles cho phép admin **mời người tham gia và gán quyền**. Dùng cho thành viên workspace và phân quyền theo vai trò (RBAC).

## Khi nào dùng

### Nên dùng khi

- ✓ Thêm thành viên vào một workspace.
- ✓ Đổi vai trò của thành viên hoặc gỡ quyền truy cập.

### Không nên dùng khi

- ✗ Tổ chức được cấp tài khoản hoàn toàn qua SSO/SCIM.
- ✗ Link chia sẻ công khai: dùng Share settings.

## Luồng các bước

| Bước | Điều gì xảy ra |
| --- | --- |
| 1. Vào | Admin mở Members → Invite. |
| 2. Thêm người | Nhập email (cho nhập nhiều) hoặc dán một danh sách. |
| 3. Gán vai trò | Chọn vai trò (ví dụ Admin, Member, Viewer), mỗi vai trò có mô tả ngắn. |
| 4. Gửi | Hệ thống gửi lời mời và hiện chúng ở trạng thái Pending. |
| 5. Chấp nhận | Người được mời mở link, đăng ký hoặc đăng nhập, rồi tham gia workspace. |

## Edge case

| Edge case | Cách xử lý |
| --- | --- |
| Email đã là thành viên | Đánh dấu và bỏ qua, không gửi lời mời trùng. |
| Lời mời hết hạn | Hiện Expired và cho Resend. |
| Hết số chỗ (seat) | Giải thích giới hạn và gợi ý Upgrade hoặc gỡ bớt một thành viên. |
| Gỡ admin cuối cùng | Chặn lại và giải thích workspace cần ít nhất một admin. |
| Domain không được phép | Giải thích chính sách domain được phép. |

## Best practices

### Content

- ✓ Mô tả mỗi vai trò làm được gì.
- ✓ Hiện trạng thái Pending / Active / Expired.
- ✗ Dùng tên vai trò mà không có mô tả.

### Security

- ✓ Xác nhận khi hạ vai trò hoặc gỡ thành viên.
- ✓ Ghi thay đổi vào audit trail.
- ✗ Cho người không phải admin đổi vai trò.

### Layout & positioning

- ✓ Dùng data table cho danh sách thành viên, có tìm kiếm và bộ lọc.
- ✓ Mở form mời trong dialog.
- ✗ Giấu lời mời đang chờ ở một trang khác.

## Pattern liên quan

- [Data table](oxu-data-data-table.md)
- [Popup (modal dialog)](oxu-content-popup.md)
- [Onboarding](oxu-workflow-onboarding.md)
