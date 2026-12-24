---
title: Checkout & approval
category: Workflows
description: Checkout & approval dẫn người mua B2B từ giỏ hàng đến đơn hàng, kể cả bước quản lý phê duyệt khi cần.
updatedAt: 2026-12-24
tags: [OXU, Workflows, User flow]
status: published
order: 73
series: Workflows
---

## Tổng quan

Checkout & approval dẫn người mua B2B **từ giỏ hàng đến đơn hàng**, kể cả bước quản lý phê duyệt khi cần. Dùng cho mua hàng, báo giá và các yêu cầu cần ký duyệt.

## Khi nào dùng

### Nên dùng khi

- ✓ Mua hàng B2B có ngân sách hoặc quy tắc phê duyệt.
- ✓ Báo giá và yêu cầu mua hàng.

### Không nên dùng khi

- ✗ Mua đơn giản, tức thì, không cần phê duyệt.
- ✗ Thanh toán cho người dùng cá nhân: dùng flow đơn giản hơn.

## Luồng các bước

| Bước | Điều gì xảy ra |
| --- | --- |
| 1. Xem giỏ hàng | Người dùng xem lại mặt hàng, số lượng và giá. |
| 2. Thông tin | Xác nhận pháp nhân thanh toán, giao hàng và số PO. |
| 3. Phương thức thanh toán | Chọn hoá đơn, thẻ hoặc tín dụng tài khoản. |
| 4. Gửi | Nếu cần phê duyệt, đơn chuyển sang Pending approval. Nếu không, đơn được đặt ngay. |
| 5. Phê duyệt / từ chối | Người duyệt xem xét rồi phê duyệt hoặc từ chối, kèm bình luận. |
| 6. Xác nhận | Người dùng nhận xác nhận đơn hàng và cập nhật trạng thái. |

## Edge case

| Edge case | Cách xử lý |
| --- | --- |
| Vượt ngân sách | Giải thích giới hạn và chuyển tới đúng người duyệt. |
| Đơn bị từ chối | Hiện lý do, cho sửa và gửi lại. |
| Giá hoặc tồn kho thay đổi | Hiện thay đổi và yêu cầu người dùng xác nhận. |
| Người duyệt vắng mặt | Cho uỷ quyền hoặc chuyển cấp sau một khoảng thời gian định sẵn. |

## Best practices

### Content

- ✓ Hiện tổng chi phí gồm thuế và phí trước khi gửi. ![Nên: Hiện tổng chi phí gồm thuế và phí trước khi gửi.](images/checkout-approval/do-hien-tong-chi-phi-gom-thue.png)
- ✓ Hiện rõ trạng thái phê duyệt. ![Nên: Hiện rõ trạng thái phê duyệt.](images/checkout-approval/do-hien-ro-trang-thai-phe-duyet.png)
- ✗ Thêm phí bất ngờ ở bước cuối. ![Không nên: Thêm phí bất ngờ ở bước cuối.](images/checkout-approval/dont-them-phi-bat-ngo-o-buoc.png)

### Behavior

- ✓ Lưu giỏ hàng và đơn nháp. ![Nên: Lưu giỏ hàng và đơn nháp.](images/checkout-approval/do-luu-gio-hang-va-don-nhap.png)
- ✓ Thông báo cho người dùng khi trạng thái thay đổi. ![Nên: Thông báo cho người dùng khi trạng thái thay đổi.](images/checkout-approval/do-thong-bao-cho-nguoi-dung-khi.png)
- ✗ Mất giỏ hàng khi đơn bị từ chối. ![Không nên: Mất giỏ hàng khi đơn bị từ chối.](images/checkout-approval/dont-mat-gio-hang-khi-don-bi.png)

### Layout & positioning

- ✓ Trên desktop, giữ phần tóm tắt đơn hàng luôn hiện. ![Nên: Trên desktop, giữ phần tóm tắt đơn hàng luôn hiện.](images/checkout-approval/do-tren-desktop-giu-phan-tom-tat.png)
- ✓ Trên mobile, dùng một cột. ![Nên: Trên mobile, dùng một cột.](images/checkout-approval/do-tren-mobile-dung-mot-cot.png)
- ✗ Giấu tổng tiền dưới màn hình đầu. ![Không nên: Giấu tổng tiền dưới màn hình đầu.](images/checkout-approval/dont-giau-tong-tien-duoi-man-hinh.png)

## Pattern liên quan

- [Multi-step wizard](oxu-workflow-multi-step-wizard.md)
- [Comparison table](oxu-data-comparison-table.md)
- [Timeline](oxu-data-timeline.md)
