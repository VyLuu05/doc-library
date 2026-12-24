---
title: Onboarding
category: Workflows
description: Onboarding giúp người dùng mới đạt thành công đầu tiên thật nhanh.
updatedAt: 2026-12-24
tags: [OXU, Workflows, User flow]
status: published
order: 70
series: Workflows
---

## Tổng quan

Onboarding giúp người dùng mới **đạt thành công đầu tiên thật nhanh**. Dùng để thiết lập workspace, mời nhóm và hoàn thành một việc quan trọng đầu tiên.

## Khi nào dùng

### Nên dùng khi

- ✓ Lần đăng nhập đầu tiên sau khi đăng ký.
- ✓ Người dùng mới tham gia một workspace có sẵn.
- ✓ Tính năng lớn mới cần được thiết lập.

### Không nên dùng khi

- ✗ Người dùng quay lại, đã thiết lập tài khoản.
- ✗ Công cụ đơn giản, không cần thiết lập.

## Luồng các bước

| Bước | Điều gì xảy ra |
| --- | --- |
| 1. Chào mừng | Chào người dùng và nêu giá trị sản phẩm trong một dòng. |
| 2. Thông tin cơ bản | Chỉ hỏi vai trò và công ty nếu nó giúp cá nhân hoá trải nghiệm. |
| 3. Thiết lập workspace | Tạo mới hoặc tham gia một workspace. |
| 4. Mời nhóm (tuỳ chọn) | Mời đồng nghiệp. Cho phép Skip. |
| 5. Việc đầu tiên | Dẫn người dùng qua một hành động chính bằng checklist. |
| 6. Ra | Vào dashboard, checklist vẫn hiện. |

## Edge case

| Edge case | Cách xử lý |
| --- | --- |
| Người dùng bỏ qua các bước | Giữ một checklist thiết lập để họ làm tiếp sau. |
| Người dùng rời đi giữa chừng | Lưu tiến độ và tiếp tục ở lần đăng nhập sau. |
| Người dùng được mời | Bỏ qua bước tạo workspace, vào thẳng workspace đã được mời. |

## Best practices

### Content

- ✓ Hiện tiến độ (ví dụ "Step 2 of 4"). ![Nên: Hiện tiến độ (ví dụ "Step 2 of 4").](images/onboarding/do-hien-tien-do-vi-du-step.png)
- ✓ Giải thích vì sao hỏi mỗi câu. ![Nên: Giải thích vì sao hỏi mỗi câu.](images/onboarding/do-giai-thich-vi-sao-hoi-moi.png)
- ✗ Hỏi thông tin không dùng tới. ![Không nên: Hỏi thông tin không dùng tới.](images/onboarding/dont-hoi-thong-tin-khong-dung-toi.png)
- ✗ Bắt xem product tour dài. ![Không nên: Bắt xem product tour dài.](images/onboarding/dont-bat-xem-product-tour-dai.png)

### Behavior

- ✓ Cho Skip các bước tuỳ chọn. ![Nên: Cho Skip các bước tuỳ chọn.](images/onboarding/do-cho-skip-cac-buoc-tuy-chon.png)
- ✓ Nhớ tiến độ qua các phiên. ![Nên: Nhớ tiến độ qua các phiên.](images/onboarding/do-nho-tien-do-qua-cac-phien.png)
- ✗ Chặn truy cập sản phẩm cho đến khi onboarding xong. ![Không nên: Chặn truy cập sản phẩm cho đến khi onboarding xong.](images/onboarding/dont-chan-truy-cap-san-pham-cho.png)

### Layout & positioning

- ✓ Layout toàn trang, tập trung cho các bước thiết lập. ![Nên: Layout toàn trang, tập trung cho các bước thiết lập.](images/onboarding/do-layout-toan-trang-tap-trung-cho.png)
- ✓ Nút Back và Continue ở vị trí nhất quán. ![Nên: Nút Back và Continue ở vị trí nhất quán.](images/onboarding/do-nut-back-va-continue-o-vi.png)
- ✗ Chỉ hiện onboarding trong các popover nhỏ. ![Không nên: Chỉ hiện onboarding trong các popover nhỏ.](images/onboarding/dont-chi-hien-onboarding-trong-cac-popover.png)

## Pattern liên quan

- [Sign up](oxu-auth-sign-up.md)
- [Team invite & roles](oxu-workflow-team-invite-roles.md)
- [Multi-step wizard](oxu-workflow-multi-step-wizard.md)
